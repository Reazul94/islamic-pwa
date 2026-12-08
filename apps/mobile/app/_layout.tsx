import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#065f46' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="quran" options={{ title: 'Quran Explorer' }} />
        <Stack.Screen name="surah/[id]" options={{ title: 'Surah Reader' }} />
        <Stack.Screen name="hadith" options={{ title: 'Hadith Explorer' }} />
        <Stack.Screen name="hisnul-muslim" options={{ title: 'Hisnul Muslim' }} />
        <Stack.Screen name="names" options={{ title: '99 Names of Allah' }} />
        <Stack.Screen name="zakat" options={{ title: 'Zakat Calculator' }} />
        <Stack.Screen name="ramadan" options={{ title: 'Ramadan Manager' }} />
        <Stack.Screen name="hajj" options={{ title: 'Hajj & Umrah Guide' }} />
        <Stack.Screen name="calendar" options={{ title: 'Islamic Calendar' }} />
        <Stack.Screen name="masayel" options={{ title: 'Masayel (Islamic Q&A)' }} />
      </Stack>
    </>
  );
}
