import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import rulings from '@islamic/data/masayel/rulings.json';

export default function MasayelScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {(rulings as any[]).map((r) => (
        <View key={r.id} style={styles.card}>
          <Text style={styles.q}>{r.bn_question}</Text>
          <Text style={styles.qEn}>{r.question}</Text>
          <Text style={styles.a}>{r.bn_answer}</Text>
          <Text style={styles.aEn}>{r.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  card: { backgroundColor: '#ffffff', borderRadius: 20, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 6 },
  q: { fontSize: 15, fontWeight: '800', color: '#065f46' },
  qEn: { fontSize: 13, fontWeight: '700', color: '#0f172a' },
  a: { fontSize: 13, color: '#1e293b', lineHeight: 20, marginTop: 4 },
  aEn: { fontSize: 12, color: '#64748b', lineHeight: 18 },
});
