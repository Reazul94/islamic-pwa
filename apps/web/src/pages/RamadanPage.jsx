import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, CheckSquare, Square, Sun } from 'lucide-react';
import { format } from 'date-fns';
import { getPrayerTimesForDate } from '@islamic/core';
import { useSettingsStore } from '../store/settingsStore';

export default function RamadanPage() {
  const navigate = useNavigate();
  const { coordinates, madhhab, language } = useSettingsStore();

  const [fastingDays, setFastingDays] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ramadan_fasting_days') || '{}');
    } catch {
      return {};
    }
  });

  const times = useMemo(
    () => getPrayerTimesForDate(new Date(), coordinates.latitude, coordinates.longitude, madhhab),
    [coordinates, madhhab]
  );

  const toggleDay = (day) => {
    const updated = { ...fastingDays, [day]: !fastingDays[day] };
    setFastingDays(updated);
    localStorage.setItem('ramadan_fasting_days', JSON.stringify(updated));
  };

  const completedCount = Object.values(fastingDays).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text pb-12">
      <header className="sticky top-0 z-30 bg-theme-card/90 backdrop-blur-md border-b border-theme-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-theme-secondary">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-base font-extrabold flex items-center gap-2">
            <Moon size={18} className="text-theme-primary" />
            {language === 'en' ? 'Ramadan Manager' : 'রমজান ম্যানেজার'}
          </h1>
          <p className="text-[11px] text-theme-secondary">
            {language === 'en' ? 'Suhoor, Iftar & 30-Day Fasting Tracker' : 'সেহরি, ইফতার ও ৩০ দিনের রোজা ট্র্যাকার'}
          </p>
        </div>
      </header>

      <div className="p-4 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-theme-card border border-theme-border rounded-3xl p-4">
            <span className="text-[10px] font-bold uppercase text-theme-secondary flex items-center gap-1">
              <Moon size={12} /> {language === 'en' ? 'Suhoor Ends (Fajr)' : 'সেহরির শেষ সময় (ফজর)'}
            </span>
            <p className="text-xl font-black text-theme-primary mt-1">{format(times.fajr, 'hh:mm a')}</p>
          </div>
          <div className="bg-theme-card border border-theme-border rounded-3xl p-4">
            <span className="text-[10px] font-bold uppercase text-theme-secondary flex items-center gap-1">
              <Sun size={12} /> {language === 'en' ? 'Iftar Time (Maghrib)' : 'ইফতারের সময় (মাগরিব)'}
            </span>
            <p className="text-xl font-black text-theme-primary mt-1">{format(times.maghrib, 'hh:mm a')}</p>
          </div>
        </div>

        <div className="bg-theme-card border border-theme-border rounded-3xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-extrabold">
              {language === 'en' ? '30-Day Fasting Checklist' : '৩০ দিনের রোজা তালিকা'}
            </h2>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-theme-primary-light text-theme-primary">
              {completedCount} / 30
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const checked = !!fastingDays[day];
              return (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`p-2.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    checked
                      ? 'bg-theme-primary text-white border-theme-primary shadow'
                      : 'bg-theme-bg border-theme-border text-theme-text'
                  }`}
                >
                  <span>Day {day}</span>
                  {checked ? <CheckSquare size={14} /> : <Square size={14} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
