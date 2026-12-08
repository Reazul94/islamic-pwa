import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, ChevronRight, BookOpen } from 'lucide-react';
import { fetchHadithChapter, getBookChapters } from '../utils/hadithService';

const HadithPage = () => {
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState('bukhari');
  const [selectedChapter, setSelectedChapter] = useState('1');
  const [hadiths, setHadiths] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const books = [
    { id: 'bukhari', name: 'Sahih Bukhari' },
    { id: 'muslim', name: 'Sahih Muslim' },
    { id: 'abudawud', name: 'Sunan Abu Dawud' },
    { id: 'tirmidhi', name: 'Jami at-Tirmidhi' },
    { id: 'nasai', name: 'Sunan an-Nasai' },
    { id: 'ibnmajah', name: 'Sunan Ibn Majah' },
  ];

  const chapters = useMemo(() => getBookChapters(selectedBook), [selectedBook]);

  useEffect(() => {
    if (chapters.length > 0 && !chapters.some((c) => c.id === selectedChapter)) {
      setSelectedChapter(chapters[0].id);
    }
  }, [selectedBook, chapters]);

  useEffect(() => {
    setLoading(true);
    fetchHadithChapter(selectedBook, selectedChapter)
      .then((list) => setHadiths(list))
      .finally(() => setLoading(false));
  }, [selectedBook, selectedChapter]);

  const filteredHadiths = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return hadiths;
    return hadiths.filter(
      (h) =>
        (h.matn_en || '').toLowerCase().includes(q) ||
        (h.matn_bn || '').toLowerCase().includes(q) ||
        (h.matn_ar || '').includes(searchQuery) ||
        (h.isnaad || '').toLowerCase().includes(q)
    );
  }, [hadiths, searchQuery]);

  return (
    <div className="min-h-screen bg-theme-secondary text-theme-text p-4 pb-20 max-w-6xl mx-auto transition-colors duration-300 flex flex-col md:flex-row gap-6">
      {/* LEFT PANEL: BOOKS & ALL CHAPTERS */}
      <div className="w-full md:w-72 shrink-0 bg-theme-card border border-theme-border rounded-3xl p-4 h-fit md:sticky md:top-16 max-h-[82vh] flex flex-col">
        <div className="flex items-center space-x-3 mb-4">
          <button
            onClick={() => navigate('/')}
            className="p-1.5 bg-theme-secondary hover:bg-theme-primary-light rounded-full transition-all"
          >
            <ArrowLeft size={16} className="text-theme-primary" />
          </button>
          <span className="font-extrabold text-sm tracking-tight">Sihah Sittah (All Chapters)</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5 mb-3">
          {books.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBook(b.id)}
              className={`py-2 px-3 rounded-xl text-[11px] font-bold text-left transition-all ${
                selectedBook === b.id
                  ? 'bg-theme-primary text-white shadow-sm'
                  : 'bg-theme-secondary hover:bg-theme-primary-light text-theme-text'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <hr className="border-theme-border my-2" />

        <span className="text-[10px] uppercase tracking-wider font-extrabold text-theme-secondary block mb-2">
          Chapters ({chapters.length})
        </span>
        <div className="space-y-1 overflow-y-auto pr-1 flex-1 max-h-60 md:max-h-none">
          {chapters.map((ch) => {
            const active = ch.id === selectedChapter;
            return (
              <button
                key={ch.id}
                onClick={() => setSelectedChapter(ch.id)}
                className={`w-full text-left text-[11px] py-1.5 px-2.5 rounded-xl flex items-center justify-between transition-colors ${
                  active
                    ? 'bg-theme-primary-light text-theme-primary font-extrabold'
                    : 'text-theme-secondary hover:bg-theme-secondary hover:text-theme-text'
                }`}
              >
                <span className="truncate pr-2">
                  {ch.id}. {ch.title}
                </span>
                <ChevronRight size={12} className="shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT PANEL: HADITHS IN SELECTED CHAPTER */}
      <div className="flex-1 space-y-4">
        <div className="flex items-center bg-theme-card border border-theme-border rounded-2xl px-4 py-3 shadow-sm">
          <Search size={18} className="text-theme-secondary mr-2" />
          <input
            type="text"
            placeholder="Search within this chapter (English, Bengali, Arabic)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full text-theme-text"
          />
          <span className="text-xs font-bold text-theme-primary shrink-0 ml-2">
            {filteredHadiths.length} Hadiths
          </span>
        </div>

        {loading ? (
          <div className="bg-theme-card border border-theme-border rounded-3xl p-8 text-center text-sm text-theme-secondary">
            Loading all hadiths in Chapter {selectedChapter}...
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHadiths.map((h) => (
              <div
                key={h.id}
                className="bg-theme-card border border-theme-border rounded-3xl p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-extrabold text-theme-primary">
                  <span className="flex items-center gap-1.5">
                    <BookOpen size={14} /> {h.chapter}
                  </span>
                  <span>{h.isnaad}</span>
                </div>

                {h.matn_ar && (
                  <p className="text-xl leading-loose font-arabic text-right text-theme-primary py-1">
                    {h.matn_ar}
                  </p>
                )}

                {h.matn_bn && (
                  <p className="text-sm font-semibold text-theme-text leading-relaxed border-t border-theme-border pt-3">
                    {h.matn_bn}
                  </p>
                )}

                {h.matn_en && (
                  <p className="text-xs text-theme-secondary italic leading-relaxed">{h.matn_en}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HadithPage;
