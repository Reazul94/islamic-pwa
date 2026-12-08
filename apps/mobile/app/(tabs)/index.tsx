import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { getPrayerTimesForDate, getHijriDate, getBengaliDate } from '@islamic/core';
import { getTranslation } from '@islamic/localization';

export default function HomeScreen() {
  const [lang, setLang] = useState<'bn' | 'en' | 'ar'>('bn');
  const [madhhab, setMadhhab] = useState<'hanafi' | 'shafi'>('hanafi');
  const [now, setNow] = useState(new Date());
  const t = getTranslation(lang);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const times = useMemo(
    () => getPrayerTimesForDate(now, 23.8103, 90.4125, madhhab, 'Karachi'),
    [now, madhhab]
  );

  const prayerList = [
    { id: 'fajr', label: 'Fajr', time: times.fajr },
    { id: 'sunrise', label: 'Sunrise', time: times.sunrise },
    { id: 'dhuhr', label: 'Dhuhr', time: times.dhuhr },
    { id: 'asr', label: 'Asr', time: times.asr },
    { id: 'maghrib', label: 'Maghrib', time: times.maghrib },
    { id: 'isha', label: 'Isha', time: times.isha },
  ];

  const nextPrayer = prayerList.find((p) => p.time > now) || prayerList[0];
  const diffMs = Math.max(0, nextPrayer.time.getTime() - now.getTime());
  const hrs = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Hero Card */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.title}>{t.appName}</Text>
            <Text style={styles.hijri}>{getHijriDate(now)}</Text>
            <Text style={styles.subtitle}>{getBengaliDate(now)} • Dhaka</Text>
          </View>
          <View style={styles.langRow}>
            {(['bn', 'en', 'ar'] as const).map((code) => (
              <TouchableOpacity
                key={code}
                onPress={() => setLang(code)}
                style={[styles.langPill, lang === code && styles.langPillActive]}
              >
                <Text style={[styles.langText, lang === code && styles.langTextActive]}>
                  {code.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.countdownBox}>
          <View>
            <Text style={styles.nextLabel}>{t.nextPrayer}</Text>
            <Text style={styles.nextName}>{nextPrayer.label.toUpperCase()}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.countdownVal}>{hrs}h {mins}m</Text>
            <Text style={styles.nextLabel}>{t.remaining}</Text>
          </View>
        </View>

        <View style={styles.prayerGrid}>
          {prayerList.map((p) => {
            const isNext = p.id === nextPrayer.id;
            return (
              <View key={p.id} style={[styles.prayerCell, isNext && styles.prayerCellActive]}>
                <Text style={[styles.prayerName, isNext && { color: '#065f46' }]}>{p.label}</Text>
                <Text style={[styles.prayerTime, isNext && { color: '#0f172a' }]}>
                  {p.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Madhhab Quick Switch */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Asr Calculation Madhhab</Text>
          <View style={styles.langRow}>
            {(['hanafi', 'shafi'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => setMadhhab(m)}
                style={[styles.madhhabBtn, madhhab === m && styles.madhhabBtnActive]}
              >
                <Text style={[styles.madhhabText, madhhab === m && { color: '#ffffff' }]}>
                  {m.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Daily Reflection */}
      <View style={styles.card}>
        <Text style={styles.badge}>DAILY QURANIC REFLECTION</Text>
        <Text style={styles.arabicText}>فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ</Text>
        <Text style={styles.bodyText}>
          So remember Me; I will remember you. And be grateful to Me and do not deny Me.
        </Text>
        <Text style={styles.refText}>Surah Al-Baqarah 2:152</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  hero: { backgroundColor: '#065f46', borderRadius: 28, padding: 18, gap: 14 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 22, fontWeight: '800', color: '#ffffff' },
  hijri: { fontSize: 12, color: '#fde68a', fontWeight: '700', marginTop: 2 },
  subtitle: { fontSize: 12, color: '#d1fae5', marginTop: 2 },
  langRow: { flexDirection: 'row', gap: 6 },
  langPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.15)' },
  langPillActive: { backgroundColor: '#ffffff' },
  langText: { fontSize: 10, fontWeight: '800', color: '#ffffff' },
  langTextActive: { color: '#065f46' },
  countdownBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 20,
    padding: 14,
  },
  nextLabel: { fontSize: 10, fontWeight: '700', color: '#d1fae5', textTransform: 'uppercase' },
  nextName: { fontSize: 22, fontWeight: '900', color: '#ffffff' },
  countdownVal: { fontSize: 18, fontWeight: '900', color: '#fcd34d' },
  prayerGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  prayerCell: {
    width: '31.5%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  prayerCellActive: { backgroundColor: '#ffffff' },
  prayerName: { fontSize: 10, fontWeight: '700', color: '#d1fae5' },
  prayerTime: { fontSize: 12, fontWeight: '800', color: '#ffffff', marginTop: 2 },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  madhhabBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: '#f1f5f9' },
  madhhabBtnActive: { backgroundColor: '#059669' },
  madhhabText: { fontSize: 11, fontWeight: '800', color: '#334155' },
  badge: { fontSize: 10, fontWeight: '800', color: '#059669', letterSpacing: 0.8 },
  arabicText: { fontSize: 20, textAlign: 'right', color: '#065f46', lineHeight: 34 },
  bodyText: { fontSize: 13, color: '#334155', lineHeight: 20 },
  refText: { fontSize: 11, fontWeight: '700', color: '#64748b' },
});
