import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Audio } from 'expo-av';
import * as SQLite from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons';
import surahsMeta from '@islamic/data/quran/surahs-meta.json';
import { useMobileStore, MOBILE_THEMES } from '../../store/useMobileStore';

const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Alafasy', server: 'https://server8.mp3quran.net/afs' },
  { id: 'ar.abdulbasit', name: 'Abdul Basit', server: 'https://server7.mp3quran.net/basit' },
  { id: 'ar.husary', name: 'Al-Husary', server: 'https://server13.mp3quran.net/husr' },
];

let qDb: SQLite.SQLiteDatabase | null = null;
function getQuranDb() {
  if (!qDb) {
    qDb = SQLite.openDatabaseSync('islamic_super_app.db');
    qDb.execSync(
      'CREATE TABLE IF NOT EXISTS surah_cache (id INTEGER PRIMARY KEY NOT NULL, verses TEXT NOT NULL);'
    );
  }
  return qDb;
}

export default function SurahReaderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const surahId = Number(id || 1);
  const localSurah = (surahsMeta as any[]).find((s) => s.id === surahId);

  const { themeId, mode } = useMobileStore();
  const palette = MOBILE_THEMES[themeId] || MOBILE_THEMES.emerald;
  const isDark = mode === 'dark';

  const [verses, setVerses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [reciterIdx, setReciterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg('');

    // 1. Check SQLite cache first
    try {
      const cached = getQuranDb().getFirstSync<{ verses: string }>(
        'SELECT verses FROM surah_cache WHERE id = ?',
        [surahId]
      );
      if (cached) {
        if (active) {
          setVerses(JSON.parse(cached.verses));
          setLoading(false);
        }
        return () => {
          active = false;
        };
      }
    } catch {
      // Continue to network fetch
    }

    // 2. Fetch single Surah and cache in SQLite for offline reading
    Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`).then((r) => r.json()),
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/bn.bengali`).then((r) => r.json()),
      fetch(`https://api.alquran.cloud/v1/surah/${surahId}/en.sahih`).then((r) => r.json()),
    ])
      .then(([arRes, bnRes, enRes]) => {
        const arAyahs = arRes?.data?.ayahs || [];
        const bnAyahs = bnRes?.data?.ayahs || [];
        const enAyahs = enRes?.data?.ayahs || [];
        const mapped = arAyahs.map((a: any, idx: number) => ({
          number: a.numberInSurah,
          ar: a.text,
          bn: bnAyahs[idx]?.text || '',
          en: enAyahs[idx]?.text || '',
        }));
        if (mapped.length > 0) {
          try {
            getQuranDb().runSync(
              'INSERT OR REPLACE INTO surah_cache (id, verses) VALUES (?, ?)',
              [surahId, JSON.stringify(mapped)]
            );
          } catch {
            // Ignore cache write error
          }
        }
        if (active) setVerses(mapped);
      })
      .catch(() => {
        if (active) setErrorMsg('Connect to internet once to cache this Surah for offline reading.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [surahId]);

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

  const HeaderBlock = () => (
    <View style={{ gap: 12, marginBottom: 12 }}>
      <View style={[styles.hero, { backgroundColor: palette.dark }]}>
        <Text style={styles.arabicTitle}>{localSurah?.arabic || `Surah ${surahId}`}</Text>
        <Text style={styles.title}>
          {localSurah?.name} • {localSurah?.bengali}
        </Text>
        <Text style={styles.sub}>
          {localSurah?.translation} • {localSurah?.verses_count || verses.length} Ayahs •{' '}
          {localSurah?.type}
        </Text>

        <View style={styles.reciterRow}>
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
        </View>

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

      {loading && <ActivityIndicator size="large" color={palette.primary} style={{ marginVertical: 20 }} />}
      {!!errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
    </View>
  );

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: isDark ? '#020617' : '#f1f5f9' }}
      contentContainerStyle={styles.content}
      data={verses}
      keyExtractor={(item) => String(item.number)}
      ListHeaderComponent={HeaderBlock}
      initialNumToRender={15}
      maxToRenderPerBatch={15}
      renderItem={({ item: v }) => (
        <View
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
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 14, gap: 12, paddingBottom: 32 },
  hero: { borderRadius: 24, padding: 18, alignItems: 'center', gap: 8 },
  arabicTitle: { fontSize: 26, fontWeight: '800', color: '#fde68a' },
  title: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 12, color: '#d1fae5' },
  reciterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginTop: 4 },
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
  errorText: { fontSize: 13, color: '#ef4444', textAlign: 'center', padding: 12 },
  ayahCard: { borderRadius: 20, padding: 16, borderWidth: 1, gap: 8, marginBottom: 10 },
  ayahBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99 },
  ayahNum: { fontSize: 11, fontWeight: '800' },
  arabicText: { fontSize: 22, textAlign: 'right', lineHeight: 38 },
  bnText: { fontSize: 14, lineHeight: 22 },
  enText: { fontSize: 12, fontStyle: 'italic', lineHeight: 18 },
});
