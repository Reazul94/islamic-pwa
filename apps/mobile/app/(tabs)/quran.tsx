import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const ILM_MODULES = [
  {
    title: 'Al-Quran Al-Kareem',
    subtitle: '114 Surahs • Uthmani Script • Bengali & English',
    badge: 'EXPLORE QURAN',
    route: '/quran',
    icon: 'book-outline',
  },
  {
    title: 'Hadith Explorer (Sihah Sittah)',
    subtitle: 'Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai, Ibn Majah',
    badge: 'ALL CHAPTERS',
    route: '/hadith',
    icon: 'library-outline',
  },
  {
    title: 'Hisnul Muslim',
    subtitle: '15 Categories • Morning & Evening Azkar • Repetitions',
    badge: 'DUA & AZKAR',
    route: '/hisnul-muslim',
    icon: 'shield-checkmark-outline',
  },
  {
    title: 'Names of Allah (Asma-ul-Husna)',
    subtitle: 'Arabic, Bengali pronunciation & meanings',
    badge: 'ASMA-UL-HUSNA',
    route: '/names',
    icon: 'heart-outline',
  },
  {
    title: 'Masayel (Islamic Q&A)',
    subtitle: 'Offline database of Islamic rulings & guidance',
    badge: 'OFFLINE Q&A',
    route: '/masayel',
    icon: 'document-text-outline',
  },
];

export default function QuranTab() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Ilm — Knowledge Center</Text>
      <Text style={styles.subheading}>Tap any module below to open</Text>

      {ILM_MODULES.map((mod) => (
        <TouchableOpacity
          key={mod.title}
          onPress={() => router.push(mod.route as any)}
          activeOpacity={0.8}
          style={styles.card}
        >
          <View style={styles.rowBetween}>
            <View style={styles.badgePill}>
              <Text style={styles.badgeText}>{mod.badge}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#059669" />
          </View>
          <View style={styles.titleRow}>
            <Ionicons name={mod.icon as any} size={20} color="#065f46" />
            <Text style={styles.title}>{mod.title}</Text>
          </View>
          <Text style={styles.desc}>{mod.subtitle}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  heading: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  subheading: { fontSize: 12, color: '#64748b', marginBottom: 4 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badgePill: {
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  badgeText: { fontSize: 10, fontWeight: '800', color: '#059669' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a', flex: 1 },
  desc: { fontSize: 13, color: '#64748b', lineHeight: 18 },
});
