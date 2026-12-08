import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const STEPS = [
  { id: 'ihram', title: '1. Ihram & Miqat Intention', desc: 'Perform Ghusl, wear Ihram, make Niyyah at Miqat, and recite Talbiyah.' },
  { id: 'tawaf', title: '2. Tawaf around the Kaaba (7 Circuits)', desc: 'Begin at Hajar al-Aswad, keeping the Kaaba on your left.' },
  { id: 'sai', title: "3. Sa'i between Safa & Marwah", desc: 'Walk 7 laps starting at Safa and ending at Marwah.' },
  { id: 'halq', title: '4. Halq or Taqsir', desc: 'Men shave or trim hair; women trim a fingertip length.' },
  { id: 'arafat', title: '5. Arafah & Muzdalifah (Hajj)', desc: 'Stand in Arafah on 9th Dhu al-Hijjah, then proceed to Muzdalifah.' },
  { id: 'jamarat', title: '6. Rami (Jamarat) & Tawaf al-Ifadah', desc: 'Throw pebbles at Jamarat, offer sacrifice, and perform Tawaf al-Ifadah.' },
];

export default function HajjScreen() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.talbiyahCard}>
        <Text style={styles.badge}>TALBIYAH</Text>
        <Text style={styles.arabic}>
          لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ
        </Text>
      </View>

      {STEPS.map((s) => {
        const checked = !!done[s.id];
        return (
          <TouchableOpacity
            key={s.id}
            onPress={() => setDone((p) => ({ ...p, [s.id]: !p[s.id] }))}
            style={[styles.card, checked && styles.cardDone]}
          >
            <Text style={styles.title}>{checked ? '✓ ' : ''}{s.title}</Text>
            <Text style={styles.desc}>{s.desc}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 10, paddingBottom: 32 },
  talbiyahCard: { backgroundColor: '#065f46', borderRadius: 20, padding: 16, gap: 6 },
  badge: { fontSize: 10, fontWeight: '800', color: '#a7f3d0' },
  arabic: { fontSize: 18, color: '#ffffff', textAlign: 'right', lineHeight: 30 },
  card: { backgroundColor: '#ffffff', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#e2e8f0', gap: 4 },
  cardDone: { backgroundColor: '#ecfdf5', borderColor: '#10b981' },
  title: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  desc: { fontSize: 12, color: '#64748b', lineHeight: 18 },
});
