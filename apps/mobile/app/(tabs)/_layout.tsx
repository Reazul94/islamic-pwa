import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import MenuDrawer from '../../components/MenuDrawer';
import { useMobileStore, MOBILE_THEMES } from '../../store/useMobileStore';

export default function TabsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const MenuButton = () => (
    <TouchableOpacity
      onPress={() => setMenuOpen(true)}
      style={{ marginLeft: 14, padding: 6 }}
      accessibilityLabel="Open navigation menu"
    >
      <Ionicons name="menu" size={24} color="#ffffff" />
    </TouchableOpacity>
  );

  return (
    <>
      <MenuDrawer visible={menuOpen} onClose={() => setMenuOpen(false)} />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: isDark ? '#94a3b8' : '#64748b',
          tabBarStyle: {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            borderTopColor: isDark ? '#1e293b' : '#e2e8f0',
            height: 64,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
          headerStyle: { backgroundColor: palette.dark },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '800' },
          headerLeft: () => <MenuButton />,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Noor Al-Hayah',
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="quran"
          options={{
            title: 'Ilm • Knowledge',
            tabBarLabel: 'Ilm',
            tabBarIcon: ({ color, size }) => <Ionicons name="book" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="amal"
          options={{
            title: 'Amal • Worship',
            tabBarLabel: 'Amal',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="checkmark-circle" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="tools"
          options={{
            title: 'Tools • Qibla',
            tabBarLabel: 'Tools',
            tabBarIcon: ({ color, size }) => <Ionicons name="compass" size={size} color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}
