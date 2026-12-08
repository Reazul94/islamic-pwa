import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import MenuDrawer from '../../components/MenuDrawer';

export default function TabsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const MenuButton = () => (
    <TouchableOpacity
      onPress={() => setMenuOpen(true)}
      style={{ marginLeft: 14, padding: 4 }}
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
          tabBarActiveTintColor: '#059669',
          tabBarInactiveTintColor: '#64748b',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopColor: '#e2e8f0',
            height: 64,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
          headerStyle: { backgroundColor: '#065f46' },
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
            title: 'Tools • Services',
            tabBarLabel: 'Tools',
            tabBarIcon: ({ color, size }) => <Ionicons name="compass" size={size} color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}
