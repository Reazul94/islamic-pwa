import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';

const DHIKR_PRESETS = [
  { id: 'subhanallah', arabic: 'سُبْحَانَ اللَّهِ', label: 'SubhanAllah', target: 33 },
  { id: 'alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', label: 'Alhamdulillah', target: 33 },
  { id: 'allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', label: 'Allahu Akbar', target: 34 },
];

export default function AmalTab() {
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);
  const [prayers, setPrayers] = useState<Record<string, boolean>>({
    Fajr: false,
    Dhuhr: false,
    Asr: false,
    Maghrib: false,
    Isha: false,
  });

  const currentDhikr = DHIKR_PRESETS[selected];

  const handleTap = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setCount((c) => c + 1);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Interactive Tasbih */}
      <View style={styles.tasbihCard}>
        <Text style={styles.badge}>DIGITAL TASBIH</Text>
        <Text style={styles.arabic}>{currentDhikr.arabic}</Text>
        <Text style={styles.dhikrLabel}>{currentDhikr.label}</Text>
        <Text style={styles.counter}>
          {count} / {currentDhikr.target}
        </Text>

        <View style={styles.presetRow}>
          {DHIKR_PRESETS.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                setSelected(idx);
                setCount(0);
              }}
              style={[styles.presetBtn, selected === idx && styles.presetBtnActive]}
            >
              <Text style={[styles.presetText, selected === idx && { color: '#ffffff' }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity onPress={handleTap} style={styles.tapButton}>
            <Text style={styles.tapButtonText}>Tap to Count</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCount(0)} style={styles.resetBtn}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Daily Salah Checklist */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Today&apos;s Salah Checklist</Text>
        {Object.keys(prayers).map((name) => {
          const done = prayers[name];
          return (
            <TouchableOpacity
              key={name}
              onPress={() => setPrayers((p) => ({ ...p, [name]: !p[name] }))}
              style={[styles.prayerRow, done && styles.prayerRowDone]}
            >
              <Text style={[styles.prayerText, done && { color: '#065f46', fontWeight: '800' }]}>
                {name}
              </Text>
              <Text style={styles.statusText}>{done ? 'Completed' : 'Tap to log'}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  tasbihCard: {
    backgroundColor: '#065f46',
    borderRadius: 26,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  badge: { fontSize: 10, fontWeight: '800', color: '#a7f3d0', letterSpacing: 1 },
  arabic: { fontSize: 28, color: '#ffffff', fontWeight: '700' },
  dhikrLabel: { fontSize: 14, color: '#d1fae5', fontWeight: '700' },
  counter: { fontSize: 36, fontWeight: '900', color: '#fcd34d', marginVertical: 4 },
  presetRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  presetBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.15)' },
  presetBtnActive: { backgroundColor: '#10b981' },
  presetText: { fontSize: 11, fontWeight: '700', color: '#d1fae5' },
  actionRow: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 8 },
  tapButton: { flex: 1, backgroundColor: '#ffffff', borderRadius: 16, paddingVertical: 14, alignItems: 'center' },
  tapButtonText: { fontSize: 15, fontWeight: '800', color: '#065f46' },
  resetBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, paddingHorizontal: 18, justifyContent: 'center' },
  resetText: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a', marginBottom: 4 },
  prayerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  prayerRowDone: { backgroundColor: '#ecfdf5', borderColor: '#10b981' },
  prayerText: { fontSize: 14, fontWeight: '700', color: '#334155' },
  statusText: { fontSize: 12, fontWeight: '700', color: '#059669' },
});
