import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getPrayerTimesForDate } from '@islamic/core';

export default function RamadanScreen() {
  const [days, setDays] = useState<Record<number, boolean>>({});
  const times = useMemo(() => getPrayerTimesForDate(new Date(), 23.8103, 90.4125, 'hanafi', 'Karachi'), []);
  const completed = Object.values(days).filter(Boolean).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <View style={styles.timeCard}>
          <Text style={styles.label}>SUHOOR ENDS (FAJR)</Text>
          <Text style={styles.time}>{times.fajr.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
        </View>
        <View style={styles.timeCard}>
          <Text style={styles.label}>IFTAR (MAGHRIB)</Text>
          <Text style={styles.time}>{times.maghrib.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>30-Day Fasting Tracker</Text>
          <Text style={styles.counter}>{completed} / 30</Text>
        </View>
        <View style={styles.grid}>
          {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
            const done = !!days[d];
            return (
              <TouchableOpacity
                key={d}
                onPress={() => setDays((p) => ({ ...p, [d]: !p[d] }))}
                style={[styles.dayCell, done && styles.dayCellDone]}
              >
                <Text style={[styles.dayText, done && { color: '#ffffff' }]}>Day {d}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 14, paddingBottom: 32 },
  row: { flexDirection: 'row', gap: 10 },
  timeCard: { flex: 1, backgroundColor: '#065f46', borderRadius: 20, padding: 16 },
  label: { fontSize: 10, fontWeight: '800', color: '#a7f3d0' },
  time: { fontSize: 22, fontWeight: '900', color: '#ffffff', marginTop: 4 },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  counter: { fontSize: 13, fontWeight: '800', color: '#059669' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dayCell: { width: '18%', paddingVertical: 10, borderRadius: 12, backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' },
  dayCellDone: { backgroundColor: '#059669', borderColor: '#059669' },
  dayText: { fontSize: 11, fontWeight: '700', color: '#334155' },
});
