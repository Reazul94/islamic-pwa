import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { getPrayerTimesForDate, getHijriDate, getBengaliDate } from '@islamic/core';
import { getTranslation } from '@islamic/localization';
import { useMobileStore, MOBILE_THEMES, MobileMadhhab } from '../../store/useMobileStore';

const QUICK_ACTIONS = [
  { label: 'Quran', route: '/quran', icon: 'book-outline' },
  { label: 'Hadith', route: '/hadith', icon: 'library-outline' },
  { label: 'Hisnul', route: '/hisnul-muslim', icon: 'shield-checkmark-outline' },
  { label: 'Qibla', route: '/(tabs)/tools', icon: 'compass-outline' },
  { label: '99 Names', route: '/names', icon: 'heart-outline' },
  { label: 'Zakat', route: '/zakat', icon: 'calculator-outline' },
  { label: 'Ramadan', route: '/ramadan', icon: 'moon-outline' },
  { label: 'Calendar', route: '/calendar', icon: 'calendar-outline' },
];

export default function HomeScreen() {
  const router = useRouter();
  const {
    language,
    mode,
    themeId,
    madhhab,
    city,
    latitude,
    longitude,
    setLanguage,
    toggleMode,
    setThemeId,
    setMadhhab,
    setLocation,
  } = useMobileStore();

  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';
  const t = getTranslation(language);

  const [now, setNow] = useState(new Date());
  const [showPrefs, setShowPrefs] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const detectGps = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(
        `GPS (${loc.coords.latitude.toFixed(2)}, ${loc.coords.longitude.toFixed(2)})`,
        loc.coords.latitude,
        loc.coords.longitude
      );
    } catch {
      // Keep current coordinates
    }
  };

  const times = useMemo(
    () => getPrayerTimesForDate(now, latitude, longitude, madhhab, 'Karachi'),
    [now, latitude, longitude, madhhab]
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
  const secs = Math.floor((diffMs % 60000) / 1000);

  const bgMain = isDark ? '#020617' : '#f1f5f9';
  const cardBg = isDark ? '#0f172a' : '#ffffff';
  const borderCol = isDark ? '#1e293b' : '#e2e8f0';
  const textCol = isDark ? '#f8fafc' : '#0f172a';
  const mutedCol = isDark ? '#94a3b8' : '#64748b';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgMain }]}
      contentContainerStyle={styles.content}
    >
      {/* Hero Card */}
      <View style={[styles.hero, { backgroundColor: palette.dark }]}>
        <View style={styles.heroTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{t.appName}</Text>
            <Text style={styles.hijri}>{getHijriDate(now)}</Text>
            <Text style={styles.subtitle}>
              {getBengaliDate(now)} • {city}
            </Text>
          </View>
          <View style={styles.topControls}>
            <TouchableOpacity onPress={toggleMode} style={styles.iconBtn}>
              <Ionicons name={isDark ? 'sunny' : 'moon'} size={16} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowPrefs(!showPrefs)} style={styles.iconBtn}>
              <Ionicons name={showPrefs ? 'close' : 'options'} size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Language Pills */}
        <View style={styles.langRow}>
          {[
            { id: 'bn', label: 'BAN' },
            { id: 'en', label: 'ENG' },
            { id: 'ar', label: 'ARB' },
          ].map((code) => (
            <TouchableOpacity
              key={code.id}
              onPress={() => setLanguage(code.id as any)}
              style={[styles.langPill, language === code.id && styles.langPillActive]}
            >
              <Text style={[styles.langText, language === code.id && { color: palette.dark }]}>
                {code.label}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={detectGps} style={styles.gpsPill}>
            <Ionicons name="location" size={12} color="#fde68a" />
            <Text style={styles.gpsText}>GPS</Text>
          </TouchableOpacity>
        </View>

        {/* Preferences Drawer (Themes + Madhhab) */}
        {showPrefs && (
          <View style={styles.prefsBox}>
            <Text style={styles.prefsLabel}>THEME PALETTE</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {Object.entries(MOBILE_THEMES).map(([id, item]) => (
                <TouchableOpacity
                  key={id}
                  onPress={() => setThemeId(id)}
                  style={[
                    styles.swatchBtn,
                    themeId === id && { borderColor: '#ffffff', borderWidth: 2 },
                  ]}
                >
                  <View style={[styles.swatchDot, { backgroundColor: item.primary }]} />
                  <Text style={styles.swatchText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={[styles.prefsLabel, { marginTop: 8 }]}>MADHHAB</Text>
            <View style={styles.madhhabRow}>
              {(['hanafi', 'shafi', 'maliki', 'hanbali', 'jafari'] as MobileMadhhab[]).map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => setMadhhab(m)}
                  style={[styles.madhhabPill, madhhab === m && { backgroundColor: '#ffffff' }]}
                >
                  <Text style={[styles.madhhabPillText, madhhab === m && { color: palette.dark }]}>
                    {m.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Next Prayer Countdown */}
        <View style={styles.countdownBox}>
          <View>
            <Text style={styles.nextLabel}>{t.nextPrayer}</Text>
            <Text style={styles.nextName}>{nextPrayer.label.toUpperCase()}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.countdownVal}>
              {hrs}h {String(mins).padStart(2, '0')}m {String(secs).padStart(2, '0')}s
            </Text>
            <Text style={styles.nextLabel}>{t.remaining}</Text>
          </View>
        </View>

        {/* 6-Prayer Schedule Grid */}
        <View style={styles.prayerGrid}>
          {prayerList.map((p) => {
            const isNext = p.id === nextPrayer.id;
            return (
              <View key={p.id} style={[styles.prayerCell, isNext && styles.prayerCellActive]}>
                <Text style={[styles.prayerName, isNext && { color: palette.dark }]}>{p.label}</Text>
                <Text style={[styles.prayerTime, isNext && { color: '#0f172a' }]}>
                  {p.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Quick Actions Grid */}
      <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
        <Text style={[styles.sectionTitle, { color: textCol }]}>Quick Access</Text>
        <View style={styles.quickGrid}>
          {QUICK_ACTIONS.map((act) => (
            <TouchableOpacity
              key={act.label}
              onPress={() => router.push(act.route as any)}
              style={[styles.quickItem, { backgroundColor: isDark ? '#1e293b' : palette.light }]}
            >
              <Ionicons name={act.icon as any} size={20} color={palette.primary} />
              <Text style={[styles.quickLabel, { color: textCol }]}>{act.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Daily Reflection */}
      <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
        <Text style={[styles.badge, { color: palette.primary }]}>DAILY QURANIC REFLECTION</Text>
        <Text style={[styles.arabicText, { color: isDark ? '#a7f3d0' : palette.dark }]}>
          فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ
        </Text>
        <Text style={[styles.bodyText, { color: textCol }]}>
          সুতরাং তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করবো। আর আমার প্রতি কৃতজ্ঞতা প্রকাশ করো।
        </Text>
        <Text style={[styles.refText, { color: mutedCol }]}>Surah Al-Baqarah 2:152</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 14, gap: 14, paddingBottom: 32 },
  hero: { borderRadius: 28, padding: 18, gap: 12 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  title: { fontSize: 21, fontWeight: '900', color: '#ffffff' },
  hijri: { fontSize: 12, color: '#fde68a', fontWeight: '700', marginTop: 2 },
  subtitle: { fontSize: 11, color: '#d1fae5', marginTop: 2 },
  topControls: { flexDirection: 'row', gap: 6 },
  iconBtn: { padding: 8, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.16)' },
  langRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  langPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.15)' },
  langPillActive: { backgroundColor: '#ffffff' },
  langText: { fontSize: 10, fontWeight: '800', color: '#ffffff' },
  gpsPill: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  gpsText: { fontSize: 10, fontWeight: '800', color: '#fde68a' },
  prefsBox: { backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 18, padding: 12, gap: 6 },
  prefsLabel: { fontSize: 10, fontWeight: '800', color: '#d1fae5', letterSpacing: 0.7 },
  swatchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  swatchDot: { width: 10, height: 10, borderRadius: 5 },
  swatchText: { fontSize: 11, fontWeight: '700', color: '#ffffff' },
  madhhabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  madhhabPill: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.15)' },
  madhhabPillText: { fontSize: 10, fontWeight: '800', color: '#ffffff' },
  countdownBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 18,
    padding: 14,
  },
  nextLabel: { fontSize: 10, fontWeight: '700', color: '#d1fae5', textTransform: 'uppercase' },
  nextName: { fontSize: 22, fontWeight: '900', color: '#ffffff' },
  countdownVal: { fontSize: 17, fontWeight: '900', color: '#fcd34d' },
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
  card: { borderRadius: 22, padding: 16, borderWidth: 1, gap: 10 },
  sectionTitle: { fontSize: 15, fontWeight: '800' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  quickItem: { width: '23%', borderRadius: 16, paddingVertical: 12, alignItems: 'center', gap: 5 },
  quickLabel: { fontSize: 11, fontWeight: '700' },
  badge: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  arabicText: { fontSize: 20, textAlign: 'right', lineHeight: 34 },
  bodyText: { fontSize: 13, lineHeight: 20 },
  refText: { fontSize: 11, fontWeight: '700' },
});
