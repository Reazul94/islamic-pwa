import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Bookmark, CheckCircle2, RotateCcw, Shield } from 'lucide-react';
import categories from '../../../../packages/data/hisnul-muslim/categories.json';
import duas from '../../../../packages/data/hisnul-muslim/duas.json';
import adhkarFull from '../../../../packages/data/hisnul-muslim/adhkar-full.json';
import { useSettingsStore } from '../store/settingsStore';

export default function HisnulMuslimPage() {
  const navigate = useNavigate();
  const { language } = useSettingsStore();
  const [modeTab, setModeTab] = useState('curated'); // curated | all132
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFullCat, setSelectedFullCat] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [counts, setCounts] = useState({});
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hisnul_bookmarks') || '[]');
    } catch {
      return [];
    }
  });

  const toggleBookmark = (id) => {
    const next = bookmarks.includes(id)
      ? bookmarks.filter((b) => b !== id)
      : [...bookmarks, id];
    setBookmarks(next);
    localStorage.setItem('hisnul_bookmarks', JSON.stringify(next));
  };

  const incrementCount = (id, max = 1) => {
    setCounts((prev) => {
      const current = prev[id] || 0;
      return { ...prev, [id]: current >= max ? max : current + 1 };
    });
  };

  const resetCount = (id) => {
    setCounts((prev) => ({ ...prev, [id]: 0 }));
  };

  const filteredDuas = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return duas.filter((d) => {
      const matchesCat = selectedCategory === 'all' || d.categoryId === selectedCategory;
      const matchesSearch =
        !q ||
        d.titleEn.toLowerCase().includes(q) ||
        d.titleBn.toLowerCase().includes(q) ||
        d.meaningEn.toLowerCase().includes(q) ||
        d.meaningBn.toLowerCase().includes(q) ||
        d.arabic.includes(searchQuery);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text pb-12">
      <header className="sticky top-0 z-30 bg-theme-card/90 backdrop-blur-md border-b border-theme-border px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-theme-secondary text-theme-text transition-colors"
          aria-label="Back"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-base font-extrabold flex items-center gap-2">
            <Shield size={18} className="text-theme-primary" />
            {language === 'en' ? 'Hisnul Muslim (Fortress of the Muslim)' : 'হিসনুল মুসলিম (মুমিনের দুর্গ)'}
          </h1>
          <p className="text-[11px] text-theme-secondary">
            {language === 'en'
              ? 'Authentic Azkar & Duas with Bengali pronunciation, translation & references'
              : 'বিশুদ্ধ যিকির ও দোয়া — আরবি, বাংলা উচ্চারণ, অর্থ ও রেফারেন্সসহ'}
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 space-y-5">
        {/* Switch between Daily BN/EN/AR and All 132 Chapters */}
        <div className="flex gap-2">
          <button
            onClick={() => setModeTab('curated')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              modeTab === 'curated'
                ? 'bg-theme-primary text-white shadow'
                : 'bg-theme-card border border-theme-border text-theme-secondary'
            }`}
          >
            {language === 'en' ? 'Daily Duas (BN / EN / AR)' : 'দৈনিক দোয়া (বাংলা ও ইংরেজিসহ)'}
          </button>
          <button
            onClick={() => setModeTab('all132')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              modeTab === 'all132'
                ? 'bg-theme-primary text-white shadow'
                : 'bg-theme-card border border-theme-border text-theme-secondary'
            }`}
          >
            {language === 'en' ? 'All 132 Chapters (267 Duas)' : 'সম্পূর্ণ হিসনুল মুসলিম (১৩২ অধ্যায় / ২৬৭ দোয়া)'}
          </button>
        </div>

        {modeTab === 'all132' ? (
          <div className="space-y-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {adhkarFull.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedFullCat(c.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedFullCat === c.id
                      ? 'bg-theme-primary text-white shadow'
                      : 'bg-theme-card border border-theme-border text-theme-secondary'
                  }`}
                >
                  {c.id}. {c.category}
                </button>
              ))}
            </div>
            {(adhkarFull.find((c) => c.id === selectedFullCat)?.array || []).map((item) => {
              const key = `full-${selectedFullCat}-${item.id}`;
              const current = counts[key] || 0;
              const target = Number(item.count) || 1;
              const isDone = current >= target;
              return (
                <div key={key} className="bg-theme-card border border-theme-border rounded-3xl p-5 space-y-3 shadow-sm">
                  <p className="text-xl leading-loose text-right text-theme-primary font-arabic">{item.text}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-theme-border">
                    <span className="text-[11px] font-bold text-theme-secondary">
                      {adhkarFull.find((c) => c.id === selectedFullCat)?.category}
                    </span>
                    <button
                      onClick={() => incrementCount(key, target)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        isDone ? 'bg-emerald-600 text-white' : 'bg-theme-primary text-white'
                      }`}
                    >
                      {current} / {target}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <>
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-3 text-theme-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'en' ? 'Search Hisnul Muslim...' : 'হিসনুল মুসলিম খুঁজুন...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-theme-card border border-theme-border text-sm outline-none focus:border-theme-primary"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-theme-primary text-white shadow'
                : 'bg-theme-card border border-theme-border text-theme-secondary'
            }`}
          >
            {language === 'en' ? 'All Categories' : 'সকল বিভাগ'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-theme-primary text-white shadow'
                  : 'bg-theme-card border border-theme-border text-theme-secondary'
              }`}
            >
              {language === 'en' ? cat.titleEn : cat.titleBn}
            </button>
          ))}
        </div>

        {/* Duas List */}
        <div className="space-y-4">
          {filteredDuas.map((dua) => {
            const current = counts[dua.id] || 0;
            const target = dua.recommendedCount || 1;
            const isDone = current >= target;
            const isBookmarked = bookmarks.includes(dua.id);

            return (
              <div
                key={dua.id}
                className="bg-theme-card border border-theme-border rounded-3xl p-5 space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-theme-text">
                    {language === 'en' ? dua.titleEn : dua.titleBn}
                  </h2>
                  <button
                    onClick={() => toggleBookmark(dua.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isBookmarked ? 'text-theme-primary bg-theme-primary-light' : 'text-theme-secondary'
                    }`}
                  >
                    <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p
                  className="text-xl leading-loose text-right text-theme-primary py-2"
                  style={{ fontFamily: 'Amiri, Georgia, serif', direction: 'rtl' }}
                >
                  {dua.arabic}
                </p>

                <div className="space-y-2 border-t border-theme-border pt-3 text-xs">
                  <p className="text-theme-secondary">
                    <span className="font-bold text-theme-text">উচ্চারণ: </span>
                    {dua.transliterationBn}
                  </p>
                  <p className="text-theme-text font-medium">{dua.meaningBn}</p>
                  <p className="text-theme-secondary italic">{dua.meaningEn}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-theme-border">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-theme-primary-light text-theme-primary">
                    {dua.reference}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => resetCount(dua.id)}
                      className="p-1.5 rounded-lg text-theme-secondary hover:bg-theme-secondary"
                      title="Reset counter"
                    >
                      <RotateCcw size={14} />
                    </button>
                    <button
                      onClick={() => incrementCount(dua.id, target)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-theme-primary text-white hover:opacity-90'
                      }`}
                    >
                      {isDone && <CheckCircle2 size={14} />}
                      <span>
                        {current} / {target}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
          </>
        )}
      </div>
    </div>
  );
}
