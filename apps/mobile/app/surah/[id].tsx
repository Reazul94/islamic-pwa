import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import quranData from '@islamic/data/quran/quran.json';

export default function SurahReaderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const surahId = Number(id || 1);
  const localSurah = quranData.find((s: any) => s.id === surahId);

  const [verses, setVerses] = useState<any[]>(localSurah?.verses || []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localSurah?.verses && localSurah.verses.length > 0) {
      setVerses(localSurah.verses);
      return;
    }
    setLoading(true);
    Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`).then((r) => r.json()),
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/bn.bengali`).then((r) => r.json()),
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/en.sahih`).then((r) => r.json()),
    ])
      .then(([arRes, bnRes, enRes]) => {
        const arAyahs = arRes?.data?.ayahs || [];
        const bnAyahs = bnRes?.data?.ayahs || [];
        const enAyahs = enRes?.data?.ayahs || [];
        setVerses(
          arAyahs.map((a: any, idx: number) => ({
            number: a.numberInSurah,
            ar: a.text,
            bn: bnAyahs[idx]?.text || '',
            en: enAyahs[idx]?.text || '',
          }))
        );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [surahId]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.arabicTitle}>{localSurah?.arabic || `Surah ${surahId}`}</Text>
        <Text style={styles.title}>
          {localSurah?.name || `Surah ${surahId}`} • {localSurah?.bengali || ''}
        </Text>
        <Text style={styles.sub}>
          {localSurah?.translation || ''} • {localSurah?.verses_count || verses.length} Ayahs
        </Text>
      </View>

      {surahId !== 9 && (
        <View style={styles.bismillahCard}>
          <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        </View>
      )}

      {loading && <ActivityIndicator size="large" color="#059669" style={{ marginVertical: 20 }} />}

      {verses.map((v) => (
        <View key={v.number} style={styles.ayahCard}>
          <View style={styles.ayahBadge}>
            <Text style={styles.ayahNum}>Ayah {v.number}</Text>
          </View>
          <Text style={styles.arabicText}>{v.ar}</Text>
          {!!v.bn && <Text style={styles.bnText}>{v.bn}</Text>}
          {!!v.en && <Text style={styles.enText}>{v.en}</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  hero: { backgroundColor: '#065f46', borderRadius: 22, padding: 18, alignItems: 'center', gap: 4 },
  arabicTitle: { fontSize: 26, fontWeight: '800', color: '#fde68a' },
  title: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 12, color: '#d1fae5' },
  bismillahCard: { backgroundColor: '#ffffff', borderRadius: 16, padding: 12, alignItems: 'center' },
  bismillah: { fontSize: 20, color: '#065f46', fontWeight: '700' },
  ayahCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  ayahBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },
  ayahNum: { fontSize: 11, fontWeight: '800', color: '#059669' },
  arabicText: { fontSize: 22, textAlign: 'right', color: '#0f172a', lineHeight: 38 },
  bnText: { fontSize: 14, color: '#1e293b', lineHeight: 22 },
  enText: { fontSize: 12, color: '#64748b', fontStyle: 'italic', lineHeight: 18 },
});
