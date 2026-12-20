import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Purchases, { LOG_LEVEL, PURCHASES_ERROR_CODE } from 'react-native-purchases';
import auth from '@react-native-firebase/auth';
import crashlytics from '@react-native-firebase/crashlytics';
import { useDispatch } from 'react-redux';
import { setEntitlement } from '../../redux/slices/premiumSlice';
import { withTimeout } from '../net/withRetry';
import { ENTITLEMENT_ID, REVENUECAT_API_KEY, isPurchasesConfigured } from './purchasesConfig';

const Ctx = createContext(null);

// Maps store errors to a status the UI can show. userCancelled is not an error.
export const describePurchaseError = e => {
  if (!e) return null;
  if (e.userCancelled || e.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return { kind: 'cancelled' };
  switch (e.code) {
    case PURCHASES_ERROR_CODE.NETWORK_ERROR:
      return { kind: 'network', message: 'No internet connection. Please try again when you are online.' };
    case PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR:
      return { kind: 'pending', message: 'Your payment is pending approval. Premium unlocks as soon as it goes through.' };
    case PURCHASES_ERROR_CODE.PRODUCT_ALREADY_PURCHASED_ERROR:
      return { kind: 'owned', message: 'You already have Premium. Tap "Restore purchase" to unlock it on this device.' };
    case PURCHASES_ERROR_CODE.PURCHASE_NOT_ALLOWED_ERROR:
      return { kind: 'notAllowed', message: 'Purchases are turned off on this device (check Screen Time / Family settings).' };
    case PURCHASES_ERROR_CODE.STORE_PROBLEM_ERROR:
      return { kind: 'store', message: 'The store is having trouble right now. Please try again later.' };
    default:
      return { kind: 'unknown', message: 'The purchase did not go through. You have not been charged.' };
  }
};

const readEntitlement = info => {
  const ent = info?.entitlements?.active?.[ENTITLEMENT_ID];
  return { isPremium: !!ent, expiresAt: ent?.expirationDate || null, productId: ent?.productIdentifier || null };
};

export const PurchasesProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error | unconfigured
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState(null);
  const configured = useRef(false);

  const apply = useCallback(info => dispatch(setEntitlement(readEntitlement(info))), [dispatch]);

  const loadOfferings = useCallback(async () => {
    if (!configured.current) return;
    setStatus('loading');
    setError(null);
    try {
      const offerings = await withTimeout(Purchases.getOfferings(), 12000, 'offerings');
      setPackages(offerings?.current?.availablePackages || []);
      setStatus('ready');
    } catch (e) {
      setError(describePurchaseError(e) || { kind: 'unknown', message: 'Could not load plans.' });
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    if (!isPurchasesConfigured()) {
      setStatus('unconfigured');
      return undefined;
    }
    try {
      if (__DEV__) Purchases.setLogLevel(LOG_LEVEL.WARN);
      Purchases.configure({ apiKey: REVENUECAT_API_KEY, appUserID: auth().currentUser?.uid || null });
      configured.current = true;
    } catch (e) {
      try { crashlytics().recordError(e); } catch (_) {}
      setStatus('error');
      return undefined;
    }
    const listener = info => apply(info);
    Purchases.addCustomerInfoUpdateListener(listener);
    Purchases.getCustomerInfo().then(apply).catch(() => {}); // offline: keep cached entitlement
    loadOfferings();
    // Keep the RevenueCat user in sync with Firebase so Premium follows the parent's account.
    const unsub = auth().onAuthStateChanged(u => {
      if (u) Purchases.logIn(u.uid).then(({ customerInfo }) => apply(customerInfo)).catch(() => {});
    });
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listener);
      unsub();
    };
  }, [apply, loadOfferings]);

  const purchase = useCallback(async pkg => {
    if (!configured.current) return { ok: false, error: { kind: 'unconfigured', message: 'Purchases are not set up yet.' } };
    try {
      const { customerInfo } = await Purchases.purchasePackage(pkg);
      apply(customerInfo);
      const ok = readEntitlement(customerInfo).isPremium;
      return ok ? { ok: true } : { ok: false, error: { kind: 'pending', message: 'Purchase received. Premium will unlock shortly.' } };
    } catch (e) {
      const err = describePurchaseError(e);
      if (err?.kind !== 'cancelled') { try { crashlytics().recordError(e); } catch (_) {} }
      return { ok: false, error: err };
    }
  }, [apply]);

  const restore = useCallback(async () => {
    if (!configured.current) return { ok: false, error: { kind: 'unconfigured', message: 'Purchases are not set up yet.' } };
    try {
      const info = await withTimeout(Purchases.restorePurchases(), 20000, 'restore');
      apply(info);
      return readEntitlement(info).isPremium
        ? { ok: true }
        : { ok: false, error: { kind: 'none', message: 'No previous purchase found for this store account.' } };
    } catch (e) {
      return { ok: false, error: describePurchaseError(e) };
    }
  }, [apply]);

  const value = useMemo(() => ({ status, packages, error, purchase, restore, reload: loadOfferings }), [status, packages, error, purchase, restore, loadOfferings]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const usePurchases = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePurchases must be used inside <PurchasesProvider>');
  return ctx;
};
