import React, { useMemo, useState } from 'react';
import { FlatList, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import quranData from '@islamic/data/quran/quran.json';

export default function QuranListScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quranData;
    return quranData.filter(
      (s: any) =>
        s.name.toLowerCase().includes(q) ||
        s.bengali.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q) ||
        String(s.id) === q
    );
  }, [query]);

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color="#64748b" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Surah by name or number..."
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item: any) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }: any) => (
          <TouchableOpacity
            onPress={() => router.push(`/surah/${item.id}` as any)}
            style={styles.card}
          >
            <View style={styles.numBadge}>
              <Text style={styles.numText}>{item.id}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name} • {item.bengali}</Text>
              <Text style={styles.meta}>
                {item.translation} • {item.verses_count} Ayahs • {item.type}
              </Text>
            </View>
            <Text style={styles.arabic}>{item.arabic}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchInput: { flex: 1, fontSize: 14, color: '#0f172a' },
  list: { paddingHorizontal: 14, paddingBottom: 28, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  numBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#ecfdf5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numText: { fontSize: 13, fontWeight: '800', color: '#059669' },
  name: { fontSize: 15, fontWeight: '800', color: '#0f172a' },
  meta: { fontSize: 11, color: '#64748b', marginTop: 2 },
  arabic: { fontSize: 18, fontWeight: '700', color: '#065f46' },
});
