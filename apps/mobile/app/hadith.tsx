import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import hadithData from '@islamic/data/hadith/hadith.json';

const BOOKS = [
  { id: 'bukhari', label: 'Bukhari' },
  { id: 'muslim', label: 'Muslim' },
  { id: 'abudawud', label: 'Abu Dawud' },
  { id: 'tirmidhi', label: 'Tirmidhi' },
  { id: 'nasai', label: 'Nasai' },
  { id: 'ibnmajah', label: 'Ibn Majah' },
];

export default function HadithScreen() {
  const [book, setBook] = useState('bukhari');
  const [selectedChapter, setSelectedChapter] = useState('all');

  const bookHadiths = useMemo(
    () => (hadithData as any[]).filter((h) => h.bookKey === book),
    [book]
  );

  const chapters = useMemo(
    () => Array.from(new Set(bookHadiths.map((h) => h.chapter))),
    [bookHadiths]
  );

  const visibleHadiths = useMemo(
    () =>
      selectedChapter === 'all'
        ? bookHadiths
        : bookHadiths.filter((h) => h.chapter === selectedChapter),
    [bookHadiths, selectedChapter]
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Book Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {BOOKS.map((b) => (
          <TouchableOpacity
            key={b.id}
            onPress={() => {
              setBook(b.id);
              setSelectedChapter('all');
            }}
            style={[styles.pill, book === b.id && styles.pillActive]}
          >
            <Text style={[styles.pillText, book === b.id && { color: '#ffffff' }]}>{b.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Chapter Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <TouchableOpacity
          onPress={() => setSelectedChapter('all')}
          style={[styles.chPill, selectedChapter === 'all' && styles.chPillActive]}
        >
          <Text style={[styles.chText, selectedChapter === 'all' && { color: '#059669' }]}>
            All Chapters ({bookHadiths.length})
          </Text>
        </TouchableOpacity>
        {chapters.map((ch) => (
          <TouchableOpacity
            key={ch}
            onPress={() => setSelectedChapter(ch)}
            style={[styles.chPill, selectedChapter === ch && styles.chPillActive]}
          >
            <Text style={[styles.chText, selectedChapter === ch && { color: '#059669' }]}>{ch}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Hadith Cards */}
      {visibleHadiths.map((h) => (
        <View key={h.id} style={styles.card}>
          <Text style={styles.chapterLabel}>{h.chapter}</Text>
          <View style={styles.isnaadBox}>
            <Text style={styles.isnaad}>{h.bengali_isnaad}</Text>
            <Text style={styles.isnaadEn}>{h.isnaad}</Text>
          </View>
          <Text style={styles.arabic}>{h.matn_ar}</Text>
          <Text style={styles.bn}>{h.matn_bn}</Text>
          <Text style={styles.en}>{h.matn_en}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  row: { gap: 8, paddingVertical: 2 },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e2e8f0' },
  pillActive: { backgroundColor: '#059669', borderColor: '#059669' },
  pillText: { fontSize: 12, fontWeight: '800', color: '#334155' },
  chPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99, backgroundColor: '#e2e8f0' },
  chPillActive: { backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#059669' },
  chText: { fontSize: 11, fontWeight: '700', color: '#475569' },
  card: { backgroundColor: '#ffffff', borderRadius: 22, padding: 16, borderWidth: 1, borderColor: '#e2e8f0', gap: 10 },
  chapterLabel: { fontSize: 11, fontWeight: '800', color: '#059669', textTransform: 'uppercase' },
  isnaadBox: { backgroundColor: '#f8fafc', padding: 10, borderRadius: 12, gap: 2 },
  isnaad: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  isnaadEn: { fontSize: 11, color: '#64748b' },
  arabic: { fontSize: 20, textAlign: 'right', color: '#065f46', lineHeight: 34 },
  bn: { fontSize: 14, color: '#0f172a', lineHeight: 22, fontWeight: '600' },
  en: { fontSize: 12, color: '#475569', fontStyle: 'italic', lineHeight: 18 },
});
