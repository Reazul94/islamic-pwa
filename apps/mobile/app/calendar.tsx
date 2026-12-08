import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getHijriDate, getBengaliDate } from '@islamic/core';
import events from '@islamic/data/calendar/islamic-events.json';

export default function CalendarScreen() {
  const [adj, setAdj] = useState(0);
  const now = new Date();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.badge}>TODAY&apos;S TRILINGUAL DATE</Text>
        <Text style={styles.hijri}>{getHijriDate(now, adj)}</Text>
        <Text style={styles.sub}>{now.toDateString()} • {getBengaliDate(now)}</Text>
        <View style={styles.adjRow}>
          {[-1, 0, 1].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => setAdj(d)}
              style={[styles.adjBtn, adj === d && { backgroundColor: '#ffffff' }]}
            >
              <Text style={[styles.adjText, adj === d && { color: '#065f46' }]}>
                {d > 0 ? `+${d}d` : `${d}d`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {(events as any[]).map((ev) => (
        <View key={ev.id} style={styles.card}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{ev.titleEn} • {ev.titleBn}</Text>
            <Text style={styles.desc}>{ev.descriptionEn}</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillText}>{ev.hijriDay} {ev.hijriMonth}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 10, paddingBottom: 32 },
  hero: { backgroundColor: '#065f46', borderRadius: 22, padding: 18, gap: 6 },
  badge: { fontSize: 10, fontWeight: '800', color: '#a7f3d0' },
  hijri: { fontSize: 18, fontWeight: '800', color: '#fde68a' },
  sub: { fontSize: 12, color: '#ffffff' },
  adjRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  adjBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.18)' },
  adjText: { fontSize: 11, fontWeight: '800', color: '#ffffff' },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#ffffff', padding: 14, borderRadius: 18, borderWidth: 1, borderColor: '#e2e8f0' },
  title: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  desc: { fontSize: 12, color: '#64748b', marginTop: 2 },
  pill: { backgroundColor: '#ecfdf5', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  pillText: { fontSize: 10, fontWeight: '800', color: '#059669' },
});
