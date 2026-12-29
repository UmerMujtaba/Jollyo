import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Platform } from 'react-native';
import crashlytics from '@react-native-firebase/crashlytics';
import {
  ErrorCode, endConnection, fetchProducts, finishTransaction, getAvailablePurchases, initConnection,
  purchaseErrorListener, purchaseUpdatedListener, requestPurchase,
} from 'react-native-iap';
import { useDispatch } from 'react-redux';
import { setEntitlement } from '../../redux/slices/premiumSlice';
import { withTimeout } from '../net/withRetry';
import { PLAN_ORDER, PLAN_PRICES, PREMIUM_SKUS, planForSku } from './purchasesConfig';

/**
 * Google Play Billing for Premium. Exposes the same API the Premium screen already uses:
 * { status, packages, error, purchase(pkg), restore(), reload() }.
 * status: idle | loading | ready | error | unconfigured (unconfigured = not Android / billing off)
 */
const Ctx = createContext(null);
const log = e => { try { crashlytics().recordError(e instanceof Error ? e : new Error(String(e?.message || e))); } catch (_) {} };

export const describePurchaseError = e => {
  if (!e) return null;
  switch (e.code) {
    case ErrorCode.UserCancelled: return { kind: 'cancelled' };
    case ErrorCode.NetworkError: return { kind: 'network', message: 'No internet connection. Please try again when you are online.' };
    case ErrorCode.Pending: return { kind: 'pending', message: 'Your payment is pending. Premium unlocks as soon as Google Play confirms it.' };
    case ErrorCode.AlreadyOwned: return { kind: 'owned', message: 'You already have Premium. Tap "Restore purchase" to unlock it here.' };
    case ErrorCode.BillingUnavailable: return { kind: 'store', message: 'Google Play billing is not available on this device.' };
    case ErrorCode.ItemUnavailable:
    case ErrorCode.SkuNotFound:
      return { kind: 'store', message: 'This plan is not available on Google Play yet. Please try again later.', code: e.code };
    case ErrorCode.PurchaseInProgress: return { kind: 'pending', message: 'A purchase is already open. Please finish it first.' };
    default:
      // Show the store's code so testers can report exactly what failed (e.g. developer-error).
      return {
        kind: 'unknown',
        code: e.code,
        message: `The purchase did not go through. You have not been charged.${e.code ? ` (code: ${e.code}${e.debugMessage ? ` – ${e.debugMessage}` : ''})` : ''}`,
      };
  }
};

// The plan's regular price: the base-plan offer (no promo tags), else the dearest offer.
const baseOffer = product => {
  const offers = product?.subscriptionOffers || [];
  return offers.find(o => !(o.offerTagsAndroid || []).length && (!o.basePlanIdAndroid || o.id === o.basePlanIdAndroid))
    || [...offers].sort((a, b) => (b.price || 0) - (a.price || 0))[0] || null;
};

const toPackage = product => {
  const type = planForSku(product.id);
  const offer = baseOffer(product);
  return {
    identifier: product.id,
    packageType: type,
    sku: product.id,
    offerToken: offer?.offerTokenAndroid || null,
    hasTrial: (product.subscriptionOffers || []).some(o => o.paymentMode === 'free-trial' || o.price === 0),
    product: {
      title: product.displayName || product.title,
      priceString: offer?.displayPrice || product.displayPrice || PLAN_PRICES[type]?.priceString,
      price: offer?.price ?? product.price ?? PLAN_PRICES[type]?.price,
    },
  };
};

const activeFrom = purchases => (purchases || []).find(p => PREMIUM_SKUS.includes(p.productId) && p.purchaseState === 'purchased') || null;

export const PurchasesProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [status, setStatus] = useState('idle');
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState(null);
  const connected = useRef(false);
  const pending = useRef(null); // resolver of the purchase the user is in the middle of

  const grant = useCallback(p => dispatch(setEntitlement({ isPremium: !!p, expiresAt: null, productId: p?.productId || null })), [dispatch]);

  const loadProducts = useCallback(async () => {
    if (!connected.current) return;
    setStatus('loading');
    setError(null);
    try {
      const products = await withTimeout(fetchProducts({ skus: PREMIUM_SKUS, type: 'subs' }), 15000, 'products');
      const list = (products || []).filter(p => planForSku(p.id)).map(toPackage)
        .sort((a, b) => PLAN_ORDER.indexOf(a.packageType) - PLAN_ORDER.indexOf(b.packageType));
      setPackages(list);
      setStatus(list.length ? 'ready' : 'error');
      if (!list.length) setError({ kind: 'store', message: 'Plans are not live on Google Play yet.' });
    } catch (e) {
      setError(describePurchaseError(e) || { kind: 'unknown', message: 'Could not load plans.' });
      setStatus('error');
    }
  }, []);

  // Keeps Premium in step with Google Play (also catches renewals/cancellations on launch).
  const refreshOwned = useCallback(async () => {
    const owned = activeFrom(await withTimeout(getAvailablePurchases(), 15000, 'purchases'));
    grant(owned);
    return owned;
  }, [grant]);

  useEffect(() => {
    if (Platform.OS !== 'android') { setStatus('unconfigured'); return undefined; }
    let alive = true;
    const onPurchase = async purchase => {
      if (!PREMIUM_SKUS.includes(purchase?.productId)) return;
      if (purchase.purchaseState !== 'purchased') {
        pending.current?.({ ok: false, error: { kind: 'pending', message: 'Your payment is pending. Premium unlocks as soon as Google Play confirms it.' } });
        pending.current = null;
        return;
      }
      try {
        // Acknowledge within 3 days or Google refunds it automatically.
        await finishTransaction({ purchase, isConsumable: false });
      } catch (e) { log(e); }
      grant(purchase);
      pending.current?.({ ok: true });
      pending.current = null;
    };
    const subA = purchaseUpdatedListener(p => { onPurchase(p); });
    const subB = purchaseErrorListener(e => {
      const err = describePurchaseError(e);
      if (err?.kind !== 'cancelled') log(new Error(`IAP ${e?.code}: ${e?.message} ${e?.debugMessage || ''}`));
      pending.current?.({ ok: false, error: err });
      pending.current = null;
    });
    (async () => {
      try {
        await initConnection();
        if (!alive) return;
        connected.current = true;
        await loadProducts();
        refreshOwned().catch(() => {}); // offline: keep the cached entitlement
      } catch (e) {
        log(e);
        // e.g. "Nitro runtime not installed": the installed app was built before react-native-iap was added.
        if (alive) { setError({ kind: 'store', message: "Google Play billing isn't available in this build. Install the latest build from Google Play and try again." }); setStatus('error'); }
      }
    })();
    return () => {
      alive = false;
      subA?.remove?.();
      subB?.remove?.();
      connected.current = false;
      endConnection().catch(() => {});
    };
  }, [loadProducts, refreshOwned, grant]);

  const purchase = useCallback(pkg => new Promise(resolve => {
    if (!connected.current || !pkg?.sku) { resolve({ ok: false, error: { kind: 'unconfigured', message: 'Google Play is not ready yet.' } }); return; }
    pending.current = resolve;
    requestPurchase({
      type: 'subs',
      request: { google: { skus: [pkg.sku], subscriptionOffers: pkg.offerToken ? [{ sku: pkg.sku, offerToken: pkg.offerToken }] : [] } },
    }).catch(e => {
      log(new Error(`IAP request ${e?.code}: ${e?.message} ${e?.debugMessage || ''}`));
      const err = describePurchaseError(e);
      if (pending.current === resolve) { pending.current = null; resolve({ ok: false, error: err }); }
    });
  }), []);

  const restore = useCallback(async () => {
    if (!connected.current) return { ok: false, error: { kind: 'unconfigured', message: 'Google Play is not ready yet.' } };
    try {
      const owned = await refreshOwned();
      if (owned && owned.isAcknowledgedAndroid === false) finishTransaction({ purchase: owned, isConsumable: false }).catch(() => {});
      return owned ? { ok: true } : { ok: false, error: { kind: 'none', message: 'No Premium purchase found for this Google account.' } };
    } catch (e) {
      return { ok: false, error: describePurchaseError(e) };
    }
  }, [refreshOwned]);

  const value = useMemo(() => ({ status, packages, error, purchase, restore, reload: loadProducts }), [status, packages, error, purchase, restore, loadProducts]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const usePurchases = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePurchases must be used inside <PurchasesProvider>');
  return ctx;
};
