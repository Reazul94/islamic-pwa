import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#059669',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#e2e8f0',
          height: 62,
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
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarLabel: 'Home' }} />
      <Tabs.Screen name="quran" options={{ title: 'Ilm • Knowledge', tabBarLabel: 'Ilm' }} />
      <Tabs.Screen name="amal" options={{ title: 'Amal • Worship', tabBarLabel: 'Amal' }} />
      <Tabs.Screen name="tools" options={{ title: 'Tools • Services', tabBarLabel: 'Tools' }} />
    </Tabs>
  );
}
