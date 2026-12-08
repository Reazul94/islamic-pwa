import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import categories from '@islamic/data/hisnul-muslim/categories.json';
import duas from '@islamic/data/hisnul-muslim/duas.json';

export default function HisnulMuslimScreen() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [counts, setCounts] = useState<Record<string, number>>({});

  const visible = useMemo(
    () =>
      selectedCat === 'all'
        ? (duas as any[])
        : (duas as any[]).filter((d) => d.categoryId === selectedCat),
    [selectedCat]
  );

  const increment = (id: string, target = 1) => {
    setCounts((prev) => {
      const cur = prev[id] || 0;
      return { ...prev, [id]: cur >= target ? 0 : cur + 1 };
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
        <TouchableOpacity
          onPress={() => setSelectedCat('all')}
          style={[styles.pill, selectedCat === 'all' && styles.pillActive]}
        >
          <Text style={[styles.pillText, selectedCat === 'all' && { color: '#ffffff' }]}>
            All ({(duas as any[]).length})
          </Text>
        </TouchableOpacity>
        {(categories as any[]).map((c) => (
          <TouchableOpacity
            key={c.id}
            onPress={() => setSelectedCat(c.id)}
            style={[styles.pill, selectedCat === c.id && styles.pillActive]}
          >
            <Text style={[styles.pillText, selectedCat === c.id && { color: '#ffffff' }]}>
              {c.titleEn}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {visible.map((d) => {
        const cur = counts[d.id] || 0;
        const target = d.recommendedCount || 1;
        return (
          <View key={d.id} style={styles.card}>
            <Text style={styles.title}>{d.titleBn} • {d.titleEn}</Text>
            <Text style={styles.arabic}>{d.arabic}</Text>
            <Text style={styles.trans}>উচ্চারণ: {d.transliterationBn}</Text>
            <Text style={styles.bn}>{d.meaningBn}</Text>
            <Text style={styles.en}>{d.meaningEn}</Text>

            <View style={styles.footer}>
              <Text style={styles.ref}>{d.reference}</Text>
              <TouchableOpacity
                onPress={() => increment(d.id, target)}
                style={[styles.countBtn, cur >= target && { backgroundColor: '#059669' }]}
              >
                <Text style={styles.countText}>
                  {cur} / {target}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  catRow: { gap: 8, paddingVertical: 2 },
  pill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e2e8f0' },
  pillActive: { backgroundColor: '#059669', borderColor: '#059669' },
  pillText: { fontSize: 11, fontWeight: '800', color: '#334155' },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 8 },
  title: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  arabic: { fontSize: 21, textAlign: 'right', color: '#065f46', lineHeight: 36 },
  trans: { fontSize: 12, color: '#334155', lineHeight: 18 },
  bn: { fontSize: 13, color: '#0f172a', fontWeight: '600', lineHeight: 20 },
  en: { fontSize: 12, color: '#64748b', fontStyle: 'italic', lineHeight: 18 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, gap: 8 },
  ref: { flex: 1, fontSize: 10, fontWeight: '700', color: '#059669' },
  countBtn: { backgroundColor: '#0f172a', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  countText: { fontSize: 11, fontWeight: '800', color: '#ffffff' },
});
