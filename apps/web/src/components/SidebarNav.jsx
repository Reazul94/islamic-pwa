import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Book,
  Shield,
  CheckCircle2,
  HandMetal,
  Compass,
  Calendar,
  Calculator,
  Heart,
  Moon,
  FileText,
  Sparkles,
} from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';
import { getTranslation } from '@islamic/localization';

export default function SidebarNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useSettingsStore();
  const t = getTranslation(language);

  const navGroups = [
    {
      title: language === 'bn' ? 'মূল ড্যাশবোর্ড' : 'Overview',
      items: [
        { path: '/', label: language === 'bn' ? 'হোম ড্যাশবোর্ড' : 'Dashboard', icon: Home },
        { path: '/calendar', label: t.islamicCalendar, icon: Calendar },
      ],
    },
    {
      title: language === 'bn' ? 'ইলম ও জ্ঞান' : 'Ilm • Knowledge',
      items: [
        { path: '/quran', label: t.quranExplorer, icon: BookOpen },
        { path: '/mushaf', label: 'Mushaf Mode', icon: Book },
        { path: '/hadith', label: t.hadithExplorer, icon: Book },
        { path: '/hisnul-muslim', label: t.hisnulMuslim, icon: Shield },
        { path: '/names', label: '99 Names of Allah', icon: Heart },
        { path: '/kids', label: 'Nur Kids Academy', icon: Sparkles },
      ],
    },
    {
      title: language === 'bn' ? 'আমল ও ইবাদত' : 'Amal • Worship',
      items: [
        { path: '/tracker', label: t.salahTracker, icon: CheckCircle2 },
        { path: '/tasbih', label: 'Digital Tasbih', icon: HandMetal },
        { path: '/ramadan', label: t.ramadanManager, icon: Moon },
        { path: '/hajj', label: t.hajjUmrah, icon: Compass },
      ],
    },
    {
      title: language === 'bn' ? 'টুলস ও সেবা' : 'Tools & Services',
      items: [
        { path: '/compass', label: t.qiblaCompass, icon: Compass },
        { path: '/zakat', label: t.zakatCalculator, icon: Calculator },
        { path: '/masayel', label: 'Masayel (Q&A)', icon: FileText },
      ],
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-theme-card border-r border-theme-border min-h-screen sticky top-0 h-screen overflow-y-auto">
      {/* Brand */}
      <div
        onClick={() => navigate('/')}
        className="p-5 border-b border-theme-border flex items-center gap-3 cursor-pointer"
      >
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-arabic text-lg font-bold shadow-md"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--primary) 70%, #020617) 0%, var(--primary) 100%)',
          }}
        >
          نور
        </div>
        <div>
          <h2 className="text-sm font-extrabold text-theme-text leading-tight">{t.appName}</h2>
          <span className="text-[10px] font-bold text-theme-primary">{t.offlineReady}</span>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 p-3 space-y-5">
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-theme-secondary">
              {group.title}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-theme-primary text-white shadow-sm'
                      : 'text-theme-text hover:bg-theme-secondary'
                  }`}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
