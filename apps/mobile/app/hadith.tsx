import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import * as SQLite from 'expo-sqlite';
import hadithIndex from '@islamic/data/hadith/hadith-index.json';
import { useMobileStore, MOBILE_THEMES } from '../store/useMobileStore';

const BOOKS = [
  { id: 'bukhari', label: 'Bukhari' },
  { id: 'muslim', label: 'Muslim' },
  { id: 'abudawud', label: 'Abu Dawud' },
  { id: 'tirmidhi', label: 'Tirmidhi' },
  { id: 'nasai', label: 'Nasai' },
  { id: 'ibnmajah', label: 'Ibn Majah' },
];

let hDb: SQLite.SQLiteDatabase | null = null;
function getHadithDb() {
  if (!hDb) {
    hDb = SQLite.openDatabaseSync('islamic_super_app.db');
    hDb.execSync(
      'CREATE TABLE IF NOT EXISTS hadith_chapter_cache (cache_key TEXT PRIMARY KEY NOT NULL, payload TEXT NOT NULL);'
    );
  }
  return hDb;
}

export default function HadithScreen() {
  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [book, setBook] = useState('bukhari');
  const [selectedChapterId, setSelectedChapterId] = useState('1');
  const [hadiths, setHadiths] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const bookMeta = (hadithIndex as any)[book];
  const chapters: any[] = bookMeta?.chapters || [];

  useEffect(() => {
    if (chapters.length > 0 && !chapters.some((c) => c.id === selectedChapterId)) {
      setSelectedChapterId(chapters[0].id);
    }
  }, [book]);

  useEffect(() => {
    let active = true;
    const cacheKey = `${book}:${selectedChapterId}`;
    setLoading(true);

    try {
      const cached = getHadithDb().getFirstSync<{ payload: string }>(
        'SELECT payload FROM hadith_chapter_cache WHERE cache_key = ?',
        [cacheKey]
      );
      if (cached) {
        if (active) {
          setHadiths(JSON.parse(cached.payload));
          setLoading(false);
        }
        return () => {
          active = false;
        };
      }
    } catch {
      // Ignore cache miss
    }

    const base = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';
    Promise.all([
      fetch(`${base}/ara-${book}/sections/${selectedChapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
      fetch(`${base}/ben-${book}/sections/${selectedChapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
      fetch(`${base}/eng-${book}/sections/${selectedChapterId}.min.json`).then((r) => r.json()).catch(() => ({ hadiths: [] })),
    ])
      .then(([arJson, bnJson, enJson]) => {
        const arList = arJson?.hadiths || [];
        const bnMap = new Map((bnJson?.hadiths || []).map((h: any) => [h.hadithnumber, h.text]));
        const enMap = new Map((enJson?.hadiths || []).map((h: any) => [h.hadithnumber, h.text]));
        const merged = (arList.length > 0 ? arList : enJson?.hadiths || []).map((h: any) => ({
          id: `${book}-${h.hadithnumber}`,
          number: h.hadithnumber,
          ar: h.text || '',
          bn: bnMap.get(h.hadithnumber) || '',
          en: enMap.get(h.hadithnumber) || '',
        }));
        if (merged.length > 0) {
          try {
            getHadithDb().runSync(
              'INSERT OR REPLACE INTO hadith_chapter_cache (cache_key, payload) VALUES (?, ?)',
              [cacheKey, JSON.stringify(merged)]
            );
          } catch {
            // Ignore cache write
          }
        }
        if (active) setHadiths(merged);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [book, selectedChapterId]);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#020617' : '#f1f5f9' }]}>
      {/* Book Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.row}>
        {BOOKS.map((b) => (
          <TouchableOpacity
            key={b.id}
            onPress={() => setBook(b.id)}
            style={[
              styles.pill,
              { backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#1e293b' : '#e2e8f0' },
              book === b.id && { backgroundColor: palette.primary, borderColor: palette.primary },
            ]}
          >
            <Text style={[styles.pillText, { color: isDark ? '#e2e8f0' : '#334155' }, book === b.id && { color: '#ffffff' }]}>
              {b.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* All Chapters Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.row}>
        {chapters.map((ch) => {
          const active = ch.id === selectedChapterId;
          return (
            <TouchableOpacity
              key={ch.id}
              onPress={() => setSelectedChapterId(ch.id)}
              style={[
                styles.chPill,
                { backgroundColor: isDark ? '#1e293b' : '#e2e8f0' },
                active && { backgroundColor: palette.light, borderWidth: 1, borderColor: palette.primary },
              ]}
            >
              <Text style={[styles.chText, { color: isDark ? '#cbd5e1' : '#475569' }, active && { color: palette.primary }]}>
                {ch.id}. {ch.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {loading ? (
        <ActivityIndicator size="large" color={palette.primary} style={{ marginTop: 32 }} />
      ) : (
        <FlatList
          data={hadiths}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          initialNumToRender={10}
          renderItem={({ item: h }) => (
            <View
              style={[
                styles.card,
                { backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#1e293b' : '#e2e8f0' },
              ]}
            >
              <Text style={[styles.chapterLabel, { color: palette.primary }]}>
                {bookMeta?.name} • Hadith #{h.number}
              </Text>
              {!!h.ar && <Text style={[styles.arabic, { color: isDark ? '#a7f3d0' : palette.dark }]}>{h.ar}</Text>}
              {!!h.bn && <Text style={[styles.bn, { color: isDark ? '#f8fafc' : '#0f172a' }]}>{h.bn}</Text>}
              {!!h.en && <Text style={[styles.en, { color: isDark ? '#94a3b8' : '#475569' }]}>{h.en}</Text>}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bar: { maxHeight: 50, flexGrow: 0 },
  row: { gap: 8, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center' },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, borderWidth: 1 },
  pillText: { fontSize: 12, fontWeight: '800' },
  chPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99 },
  chText: { fontSize: 11, fontWeight: '700' },
  list: { padding: 14, gap: 12, paddingBottom: 32 },
  card: { borderRadius: 22, padding: 16, borderWidth: 1, gap: 10 },
  chapterLabel: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase' },
  arabic: { fontSize: 20, textAlign: 'right', lineHeight: 34 },
  bn: { fontSize: 14, lineHeight: 22, fontWeight: '600' },
  en: { fontSize: 12, fontStyle: 'italic', lineHeight: 18 },
});
