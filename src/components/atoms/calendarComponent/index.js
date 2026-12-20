import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, KZCard, Label, Title } from '../../kz';
import { palette, radius, space } from '../../../theme';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// "This week" strip: played days ticked in mint, today ringed in sky.
// playedDays: array of weekday indexes (0 = Monday). Defaults to days up to today when unknown.
export const CalendarComponent = ({ playedDays, stats }) => {
  const todayIdx = (new Date().getDay() + 6) % 7;
  const played = playedDays || [];
  return (
    <KZCard style={styles.card}>
      <View style={styles.head}>
        <Title style={{ fontSize: 18 }}>This week</Title>
        <View style={styles.tag}><Label style={{ color: palette.mintStrong, fontSize: 12 }}>{`${played.length} ${played.length === 1 ? 'day' : 'days'} played`}</Label></View>
      </View>
      <View style={styles.row}>
        {DAYS.map((d, i) => {
          const isToday = i === todayIdx;
          const did = played.includes(i);
          return (
            <View key={i} style={styles.day} accessible accessibilityLabel={`${d}${did ? ', played' : ''}${isToday ? ', today' : ''}`}>
              <Label style={{ color: palette.inkMuted }}>{d}</Label>
              <View style={[styles.dot, isToday && styles.today, did && styles.dotOn]}>
                {did ? <Icon name="check" size={18} strokeWidth={3.5} /> : isToday ? <Label>{new Date().getDate()}</Label> : null}
              </View>
            </View>
          );
        })}
      </View>
      {stats ? (
        <View style={styles.stats}>
          {stats.map(s => (
            <View key={s.label} style={[styles.stat, { backgroundColor: s.tint }]}>
              <Label style={{ color: palette.inkMuted }}>{s.label}</Label>
              <Title>{s.value}</Title>
            </View>
          ))}
        </View>
      ) : null}
    </KZCard>
  );
};
const styles = StyleSheet.create({
  card: { padding: space.lg, gap: space.md, marginBottom: space.lg },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tag: { backgroundColor: palette.mintSoft, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', gap: 6 },
  dot: { width: 34, height: 34, borderRadius: 17, backgroundColor: palette.sunken, alignItems: 'center', justifyContent: 'center' },
  dotOn: { backgroundColor: palette.mint, elevation: 2, shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  today: { borderWidth: 3, borderColor: palette.skyStrong, backgroundColor: palette.card },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, borderRadius: 18, paddingHorizontal: 12, paddingVertical: 10 },
});
