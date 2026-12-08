import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import quranData from '@islamic/data/quran/quran.json';
import { useMobileStore, MOBILE_THEMES } from '../../store/useMobileStore';

const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Alafasy', server: 'https://server8.mp3quran.net/afs' },
  { id: 'ar.abdulbasit', name: 'Abdul Basit', server: 'https://server7.mp3quran.net/basit' },
  { id: 'ar.husary', name: 'Al-Husary', server: 'https://server13.mp3quran.net/husr' },
];

export default function SurahReaderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const surahId = Number(id || 1);
  const localSurah = (quranData as any[]).find((s) => s.id === surahId);

  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [reciterIdx, setReciterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync().catch(() => {});
    };
  }, [surahId]);

  const toggleAudio = async () => {
    try {
      if (isPlaying && soundRef.current) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
        return;
      }
      if (soundRef.current) {
        await soundRef.current.playAsync();
        setIsPlaying(true);
        return;
      }
      setAudioLoading(true);
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const padded = String(surahId).padStart(3, '0');
      const uri = `${RECITERS[reciterIdx].server}/${padded}.mp3`;
      const { sound } = await Audio.Sound.createAsync({ uri }, { shouldPlay: true });
      soundRef.current = sound;
      setIsPlaying(true);
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch {
      setIsPlaying(false);
    } finally {
      setAudioLoading(false);
    }
  };

  const switchReciter = async (idx: number) => {
    if (soundRef.current) {
      await soundRef.current.unloadAsync().catch(() => {});
      soundRef.current = null;
    }
    setIsPlaying(false);
    setReciterIdx(idx);
  };

  const verses: any[] = localSurah?.verses || [];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#020617' : '#f1f5f9' }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.hero, { backgroundColor: palette.dark }]}>
        <Text style={styles.arabicTitle}>{localSurah?.arabic || `Surah ${surahId}`}</Text>
        <Text style={styles.title}>
          {localSurah?.name} • {localSurah?.bengali}
        </Text>
        <Text style={styles.sub}>
          {localSurah?.translation} • {localSurah?.verses_count || verses.length} Ayahs • {localSurah?.type}
        </Text>

        {/* Reciter Pills + Audio Button */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reciterRow}>
          {RECITERS.map((r, idx) => (
            <TouchableOpacity
              key={r.id}
              onPress={() => switchReciter(idx)}
              style={[styles.reciterPill, reciterIdx === idx && { backgroundColor: '#ffffff' }]}
            >
              <Text style={[styles.reciterText, reciterIdx === idx && { color: palette.dark }]}>
                {r.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity onPress={toggleAudio} style={styles.playBtn}>
          {audioLoading ? (
            <ActivityIndicator size="small" color={palette.dark} />
          ) : (
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={18} color={palette.dark} />
          )}
          <Text style={[styles.playText, { color: palette.dark }]}>
            {isPlaying ? 'Pause Recitation' : 'Play Surah Audio'}
          </Text>
        </TouchableOpacity>
      </View>

      {surahId !== 9 && surahId !== 1 && (
        <View style={[styles.bismillahCard, { backgroundColor: isDark ? '#0f172a' : '#ffffff' }]}>
          <Text style={[styles.bismillah, { color: isDark ? '#a7f3d0' : palette.dark }]}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
        </View>
      )}

      {verses.map((v) => (
        <View
          key={v.number}
          style={[
            styles.ayahCard,
            {
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              borderColor: isDark ? '#1e293b' : '#e2e8f0',
            },
          ]}
        >
          <View style={[styles.ayahBadge, { backgroundColor: isDark ? '#064e3b' : palette.light }]}>
            <Text style={[styles.ayahNum, { color: isDark ? '#a7f3d0' : palette.primary }]}>
              Ayah {v.number}
            </Text>
          </View>
          <Text style={[styles.arabicText, { color: isDark ? '#f8fafc' : '#0f172a' }]}>{v.ar}</Text>
          {!!v.bn && <Text style={[styles.bnText, { color: isDark ? '#e2e8f0' : '#1e293b' }]}>{v.bn}</Text>}
          {!!v.en && <Text style={[styles.enText, { color: isDark ? '#94a3b8' : '#64748b' }]}>{v.en}</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  hero: { borderRadius: 24, padding: 18, alignItems: 'center', gap: 8 },
  arabicTitle: { fontSize: 26, fontWeight: '800', color: '#fde68a' },
  title: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 12, color: '#d1fae5' },
  reciterRow: { gap: 8, marginTop: 4 },
  reciterPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.16)' },
  reciterText: { fontSize: 11, fontWeight: '800', color: '#ffffff' },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    marginTop: 4,
  },
  playText: { fontSize: 13, fontWeight: '800' },
  bismillahCard: { borderRadius: 16, padding: 12, alignItems: 'center' },
  bismillah: { fontSize: 20, fontWeight: '700' },
  ayahCard: { borderRadius: 20, padding: 16, borderWidth: 1, gap: 8 },
  ayahBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99 },
  ayahNum: { fontSize: 11, fontWeight: '800' },
  arabicText: { fontSize: 22, textAlign: 'right', lineHeight: 38 },
  bnText: { fontSize: 14, lineHeight: 22 },
  enText: { fontSize: 12, fontStyle: 'italic', lineHeight: 18 },
});
