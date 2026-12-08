import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useMobileStore, MOBILE_THEMES } from '../../store/useMobileStore';

const DHIKR_PRESETS = [
  { id: 'subhanallah', arabic: 'سُبْحَانَ اللَّهِ', label: 'SubhanAllah', target: 33 },
  { id: 'alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', label: 'Alhamdulillah', target: 33 },
  { id: 'allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', label: 'Allahu Akbar', target: 34 },
  { id: 'istighfar', arabic: 'أَسْتَغْفِرُ اللَّهَ', label: 'Astaghfirullah', target: 100 },
];

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha', 'Tahajjud'];

export default function AmalTab() {
  const {
    themeId,
    mode,
    tasbihCount,
    tasbihTotal,
    salahLog,
    setTasbihCount,
    incrementTasbih,
    toggleSalah,
  } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [selected, setSelected] = useState(0);
  const currentDhikr = DHIKR_PRESETS[selected];

  const handleTap = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    incrementTasbih();
  };

  const completedPrayers = PRAYERS.filter((p) => salahLog[p]).length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#020617' : '#f1f5f9' }]}
      contentContainerStyle={styles.content}
    >
      {/* Persistent Digital Tasbih */}
      <View style={[styles.tasbihCard, { backgroundColor: palette.dark }]}>
        <View style={styles.rowBetween}>
          <Text style={styles.badge}>DIGITAL TASBIH</Text>
          <Text style={styles.totalBadge}>Total: {tasbihTotal}</Text>
        </View>
        <Text style={styles.arabic}>{currentDhikr.arabic}</Text>
        <Text style={styles.dhikrLabel}>{currentDhikr.label}</Text>
        <Text style={styles.counter}>
          {tasbihCount} / {currentDhikr.target}
        </Text>

        <View style={styles.presetRow}>
          {DHIKR_PRESETS.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                setSelected(idx);
                setTasbihCount(0);
              }}
              style={[
                styles.presetBtn,
                selected === idx && { backgroundColor: palette.primary },
              ]}
            >
              <Text style={[styles.presetText, selected === idx && { color: '#ffffff' }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity onPress={handleTap} style={styles.tapButton}>
            <Text style={[styles.tapButtonText, { color: palette.dark }]}>Tap to Count</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setTasbihCount(0)} style={styles.resetBtn}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Persistent Daily Salah Checklist */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            borderColor: isDark ? '#1e293b' : '#e2e8f0',
          },
        ]}
      >
        <View style={styles.rowBetween}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#f8fafc' : '#0f172a' }]}>
            Daily Salah Tracker
          </Text>
          <Text style={[styles.progressText, { color: palette.primary }]}>
            {completedPrayers} / {PRAYERS.length}
          </Text>
        </View>

        {PRAYERS.map((name) => {
          const done = !!salahLog[name];
          return (
            <TouchableOpacity
              key={name}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                toggleSalah(name);
              }}
              style={[
                styles.prayerRow,
                {
                  backgroundColor: done
                    ? isDark
                      ? '#064e3b'
                      : palette.light
                    : isDark
                      ? '#1e293b'
                      : '#f8fafc',
                  borderColor: done ? palette.primary : isDark ? '#334155' : '#e2e8f0',
                },
              ]}
            >
              <Text
                style={[
                  styles.prayerText,
                  { color: isDark ? '#f8fafc' : '#334155' },
                  done && { color: isDark ? '#ffffff' : palette.dark, fontWeight: '800' },
                ]}
              >
                {name}
              </Text>
              <Text style={[styles.statusText, { color: palette.primary }]}>
                {done ? '✓ Completed' : 'Tap to log'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 14, gap: 16, paddingBottom: 32 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' },
  tasbihCard: { borderRadius: 26, padding: 20, alignItems: 'center', gap: 10 },
  badge: { fontSize: 10, fontWeight: '800', color: '#a7f3d0', letterSpacing: 1 },
  totalBadge: { fontSize: 11, fontWeight: '800', color: '#fde68a' },
  arabic: { fontSize: 28, color: '#ffffff', fontWeight: '700' },
  dhikrLabel: { fontSize: 14, color: '#d1fae5', fontWeight: '700' },
  counter: { fontSize: 38, fontWeight: '900', color: '#fcd34d', marginVertical: 4 },
  presetRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', justifyContent: 'center' },
  presetBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.15)' },
  presetText: { fontSize: 11, fontWeight: '700', color: '#d1fae5' },
  actionRow: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 8 },
  tapButton: { flex: 1, backgroundColor: '#ffffff', borderRadius: 16, paddingVertical: 15, alignItems: 'center' },
  tapButtonText: { fontSize: 15, fontWeight: '900' },
  resetBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, paddingHorizontal: 18, justifyContent: 'center' },
  resetText: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  card: { borderRadius: 22, padding: 16, borderWidth: 1, gap: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '800' },
  progressText: { fontSize: 13, fontWeight: '800' },
  prayerRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 13, borderRadius: 14, borderWidth: 1 },
  prayerText: { fontSize: 14, fontWeight: '700' },
  statusText: { fontSize: 12, fontWeight: '800' },
});
