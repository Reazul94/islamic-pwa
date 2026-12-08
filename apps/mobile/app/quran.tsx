import React, { useMemo, useState } from 'react';
import { FlatList, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import surahsMeta from '@islamic/data/quran/surahs-meta.json';
import { useMobileStore, MOBILE_THEMES } from '../store/useMobileStore';

export default function QuranListScreen() {
  const router = useRouter();
  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return surahsMeta as any[];
    return (surahsMeta as any[]).filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.bengali.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q) ||
        String(s.id) === q
    );
  }, [query]);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#020617' : '#f1f5f9' }]}>
      <View
        style={[
          styles.searchWrap,
          {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            borderColor: isDark ? '#1e293b' : '#e2e8f0',
          },
        ]}
      >
        <Ionicons name="search" size={18} color="#64748b" />
        <TextInput
          style={[styles.searchInput, { color: isDark ? '#f8fafc' : '#0f172a' }]}
          placeholder="Search all 114 Surahs by name or number..."
          placeholderTextColor="#64748b"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item: any) => String(item.id)}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        contentContainerStyle={styles.list}
        renderItem={({ item }: any) => (
          <TouchableOpacity
            onPress={() => router.push(`/surah/${item.id}` as any)}
            style={[
              styles.card,
              {
                backgroundColor: isDark ? '#0f172a' : '#ffffff',
                borderColor: isDark ? '#1e293b' : '#e2e8f0',
              },
            ]}
          >
            <View style={[styles.numBadge, { backgroundColor: isDark ? '#064e3b' : palette.light }]}>
              <Text style={[styles.numText, { color: isDark ? '#a7f3d0' : palette.primary }]}>
                {item.id}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: isDark ? '#f8fafc' : '#0f172a' }]}>
                {item.name} • {item.bengali}
              </Text>
              <Text style={styles.meta}>
                {item.translation} • {item.verses_count} Ayahs • {item.type}
              </Text>
            </View>
            <Text style={[styles.arabic, { color: isDark ? '#a7f3d0' : palette.dark }]}>
              {item.arabic}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
  },
  searchInput: { flex: 1, fontSize: 14 },
  list: { paddingHorizontal: 14, paddingBottom: 28, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  numBadge: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  numText: { fontSize: 13, fontWeight: '800' },
  name: { fontSize: 15, fontWeight: '800' },
  meta: { fontSize: 11, color: '#64748b', marginTop: 2 },
  arabic: { fontSize: 18, fontWeight: '700' },
});
