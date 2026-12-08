import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import namesData from '@islamic/data/names/allah-99.json';

export default function NamesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {(namesData as any[]).map((n) => (
        <View key={n.id} style={styles.card}>
          <View style={styles.num}>
            <Text style={styles.numText}>{n.id}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.bn}>{n.bn_trans} — {n.bn}</Text>
            <Text style={styles.en}>{n.en}</Text>
          </View>
          <Text style={styles.ar}>{n.ar}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 10, paddingBottom: 32 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#ffffff', padding: 14, borderRadius: 18, borderWidth: 1, borderColor: '#e2e8f0' },
  num: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#ecfdf5', alignItems: 'center', justifyContent: 'center' },
  numText: { fontSize: 12, fontWeight: '800', color: '#059669' },
  bn: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  en: { fontSize: 12, color: '#64748b', marginTop: 2 },
  ar: { fontSize: 22, fontWeight: '700', color: '#065f46' },
});
