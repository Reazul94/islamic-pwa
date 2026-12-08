import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import categories from '@islamic/data/hisnul-muslim/categories.json';
import duas from '@islamic/data/hisnul-muslim/duas.json';
import adhkarFull from '@islamic/data/hisnul-muslim/adhkar-full.json';
import { useMobileStore, MOBILE_THEMES } from '../store/useMobileStore';

export default function HisnulMuslimScreen() {
  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [tab, setTab] = useState<'curated' | 'all132'>('curated');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedFullCatId, setSelectedFullCatId] = useState<number>(1);
  const [counts, setCounts] = useState<Record<string, number>>({});

  const visibleCurated = useMemo(
    () =>
      selectedCat === 'all'
        ? (duas as any[])
        : (duas as any[]).filter((d) => d.categoryId === selectedCat),
    [selectedCat]
  );

  const selectedFullCat = useMemo(
    () => (adhkarFull as any[]).find((c) => c.id === selectedFullCatId) || (adhkarFull as any[])[0],
    [selectedFullCatId]
  );

  const increment = (id: string, target = 1) => {
    setCounts((prev) => {
      const cur = prev[id] || 0;
      return { ...prev, [id]: cur >= target ? 0 : cur + 1 };
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#020617' : '#f1f5f9' }]}>
      {/* Switch between Curated (BN+EN+AR) and Complete 132 Chapters */}
      <View style={styles.modeRow}>
        <TouchableOpacity
          onPress={() => setTab('curated')}
          style={[styles.modeBtn, tab === 'curated' && { backgroundColor: palette.primary }]}
        >
          <Text style={[styles.modeText, tab === 'curated' && { color: '#ffffff' }]}>
            Daily Duas (BN / EN / AR)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setTab('all132')}
          style={[styles.modeBtn, tab === 'all132' && { backgroundColor: palette.primary }]}
        >
          <Text style={[styles.modeText, tab === 'all132' && { color: '#ffffff' }]}>
            All 132 Chapters (267)
          </Text>
        </TouchableOpacity>
      </View>

      {tab === 'curated' ? (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.catRow}>
            <TouchableOpacity
              onPress={() => setSelectedCat('all')}
              style={[styles.pill, selectedCat === 'all' && { backgroundColor: palette.primary, borderColor: palette.primary }]}
            >
              <Text style={[styles.pillText, selectedCat === 'all' && { color: '#ffffff' }]}>
                All ({(duas as any[]).length})
              </Text>
            </TouchableOpacity>
            {(categories as any[]).map((c) => (
              <TouchableOpacity
                key={c.id}
                onPress={() => setSelectedCat(c.id)}
                style={[styles.pill, selectedCat === c.id && { backgroundColor: palette.primary, borderColor: palette.primary }]}
              >
                <Text style={[styles.pillText, selectedCat === c.id && { color: '#ffffff' }]}>
                  {c.titleEn}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <FlatList
            data={visibleCurated}
            keyExtractor={(d) => d.id}
            contentContainerStyle={styles.list}
            renderItem={({ item: d }) => {
              const cur = counts[d.id] || 0;
              const target = d.recommendedCount || 1;
              return (
                <View style={[styles.card, { backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#1e293b' : '#e2e8f0' }]}>
                  <Text style={[styles.title, { color: isDark ? '#f8fafc' : '#0f172a' }]}>
                    {d.titleBn} • {d.titleEn}
                  </Text>
                  <Text style={[styles.arabic, { color: isDark ? '#a7f3d0' : palette.dark }]}>{d.arabic}</Text>
                  <Text style={[styles.trans, { color: isDark ? '#cbd5e1' : '#334155' }]}>উচ্চারণ: {d.transliterationBn}</Text>
                  <Text style={[styles.bn, { color: isDark ? '#f8fafc' : '#0f172a' }]}>{d.meaningBn}</Text>
                  <Text style={styles.en}>{d.meaningEn}</Text>

                  <View style={styles.footer}>
                    <Text style={[styles.ref, { color: palette.primary }]}>{d.reference}</Text>
                    <TouchableOpacity
                      onPress={() => increment(d.id, target)}
                      style={[styles.countBtn, cur >= target && { backgroundColor: palette.primary }]}
                    >
                      <Text style={styles.countText}>
                        {cur} / {target}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </>
      ) : (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.catRow}>
            {(adhkarFull as any[]).map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedFullCatId(cat.id)}
                style={[styles.pill, selectedFullCatId === cat.id && { backgroundColor: palette.primary, borderColor: palette.primary }]}
              >
                <Text style={[styles.pillText, selectedFullCatId === cat.id && { color: '#ffffff' }]}>
                  {cat.id}. {cat.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <FlatList
            data={selectedFullCat?.array || []}
            keyExtractor={(item: any) => `${selectedFullCat?.id}-${item.id}`}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => {
              const key = `full-${selectedFullCat?.id}-${item.id}`;
              const cur = counts[key] || 0;
              const target = Number(item.count) || 1;
              return (
                <View style={[styles.card, { backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#1e293b' : '#e2e8f0' }]}>
                  <Text style={[styles.arabic, { color: isDark ? '#a7f3d0' : palette.dark }]}>{item.text}</Text>
                  <View style={styles.footer}>
                    <Text style={[styles.ref, { color: palette.primary }]}>{selectedFullCat?.category}</Text>
                    <TouchableOpacity
                      onPress={() => increment(key, target)}
                      style={[styles.countBtn, cur >= target && { backgroundColor: palette.primary }]}
                    >
                      <Text style={styles.countText}>
                        {cur} / {target}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  modeRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingTop: 12 },
  modeBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, backgroundColor: '#cbd5e1', alignItems: 'center' },
  modeText: { fontSize: 12, fontWeight: '800', color: '#0f172a' },
  bar: { maxHeight: 52, flexGrow: 0 },
  catRow: { gap: 8, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center' },
  pill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e2e8f0' },
  pillText: { fontSize: 11, fontWeight: '800', color: '#334155' },
  list: { padding: 14, gap: 12, paddingBottom: 32 },
  card: { borderRadius: 22, padding: 16, borderWidth: 1, gap: 8 },
  title: { fontSize: 14, fontWeight: '800' },
  arabic: { fontSize: 21, textAlign: 'right', lineHeight: 36 },
  trans: { fontSize: 12, lineHeight: 18 },
  bn: { fontSize: 13, fontWeight: '600', lineHeight: 20 },
  en: { fontSize: 12, color: '#64748b', fontStyle: 'italic', lineHeight: 18 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, gap: 8 },
  ref: { flex: 1, fontSize: 10, fontWeight: '700' },
  countBtn: { backgroundColor: '#0f172a', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  countText: { fontSize: 11, fontWeight: '800', color: '#ffffff' },
});
