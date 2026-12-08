import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const ILM_MODULES = [
  {
    title: 'Al-Quran Al-Kareem',
    subtitle: '114 Surahs • Uthmani Script • Bengali & English',
    badge: 'OFFLINE',
  },
  {
    title: 'Hadith Explorer (Sihah Sittah)',
    subtitle: 'Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai, Ibn Majah',
    badge: 'ISNAD + MATN',
  },
  {
    title: 'Hisnul Muslim',
    subtitle: 'Morning & Evening Azkar, Daily Duas & Repetitions',
    badge: 'AUTHENTIC',
  },
  {
    title: '99 Names of Allah',
    subtitle: 'Asma-ul-Husna with Arabic, Bengali & English meanings',
    badge: 'AUDIO + TEXT',
  },
];

export default function QuranTab() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Ilm — Knowledge Center</Text>
      <Text style={styles.subheading}>Offline SQLite-backed Quran, Hadith & Hisnul Muslim</Text>

      {ILM_MODULES.map((mod) => (
        <View key={mod.title} style={styles.card}>
          <View style={styles.badgePill}>
            <Text style={styles.badgeText}>{mod.badge}</Text>
          </View>
          <Text style={styles.title}>{mod.title}</Text>
          <Text style={styles.desc}>{mod.subtitle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 12 },
  heading: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  subheading: { fontSize: 12, color: '#64748b', marginBottom: 4 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  badgePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  badgeText: { fontSize: 10, fontWeight: '800', color: '#059669' },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  desc: { fontSize: 13, color: '#64748b', lineHeight: 18 },
});
