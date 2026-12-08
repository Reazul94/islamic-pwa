import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
  isSameDay,
} from 'date-fns';
import { getHijriDate, getBengaliDate } from '@islamic/core';
import islamicEvents from '../../../../packages/data/calendar/islamic-events.json';
import { useSettingsStore } from '../store/settingsStore';

export default function CalendarPage() {
  const navigate = useNavigate();
  const { language } = useSettingsStore();
  const [viewMonth, setViewMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [adjustment, setAdjustment] = useState(0);
  const today = new Date();

  const daysInGrid = useMemo(() => {
    const start = startOfMonth(viewMonth);
    const end = endOfMonth(viewMonth);
    const days = eachDayOfInterval({ start, end });
    const leadingBlanks = Array.from({ length: getDay(start) }, () => null);
    return [...leadingBlanks, ...days];
  }, [viewMonth]);

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getShortHijri = (date) => {
    const full = getHijriDate(date, adjustment);
    const parts = full.split(' ');
    return `${parts[0]} ${parts[1]?.slice(0, 3) || ''}`;
  };

  return (
    <div className="min-h-screen bg-theme-secondary text-theme-text pb-16">
      <header className="sticky top-0 z-30 bg-theme-card/90 backdrop-blur-md border-b border-theme-border px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl hover:bg-theme-secondary transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-base font-extrabold flex items-center gap-2">
              <Calendar size={18} className="text-theme-primary" />
              {language === 'en' ? 'Islamic Calendar' : 'ইসলামিক ক্যালেন্ডার'}
            </h1>
            <p className="text-[11px] text-theme-secondary">
              {language === 'en'
                ? 'Dual Gregorian & Hijri monthly view'
                : 'গ্রেগরিয়ান ও হিজরি দ্বৈত মাসিক ক্যালেন্ডার'}
            </p>
          </div>
        </div>

        {/* Moon sighting adjustment */}
        <div className="flex items-center gap-1 bg-theme-secondary p-1 rounded-xl border border-theme-border text-xs">
          {[-1, 0, 1].map((adj) => (
            <button
              key={adj}
              onClick={() => setAdjustment(adj)}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                adjustment === adj ? 'bg-theme-primary text-white shadow-sm' : 'text-theme-secondary'
              }`}
            >
              {adj > 0 ? `+${adj}` : adj}d
            </button>
          ))}
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Monthly Grid */}
        <div className="lg:col-span-8 bg-theme-card border border-theme-border rounded-3xl p-5 shadow-sm space-y-5">
          {/* Month Switcher */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-theme-text">{format(viewMonth, 'MMMM yyyy')}</h2>
              <p className="text-xs font-bold text-theme-primary mt-0.5">
                {getHijriDate(selectedDate, adjustment)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMonth(subMonths(viewMonth, 1))}
                className="p-2 rounded-xl border border-theme-border hover:bg-theme-secondary"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => {
                  setViewMonth(new Date());
                  setSelectedDate(new Date());
                }}
                className="px-3 py-1.5 rounded-xl bg-theme-primary-light text-theme-primary text-xs font-bold"
              >
                Today
              </button>
              <button
                onClick={() => setViewMonth(addMonths(viewMonth, 1))}
                className="p-2 rounded-xl border border-theme-border hover:bg-theme-secondary"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {weekdays.map((w) => (
              <div
                key={w}
                className={`text-[11px] font-extrabold uppercase py-1 ${
                  w === 'Fri' ? 'text-theme-primary' : 'text-theme-secondary'
                }`}
              >
                {w}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {daysInGrid.map((day, idx) => {
              if (!day) return <div key={`blank-${idx}`} className="h-16 sm:h-20" />;

              const isToday = isSameDay(day, today);
              const isSelected = isSameDay(day, selectedDate);
              const isFriday = getDay(day) === 5;

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`h-16 sm:h-20 rounded-2xl p-2 flex flex-col justify-between items-start border text-left transition-all ${
                    isSelected
                      ? 'bg-theme-primary text-white border-theme-primary shadow-md'
                      : isToday
                        ? 'bg-theme-primary-light border-theme-primary text-theme-text'
                        : 'bg-theme-secondary/50 border-theme-border hover:border-theme-primary'
                  }`}
                >
                  <div className="w-full flex justify-between items-center">
                    <span
                      className={`text-sm font-extrabold ${
                        isSelected ? 'text-white' : isFriday ? 'text-theme-primary' : 'text-theme-text'
                      }`}
                    >
                      {format(day, 'd')}
                    </span>
                    {isToday && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-theme-primary'
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-semibold truncate w-full ${
                      isSelected ? 'text-white/90' : 'text-theme-secondary'
                    }`}
                  >
                    {getShortHijri(day)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Date Details + Upcoming Islamic Events */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-theme-card border border-theme-border rounded-3xl p-5 shadow-sm space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-theme-primary">
              {language === 'en' ? 'Selected Day' : 'নির্বাচিত দিন'}
            </span>
            <h3 className="text-base font-extrabold">{format(selectedDate, 'EEEE, dd MMMM yyyy')}</h3>
            <p className="text-xs font-bold text-theme-primary">{getHijriDate(selectedDate, adjustment)}</p>
            <p className="text-xs text-theme-secondary">{getBengaliDate(selectedDate)}</p>
          </div>

          <div className="bg-theme-card border border-theme-border rounded-3xl p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold flex items-center gap-2">
              <Sparkles size={15} className="text-theme-primary" />
              {language === 'en' ? 'Important Islamic Days' : 'গুরুত্বপূর্ণ ইসলামী দিবস'}
            </h3>
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {islamicEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-2xl bg-theme-secondary/60 border border-theme-border flex justify-between items-start gap-2"
                >
                  <div>
                    <h4 className="text-xs font-bold text-theme-text">
                      {language === 'en' ? ev.titleEn : ev.titleBn}
                    </h4>
                    <p className="text-[11px] text-theme-secondary mt-0.5 leading-snug">
                      {language === 'en' ? ev.descriptionEn : ev.descriptionBn}
                    </p>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-theme-primary-light text-theme-primary whitespace-nowrap">
                    {ev.hijriDay} {ev.hijriMonth}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
