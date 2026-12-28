import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import {
  Body, BodyLg, ErrorState, H1, Icon, IconButton, InlineError, Kiddu, KZButton, KZCard, Label, ParentalGate, Title,
} from '../../../components/kz';
import { usePurchases } from '../../../services/purchases/PurchasesProvider';
import { PLAN_PRICES } from '../../../services/purchases/purchasesConfig';
import { palette, radius, space } from '../../../theme';

const BENEFITS = ['Every game and quiz unlocked', 'New stickers every week', 'All poems and songs', 'No ads, ever'];
const LABELS = { MONTHLY: '1 Month', THREE_MONTH: '3 Months', SIX_MONTH: '6 Months', ANNUAL: '1 Year' };
const MONTHS = { MONTHLY: 1, THREE_MONTH: 3, SIX_MONTH: 6, ANNUAL: 12 };
// Shown while the store isn't set up (or can't be reached), so parents still see the offer.
const PREVIEW = ['MONTHLY', 'THREE_MONTH', 'SIX_MONTH'].map(t => ({
  identifier: `preview-${t}`, packageType: t, preview: true,
  product: { title: LABELS[t], priceString: PLAN_PRICES[t].priceString, price: PLAN_PRICES[t].price },
}));
// "Billed monthly" for the monthly plan, else the saving against paying monthly.
const subline = (p, monthly) => {
  const m = MONTHS[p.packageType];
  if (m === 1) return 'Billed monthly';
  const base = monthly?.product?.price;
  const price = p.product?.price;
  if (base && price && m) {
    const save = Math.round((1 - price / (base * m)) * 100);
    if (save > 0) return `Save ${save}%`;
  }
  return m ? `Billed every ${m} months` : '';
};

const PremiumScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { status, packages, error, purchase, restore, reload } = usePurchases();
  const { isPremium, expiresAt } = useSelector(s => s.premiumReducer || {});
  const [selectedId, setSelectedId] = useState(null);
  const [gate, setGate] = useState(null); // 'buy' | 'restore' | null
  const [busy, setBusy] = useState(null); // 'buy' | 'restore' | null
  const [notice, setNotice] = useState(null); // { tone: 'ok' | 'warn', text }

  const storePlans = useMemo(() => packages.filter(p => LABELS[p.packageType] || p.product), [packages]);
  const preview = !storePlans.length && (status === 'unconfigured' || status === 'error');
  const plans = preview ? PREVIEW : storePlans;
  const monthly = plans.find(p => p.packageType === 'MONTHLY');
  useEffect(() => {
    if (!selectedId && plans.length) {
      const best = plans.find(p => p.packageType === 'SIX_MONTH') || plans[plans.length - 1];
      setSelectedId(best.identifier);
    }
  }, [plans, selectedId]);
  const selected = plans.find(p => p.identifier === selectedId);

  const runGated = async () => {
    const action = gate;
    setGate(null);
    setNotice(null);
    setBusy(action);
    const res = action === 'buy' ? await purchase(selected) : await restore();
    setBusy(null);
    if (res.ok) {
      setNotice({ tone: 'ok', text: action === 'buy' ? 'Welcome to Premium! Everything is unlocked.' : 'Premium restored on this device.' });
    } else if (res.error && res.error.kind !== 'cancelled') {
      setNotice({ tone: 'warn', text: res.error.message });
    }
  };

  const header = (
    <View style={[styles.hero, { paddingTop: insets.top + space.sm }]}>
      <IconButton icon="close" onPress={() => navigation.goBack()} accessibilityLabel="Close" />
      <View style={styles.heroRow}>
        <View style={styles.flex}>
          <View style={styles.crown}><Icon name="crown" size={28} /></View>
          <H1 style={{ marginTop: space.sm }}>{isPremium ? "You're Premium!" : 'Go Premium'}</H1>
          <BodyLg style={{ color: palette.ink }}>{isPremium ? 'Thanks for supporting Kiddu Island.' : 'Unlock all of Kiddu Island.'}</BodyLg>
        </View>
        <Kiddu pose="cheer" size={130} accessibilityLabel="" />
      </View>
    </View>
  );

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingBottom: 200 }}>
        {header}
        {isPremium ? (
          <View style={styles.pad}>
            <KZCard style={styles.activeCard}>
              <Icon name="check" size={28} color={palette.mintStrong} strokeWidth={3.5} />
              <View style={styles.flex}>
                <Title>Premium is active</Title>
                {expiresAt ? <Body style={{ color: palette.inkMuted }}>{`Renews or ends on ${new Date(expiresAt).toLocaleDateString()}`}</Body> : null}
                <Pressable onPress={() => Linking.openURL('https://play.google.com/store/account/subscriptions').catch(() => {})} accessibilityRole="link"><Label style={{ color: palette.skyStrong }}>Manage or cancel in Google Play</Label></Pressable>
              </View>
            </KZCard>
          </View>
        ) : status === 'loading' || status === 'idle' ? (
          <View style={styles.loading}><ActivityIndicator color={palette.skyStrong} size="large" /><Body>Loading plans…</Body></View>
        ) : (
          <View style={[styles.pad, { gap: space.xl, paddingTop: space.xxl }]} accessibilityRole="radiogroup">
            {plans.map(p => {
              const on = p.identifier === selectedId;
              const best = p.packageType === 'SIX_MONTH';
              return (
                <Pressable key={p.identifier} onPress={() => setSelectedId(p.identifier)} accessibilityRole="radio"
                  accessibilityState={{ checked: on }} accessibilityLabel={`${LABELS[p.packageType] || p.product.title}, ${p.product.priceString}`}
                  style={[styles.plan, on && styles.planOn]}>
                  {best ? <View style={styles.tag}><Label style={{ fontSize: 12 }}>BEST VALUE</Label></View> : null}
                  <View style={[styles.radio, on && { borderColor: palette.purpleStrong }]}>{on ? <View style={styles.radioDot} /> : null}</View>
                  <View style={styles.flex}>
                    <Title>{LABELS[p.packageType] || p.product.title}</Title>
                    <Label style={{ color: palette.inkMuted }}>{subline(p, monthly)}</Label>
                    {p.hasTrial ? <Label style={{ color: palette.mintStrong }}>Free trial available</Label> : null}
                  </View>
                  <Title>{p.product.priceString}</Title>
                </Pressable>
              );
            })}
          </View>
        )}
        <View style={[styles.pad, { gap: space.md, paddingTop: space.xl }]}>
          {BENEFITS.map(b => (
            <View key={b} style={styles.benefit}>
              <View style={styles.check}><Icon name="check" size={16} strokeWidth={3.5} /></View>
              <Body style={{ fontFamily: 'Nunito-ExtraBold' }}>{b}</Body>
            </View>
          ))}
          {preview ? (
            <View style={[styles.notice, { backgroundColor: palette.sunSoft }]}>
              <Body>{status === 'error' ? (error?.message || "Couldn't reach the store.") : 'Buying opens soon. Prices are in US dollars; Google Play shows your local price at checkout.'}</Body>
              {status === 'error' ? <Pressable onPress={reload} accessibilityRole="button" style={{ marginTop: 6 }}><Label style={{ color: palette.skyStrong }}>Try again</Label></Pressable> : null}
            </View>
          ) : null}
          {notice ? (
            <View style={[styles.notice, { backgroundColor: notice.tone === 'ok' ? palette.mintSoft : palette.oopsSoft }]} accessibilityLiveRegion="polite">
              <Body style={{ color: notice.tone === 'ok' ? palette.mintStrong : palette.oopsStrong }}>{notice.text}</Body>
            </View>
          ) : null}
          <Label style={styles.legal}>
            Subscriptions renew automatically at the price shown unless cancelled at least 24 hours before the end of the period.
            Payment is charged to your Google Play account. Manage or cancel anytime in Google Play > Subscriptions.
          </Label>
        </View>
      </ScrollView>

      {!isPremium && (status === 'ready' || preview) ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + space.lg }]}>
          <KZButton title="Continue" onPress={() => setGate('buy')} loading={busy === 'buy'} disabled={!selected || !!busy || preview} />
          <Pressable onPress={() => setGate('restore')} disabled={!!busy || status === 'unconfigured'} accessibilityRole="button" style={styles.restore}>
            {busy === 'restore' ? <ActivityIndicator color={palette.skyStrong} /> : <Label style={{ color: palette.skyStrong }}>Restore purchase</Label>}
          </Pressable>
        </View>
      ) : null}

      <ParentalGate
        visible={!!gate}
        reason={gate === 'restore' ? 'Restoring a purchase is for grown-ups.' : 'Buying Premium is for grown-ups.'}
        onPass={runGated}
        onCancel={() => setGate(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  flex: { flex: 1 },
  pad: { paddingHorizontal: space.xl },
  hero: { backgroundColor: palette.purple, borderBottomLeftRadius: 48, borderBottomRightRadius: 48, paddingHorizontal: space.xl, paddingBottom: space.xl, overflow: 'hidden' },
  heroRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
  crown: { width: 56, height: 56, borderRadius: 28, backgroundColor: palette.sun, alignItems: 'center', justifyContent: 'center' },
  loading: { alignItems: 'center', gap: space.md, padding: space.xxl },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: radius.lg, borderWidth: 1, borderColor: palette.lineSoft, backgroundColor: palette.card },
  planOn: { borderWidth: 2.5, borderColor: palette.purpleStrong, backgroundColor: palette.purpleSoft },
  tag: { position: 'absolute', top: -14, left: 20, backgroundColor: palette.sun, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 4 },
  radio: { width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: palette.line, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.white },
  radioDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: palette.purpleStrong },
  benefit: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  check: { width: 30, height: 30, borderRadius: 15, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  notice: { borderRadius: radius.md, padding: space.lg },
  legal: { color: palette.inkMuted, fontSize: 12, lineHeight: 17, fontFamily: 'Nunito-SemiBold', marginTop: space.md },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: space.xl, paddingTop: space.md, backgroundColor: palette.page, gap: space.sm, alignItems: 'stretch' },
  restore: { alignItems: 'center', paddingVertical: space.sm, minHeight: 44, justifyContent: 'center' },
  activeCard: { flexDirection: 'row', gap: space.md, padding: space.lg, marginTop: space.xl, alignItems: 'flex-start' },
});

export default PremiumScreen;
