import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import {
  MapPin,
  Sun,
  Moon,
  Settings,
  Navigation,
  Palette,
  Sparkles,
  Clock,
  ChevronDown,
  X,
} from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useSettingsStore } from '../store/settingsStore';
import { getPrayerTimesForDate, getBengaliDate, getHijriDate } from '@islamic/core';
import { getTranslation } from '@islamic/localization';

const THEMES_LIST = [
  { id: 'emerald', name: 'Emerald', swatch: '#10b981' },
  { id: 'sapphire', name: 'Sapphire', swatch: '#2563eb' },
  { id: 'rose', name: 'Rose', swatch: '#e11d48' },
  { id: 'amber', name: 'Amber', swatch: '#d97706' },
  { id: 'violet', name: 'Violet', swatch: '#7c3aed' },
  { id: 'cyan', name: 'Cyan', swatch: '#0891b2' },
  { id: 'fuchsia', name: 'Fuchsia', swatch: '#c026d3' },
  { id: 'lime', name: 'Lime', swatch: '#65a30d' },
  { id: 'orange', name: 'Orange', swatch: '#ea580c' },
  { id: 'teal', name: 'Teal', swatch: '#0d9488' },
  { id: 'sky', name: 'Sky', swatch: '#0284c7' },
  { id: 'indigo', name: 'Indigo', swatch: '#4f46e5' },
  { id: 'purple', name: 'Purple', swatch: '#9333ea' },
  { id: 'pink', name: 'Pink', swatch: '#db2777' },
  { id: 'slate', name: 'Slate', swatch: '#475569' },
  { id: 'zinc', name: 'Zinc', swatch: '#52525b' },
  { id: 'yellow', name: 'Yellow', swatch: '#ca8a04' },
  { id: 'red', name: 'Red', swatch: '#dc2626' },
  { id: 'green', name: 'Green', swatch: '#16a34a' },
  { id: 'blue', name: 'Blue', swatch: '#2563eb' },
  { id: 'crimson', name: 'Crimson', swatch: '#9f1239' },
  { id: 'gold', name: 'Gold', swatch: '#b58900' },
  { id: 'olive', name: 'Olive', swatch: '#657800' },
  { id: 'lavender', name: 'Lavender', swatch: '#7b68ee' },
  { id: 'sky-teal', name: 'Sky Teal', swatch: '#0ea5e9' },
  { id: 'dracula-purple', name: 'Dracula', swatch: '#9333ea' },
];

const Header = () => {
  const { theme, mode, setTheme, toggleTheme } = useThemeStore();
  const { madhhab, language, coordinates, locationName, setMadhhab, setLanguage, setCoordinates } =
    useSettingsStore();
  const t = getTranslation(language);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [nextPrayerName, setNextPrayerName] = useState('');

  const advices = [
    "রাসূলুল্লাহ (সা.) বলেছেন: 'নিশ্চয়ই দ্বীন সহজ।' (সহীহ বুখারী)",
    "পবিত্র কুরআনে বলা হয়েছে: 'নিশ্চয়ই আল্লাহর সাহায্য অতি নিকটে।' (সূরা আল-বাকারাহ: ২১৪)",
    "রাসূলুল্লাহ (সা.) বলেছেন: 'তোমাদের মধ্যে সর্বোত্তম সে, যে কুরআন শেখে এবং শেখায়।' (সহীহ বুখারী)",
    "রাসূলুল্লাহ (সা.) বলেছেন: 'দোয়া হলো মুমিনের অন্যতম ঢাল।' (তিরমিযী)",
    "রাসূলুল্লাহ (সা.) বলেছেন: 'পবিত্রতা ঈমানের অর্ধেক।' (সহীহ মুসলিম)",
    "পবিত্র কুরআনে বলা হয়েছে: 'নিশ্চয়ই কষ্টের সাথে স্বস্তি রয়েছে।' (সূরা আল-ইনশিরাহ: ৬)",
  ];

  const getDailyAdvice = () => advices[currentDate.getDate() % advices.length];

  const getGreeting = () => {
    const hour = currentDate.getHours();
    if (language === 'ar') return 'السلام عليكم ورحمة الله';
    if (language === 'bn') {
      if (hour < 12) return 'আসসালামু আলাইকুম • শুভ সকাল';
      if (hour < 17) return 'আসসালামু আলাইকুম • শুভ অপরাহ্ন';
      return 'আসসালামু আলাইকুম • শুভ সন্ধ্যা';
    }
    if (hour < 12) return 'Assalamu Alaikum • Good Morning';
    if (hour < 17) return 'Assalamu Alaikum • Good Afternoon';
    return 'Assalamu Alaikum • Good Evening';
  };

  const locationsDb = [
    { name: 'Dhaka, Bangladesh', lat: 23.8103, lng: 90.4125 },
    { name: 'Chittagong, Bangladesh', lat: 22.3569, lng: 91.7832 },
    { name: 'Sylhet, Bangladesh', lat: 24.8949, lng: 91.8687 },
    { name: 'Rajshahi, Bangladesh', lat: 24.3636, lng: 88.6241 },
    { name: 'Makkah, Saudi Arabia', lat: 21.4225, lng: 39.8262 },
    { name: 'Madinah, Saudi Arabia', lat: 24.4672, lng: 39.6112 },
    { name: 'London, UK', lat: 51.5074, lng: -0.1278 },
    { name: 'New York, USA', lat: 40.7128, lng: -74.006 },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const times = getPrayerTimesForDate(
      currentDate,
      coordinates.latitude,
      coordinates.longitude,
      madhhab
    );
    setPrayerTimes(times);

    const prayerNames = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
    let nextName = '';
    let nextTime = null;

    for (const name of prayerNames) {
      if (times[name] > currentDate) {
        nextName = name;
        nextTime = times[name];
        break;
      }
    }

    if (!nextTime) {
      const tomorrow = new Date(currentDate);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowTimes = getPrayerTimesForDate(
        tomorrow,
        coordinates.latitude,
        coordinates.longitude,
        madhhab
      );
      nextName = 'fajr';
      nextTime = tomorrowTimes.fajr;
    }

    setNextPrayerName(nextName.toUpperCase());
    const diffMs = Math.max(0, nextTime - currentDate);
    const hrs = Math.floor(diffMs / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    const secs = Math.floor((diffMs % 60000) / 1000);
    setTimeRemaining(`${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`);
  }, [currentDate, coordinates, madhhab]);

  const requestGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates(
            latitude,
            longitude,
            `GPS (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`
          );
        },
        () => alert('Could not retrieve GPS coordinates.')
      );
    }
  };

  // Exact Quadratic Bezier point on M 15 65 Q 100 -5 185 65
  const getSunArcPoint = () => {
    if (!prayerTimes) return { visible: false, x: 100, y: 30, t: 0.5 };
    const start = prayerTimes.fajr.getTime();
    const end = prayerTimes.maghrib.getTime();
    const current = currentDate.getTime();
    if (current < start || current > end) return { visible: false, x: 15, y: 65, t: 0 };

    const ratio = Math.min(1, Math.max(0, (current - start) / (end - start)));
    const p0 = { x: 15, y: 65 };
    const p1 = { x: 100, y: -5 };
    const p2 = { x: 185, y: 65 };
    const u = 1 - ratio;
    const x = u * u * p0.x + 2 * u * ratio * p1.x + ratio * ratio * p2.x;
    const y = u * u * p0.y + 2 * u * ratio * p1.y + ratio * ratio * p2.y;
    return { visible: true, x, y, t: ratio };
  };

  const sunArc = getSunArcPoint();

  const prayerList = prayerTimes
    ? [
        { id: 'fajr', label: 'Fajr', time: prayerTimes.fajr },
        { id: 'sunrise', label: 'Sunrise', time: prayerTimes.sunrise },
        { id: 'dhuhr', label: 'Dhuhr', time: prayerTimes.dhuhr },
        { id: 'asr', label: 'Asr', time: prayerTimes.asr },
        { id: 'maghrib', label: 'Maghrib', time: prayerTimes.maghrib },
        { id: 'isha', label: 'Isha', time: prayerTimes.isha },
      ]
    : [];

  return (
    <header className="w-full">
      {/* Smooth CSS Marquee Strip */}
      <div className="bg-slate-950 text-emerald-100 py-1.5 px-4 text-xs font-medium overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-hidden">
          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles size={10} /> Daily Wisdom
          </span>
          <div className="overflow-hidden flex-1">
            <div className="animate-marquee gap-12">
              <span className="px-6">{getDailyAdvice()}</span>
              <span className="px-6">{getDailyAdvice()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Gradient Banner (Guaranteed high-contrast CSS variable gradient) */}
      <div
        className="text-white relative overflow-hidden shadow-xl md:rounded-b-[2.5rem]"
        style={{
          background:
            'linear-gradient(135deg, color-mix(in srgb, var(--primary) 65%, #020617) 0%, var(--primary) 60%, color-mix(in srgb, var(--primary-hover) 85%, #020617) 100%)',
        }}
      >
        <div className="absolute inset-0 islamic-pattern opacity-35 pointer-events-none" />
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-7 relative z-10 space-y-5">
          {/* Top Brand + Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-inner font-arabic text-xl font-bold text-white">
                نور
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                    {t.appName}
                  </h1>
                  <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/20 text-white/90 border border-white/20">
                    {t.offlineReady}
                  </span>
                </div>
                <p className="text-[11px] text-white/85 font-medium">{getGreeting()}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Cycle Pill */}
              <div className="flex items-center bg-black/20 backdrop-blur-md rounded-xl p-0.5 border border-white/20 text-[11px] font-bold">
                {['bn', 'en', 'ar'].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLanguage(l)}
                    className={`px-2.5 py-1 rounded-lg uppercase transition-all ${
                      language === l ? 'bg-white text-slate-900 shadow-sm' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <button
                onClick={toggleTheme}
                className="p-2.5 bg-black/20 hover:bg-black/30 backdrop-blur-md rounded-xl border border-white/20 text-white transition-all active:scale-95"
                title="Toggle Light / Dark Mode"
              >
                {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2.5 backdrop-blur-md rounded-xl border transition-all active:scale-95 ${
                  showSettings
                    ? 'bg-white text-slate-900 border-white'
                    : 'bg-black/20 hover:bg-black/30 border-white/20 text-white'
                }`}
                title="Settings & Appearance"
              >
                {showSettings ? <X size={16} /> : <Settings size={16} />}
              </button>
            </div>
          </div>

          {/* Trilingual Date & Location Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-black/20 backdrop-blur-md rounded-2xl px-4 py-2.5 border border-white/15">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold text-white">
              <span>{format(currentDate, 'EEE, dd MMM yyyy')}</span>
              <span className="opacity-40">•</span>
              <span>{getBengaliDate(currentDate)}</span>
              <span className="opacity-40">•</span>
              <span className="text-amber-300">{getHijriDate(currentDate)}</span>
            </div>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-1.5 text-xs font-semibold bg-white/15 hover:bg-white/25 text-white px-3 py-1 rounded-full border border-white/20 transition-all"
            >
              <MapPin size={13} className="text-amber-300" />
              <span>{locationName}</span>
              <ChevronDown size={12} />
            </button>
          </div>

          {/* Collapsible Settings Drawer with Visual Color Swatches */}
          {showSettings && (
            <div className="p-4 sm:p-5 bg-slate-950/75 backdrop-blur-xl border border-white/20 rounded-3xl animate-fade-in space-y-4 text-xs text-white">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold uppercase tracking-widest text-[11px] text-white">
                  Preferences, 26 Color Themes & Location
                </h3>
                <span className="text-[10px] text-white/70">Saved automatically offline</span>
              </div>

              {/* Visual 26-Palette Swatches */}
              <div>
                <label className="text-[10px] text-white/80 font-bold uppercase flex items-center gap-1 mb-2">
                  <Palette size={12} /> Theme Palette ({theme})
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {THEMES_LIST.map((item) => {
                    const active = theme === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setTheme(item.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${
                          active
                            ? 'bg-white text-slate-900 border-white shadow-md scale-105'
                            : 'bg-white/10 text-white/90 border-white/15 hover:bg-white/20'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                          style={{ backgroundColor: item.swatch }}
                        />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Madhhab Selector */}
                <div>
                  <label className="text-[10px] text-white/80 font-bold uppercase flex items-center gap-1 mb-1.5">
                    <Clock size={12} /> Madhhab (Asr & Method)
                  </label>
                  <div className="grid grid-cols-5 gap-1 bg-white/10 p-1 rounded-xl">
                    {['shafi', 'hanafi', 'maliki', 'hanbali', 'jafari'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMadhhab(m)}
                        className={`py-1.5 rounded-lg capitalize font-bold text-[10px] transition-all ${
                          madhhab === m ? 'bg-white text-slate-900 shadow' : 'text-white/85 hover:bg-white/10'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Selector */}
                <div>
                  <label className="text-[10px] text-white/80 font-bold uppercase flex items-center gap-1 mb-1.5">
                    <MapPin size={12} /> City / GPS Coordinates
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={requestGeolocation}
                      className="shrink-0 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-xl font-bold flex items-center gap-1 transition-all"
                    >
                      <Navigation size={12} /> GPS
                    </button>
                    <select
                      value={locationName}
                      onChange={(e) => {
                        const found = locationsDb.find((l) => l.name === e.target.value);
                        if (found) setCoordinates(found.lat, found.lng, found.name);
                      }}
                      className="w-full bg-white/15 border border-white/25 text-white rounded-xl p-2 font-bold outline-none"
                    >
                      {locationsDb.map((loc) => (
                        <option key={loc.name} value={loc.name} className="text-slate-900">
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hero Prayer Times Card (2-col on Desktop) */}
          <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white/20 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Left: Countdown & Sun Arc */}
            <div className="md:col-span-5 space-y-2">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] text-white/80 uppercase tracking-widest font-bold block">
                    {t.nextPrayer}
                  </span>
                  <span className="text-2xl font-black tracking-tight text-white">{nextPrayerName}</span>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-amber-300 block tabular-nums">
                    {timeRemaining}
                  </span>
                  <span className="text-[10px] text-white/80 block">{t.remaining}</span>
                </div>
              </div>

              <div className="w-full h-16 relative">
                <svg viewBox="0 0 200 75" className="w-full h-full overflow-visible">
                  <path
                    d="M 15 65 Q 100 -5 185 65"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.25)"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  {sunArc.visible && (
                    <g>
                      <circle cx={sunArc.x} cy={sunArc.y} r="8" fill="#fbbf24" opacity="0.28" />
                      <circle cx={sunArc.x} cy={sunArc.y} r="4.5" fill="#fde68a" stroke="#ffffff" strokeWidth="1.5" />
                    </g>
                  )}
                  <text x="15" y="74" fontSize="8" fill="rgba(255,255,255,0.7)" textAnchor="middle">
                    Fajr
                  </text>
                  <text x="100" y="74" fontSize="8" fill="rgba(255,255,255,0.7)" textAnchor="middle">
                    Dhuhr
                  </text>
                  <text x="185" y="74" fontSize="8" fill="rgba(255,255,255,0.7)" textAnchor="middle">
                    Maghrib
                  </text>
                </svg>
              </div>
            </div>

            {/* Right: Full 6-Prayer Daily Schedule Grid */}
            <div className="md:col-span-7 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {prayerList.map((p) => {
                const isNext = p.id.toUpperCase() === nextPrayerName;
                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl p-2.5 text-center border transition-all ${
                      isNext
                        ? 'bg-white text-slate-900 border-white shadow-md scale-[1.03]'
                        : 'bg-white/10 border-white/15 text-white'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase block ${
                        isNext ? 'text-slate-500' : 'text-white/80'
                      }`}
                    >
                      {p.label}
                    </span>
                    <span className="text-xs font-extrabold mt-0.5 block tabular-nums">
                      {format(p.time, 'hh:mm')}
                    </span>
                    <span className={`text-[9px] font-bold ${isNext ? 'text-slate-500' : 'text-white/70'}`}>
                      {format(p.time, 'a')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
