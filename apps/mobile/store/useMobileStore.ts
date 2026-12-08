import { create } from 'zustand';
import * as SQLite from 'expo-sqlite';

export type MobileLang = 'bn' | 'en' | 'ar';
export type MobileMode = 'light' | 'dark';
export type MobileMadhhab = 'hanafi' | 'shafi' | 'maliki' | 'hanbali' | 'jafari';

export const MOBILE_THEMES: Record<
  string,
  { name: string; primary: string; dark: string; light: string }
> = {
  emerald: { name: 'Emerald', primary: '#059669', dark: '#064e3b', light: '#ecfdf5' },
  sapphire: { name: 'Sapphire', primary: '#2563eb', dark: '#1e3a8a', light: '#eff6ff' },
  rose: { name: 'Rose', primary: '#e11d48', dark: '#881337', light: '#fff1f2' },
  amber: { name: 'Amber', primary: '#d97706', dark: '#78350f', light: '#fef3c7' },
  violet: { name: 'Violet', primary: '#7c3aed', dark: '#4c1d95', light: '#f5f3ff' },
  teal: { name: 'Teal', primary: '#0d9488', dark: '#134e4a', light: '#f0fdfa' },
  indigo: { name: 'Indigo', primary: '#4f46e5', dark: '#312e81', light: '#e0e7ff' },
  gold: { name: 'Gold', primary: '#b58900', dark: '#5c4300', light: '#fefce8' },
};

let db: SQLite.SQLiteDatabase | null = null;
function getDb() {
  if (!db) {
    db = SQLite.openDatabaseSync('islamic_super_app.db');
    db.execSync(
      'CREATE TABLE IF NOT EXISTS kv_store (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);'
    );
  }
  return db;
}

function readKV<T>(key: string, fallback: T): T {
  try {
    const row = getDb().getFirstSync<{ value: string }>(
      'SELECT value FROM kv_store WHERE key = ?',
      [key]
    );
    return row ? (JSON.parse(row.value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeKV(key: string, value: unknown) {
  try {
    getDb().runSync(
      'INSERT OR REPLACE INTO kv_store (key, value) VALUES (?, ?)',
      [key, JSON.stringify(value)]
    );
  } catch {
    // Ignore SQLite write errors
  }
}

interface MobileState {
  language: MobileLang;
  mode: MobileMode;
  themeId: string;
  madhhab: MobileMadhhab;
  city: string;
  latitude: number;
  longitude: number;
  tasbihCount: number;
  tasbihTotal: number;
  salahLog: Record<string, boolean>;
  ramadanDays: Record<number, boolean>;
  setLanguage: (lang: MobileLang) => void;
  toggleMode: () => void;
  setThemeId: (id: string) => void;
  setMadhhab: (m: MobileMadhhab) => void;
  setLocation: (city: string, lat: number, lng: number) => void;
  setTasbihCount: (count: number) => void;
  incrementTasbih: () => void;
  toggleSalah: (name: string) => void;
  toggleRamadanDay: (day: number) => void;
}

export const useMobileStore = create<MobileState>((set, get) => ({
  language: readKV<MobileLang>('language', 'bn'),
  mode: readKV<MobileMode>('mode', 'light'),
  themeId: readKV<string>('themeId', 'emerald'),
  madhhab: readKV<MobileMadhhab>('madhhab', 'hanafi'),
  city: readKV<string>('city', 'Dhaka, Bangladesh'),
  latitude: readKV<number>('latitude', 23.8103),
  longitude: readKV<number>('longitude', 90.4125),
  tasbihCount: readKV<number>('tasbihCount', 0),
  tasbihTotal: readKV<number>('tasbihTotal', 0),
  salahLog: readKV<Record<string, boolean>>('salahLog', {}),
  ramadanDays: readKV<Record<number, boolean>>('ramadanDays', {}),

  setLanguage: (language) => {
    writeKV('language', language);
    set({ language });
  },
  toggleMode: () => {
    const next = get().mode === 'light' ? 'dark' : 'light';
    writeKV('mode', next);
    set({ mode: next });
  },
  setThemeId: (themeId) => {
    writeKV('themeId', themeId);
    set({ themeId });
  },
  setMadhhab: (madhhab) => {
    writeKV('madhhab', madhhab);
    set({ madhhab });
  },
  setLocation: (city, latitude, longitude) => {
    writeKV('city', city);
    writeKV('latitude', latitude);
    writeKV('longitude', longitude);
    set({ city, latitude, longitude });
  },
  setTasbihCount: (tasbihCount) => {
    writeKV('tasbihCount', tasbihCount);
    set({ tasbihCount });
  },
  incrementTasbih: () => {
    const nextCount = get().tasbihCount + 1;
    const nextTotal = get().tasbihTotal + 1;
    writeKV('tasbihCount', nextCount);
    writeKV('tasbihTotal', nextTotal);
    set({ tasbihCount: nextCount, tasbihTotal: nextTotal });
  },
  toggleSalah: (name) => {
    const next = { ...get().salahLog, [name]: !get().salahLog[name] };
    writeKV('salahLog', next);
    set({ salahLog: next });
  },
  toggleRamadanDay: (day) => {
    const next = { ...get().ramadanDays, [day]: !get().ramadanDays[day] };
    writeKV('ramadanDays', next);
    set({ ramadanDays: next });
  },
}));
