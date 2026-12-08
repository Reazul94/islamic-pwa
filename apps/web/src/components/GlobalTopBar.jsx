import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Palette, Download } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useSettingsStore } from '../store/settingsStore';
import { getTranslation } from '@islamic/localization';

const THEMES = [
  'emerald', 'sapphire', 'rose', 'amber', 'violet', 'cyan', 'fuchsia', 'lime',
  'orange', 'teal', 'sky', 'indigo', 'purple', 'pink', 'slate', 'zinc',
  'yellow', 'red', 'green', 'blue', 'crimson', 'gold', 'olive', 'lavender',
  'sky-teal', 'dracula-purple',
];

export default function GlobalTopBar({ installPrompt, onInstallClick }) {
  const navigate = useNavigate();
  const { theme, mode, setTheme, toggleTheme } = useThemeStore();
  const { language, setLanguage } = useSettingsStore();
  const t = getTranslation(language);

  return (
    <div className="sticky top-0 z-40 w-full bg-theme-card/95 backdrop-blur-xl border-b border-theme-border px-3 sm:px-6 py-2">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Brand + Icon */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-left hover:opacity-90 transition-opacity"
        >
          <img src="./favicon.svg" alt="Noor Al-Hayah" className="w-7 h-7 rounded-lg shrink-0" />
          <span className="text-xs sm:text-sm font-extrabold text-theme-text tracking-tight">
            {t.appName}
          </span>
        </button>

        {/* Global Controls: BN/EN/AR + Theme + Light/Dark + Install */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div className="flex items-center bg-theme-secondary border border-theme-border rounded-xl p-0.5 text-[10px] font-extrabold">
            {[
              { id: 'bn', label: 'BAN' },
              { id: 'en', label: 'ENG' },
              { id: 'ar', label: 'ARB' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setLanguage(item.id)}
                className={`px-2 py-1 rounded-lg transition-all ${
                  language === item.id
                    ? 'bg-theme-primary text-white shadow-sm'
                    : 'text-theme-secondary hover:text-theme-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme Palette Selector */}
          <div className="flex items-center gap-1 bg-theme-secondary border border-theme-border rounded-xl px-2 py-1">
            <Palette size={13} className="text-theme-primary shrink-0" />
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              aria-label="Theme color"
              className="bg-transparent text-[11px] font-bold text-theme-text outline-none capitalize cursor-pointer"
            >
              {THEMES.map((id) => (
                <option key={id} value={id} className="bg-theme-card text-theme-text capitalize">
                  {id.replace('-', ' ')}
                </option>
              ))}
            </select>
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-theme-secondary border border-theme-border text-theme-text hover:border-theme-primary transition-colors"
            title="Toggle Light / Dark Mode"
          >
            {mode === 'dark' ? <Sun size={14} className="text-amber-400" /> : <Moon size={14} />}
          </button>

          {/* Install PWA Button */}
          {installPrompt && (
            <button
              onClick={onInstallClick}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-theme-primary text-white text-[11px] font-bold shadow-sm hover:opacity-90 transition-opacity"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Install App</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
