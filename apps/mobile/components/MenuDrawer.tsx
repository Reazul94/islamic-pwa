import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface MenuDrawerProps {
  visible: boolean;
  onClose: () => void;
}

const MENU_GROUPS = [
  {
    title: 'Overview',
    items: [
      { label: 'Home Dashboard', route: '/(tabs)', icon: 'home-outline' },
      { label: 'Islamic Calendar', route: '/calendar', icon: 'calendar-outline' },
    ],
  },
  {
    title: 'Ilm • Knowledge',
    items: [
      { label: 'Quran Explorer (114 Surahs)', route: '/quran', icon: 'book-outline' },
      { label: 'Hadith Explorer (Sihah Sittah)', route: '/hadith', icon: 'library-outline' },
      { label: 'Hisnul Muslim', route: '/hisnul-muslim', icon: 'shield-checkmark-outline' },
      { label: '99 Names of Allah', route: '/names', icon: 'heart-outline' },
    ],
  },
  {
    title: 'Amal • Worship',
    items: [
      { label: 'Salah Tracker & Tasbih', route: '/(tabs)/amal', icon: 'checkmark-circle-outline' },
      { label: 'Ramadan Manager', route: '/ramadan', icon: 'moon-outline' },
      { label: 'Hajj & Umrah Guide', route: '/hajj', icon: 'compass-outline' },
    ],
  },
  {
    title: 'Tools & Services',
    items: [
      { label: 'Visual Qibla Compass', route: '/(tabs)/tools', icon: 'navigate-outline' },
      { label: 'Zakat Calculator', route: '/zakat', icon: 'calculator-outline' },
      { label: 'Masayel (Islamic Q&A)', route: '/masayel', icon: 'document-text-outline' },
    ],
  },
];

export default function MenuDrawer({ visible, onClose }: MenuDrawerProps) {
  const router = useRouter();

  const handleNav = (route: string) => {
    onClose();
    router.push(route as any);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.drawer}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>Noor Al-Hayah</Text>
              <Text style={styles.sub}>100% Offline Islamic Super App</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.list}>
            {MENU_GROUPS.map((group) => (
              <View key={group.title} style={styles.group}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                {group.items.map((item) => (
                  <TouchableOpacity
                    key={item.label}
                    onPress={() => handleNav(item.route)}
                    style={styles.item}
                  >
                    <Ionicons name={item.icon as any} size={19} color="#059669" />
                    <Text style={styles.itemText}>{item.label}</Text>
                    <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.45)' },
  drawer: { width: '80%', maxWidth: 320, backgroundColor: '#ffffff', height: '100%' },
  header: {
    backgroundColor: '#065f46',
    paddingTop: 48,
    paddingBottom: 18,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 11, color: '#a7f3d0', marginTop: 2 },
  closeBtn: { padding: 6, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.15)' },
  list: { padding: 14, gap: 16, paddingBottom: 40 },
  group: { gap: 4 },
  groupTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
    paddingHorizontal: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
  },
  itemText: { flex: 1, fontSize: 13, fontWeight: '700', color: '#0f172a' },
});
