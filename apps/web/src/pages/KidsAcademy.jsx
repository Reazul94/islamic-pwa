import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sun, Moon, Sparkles, BookOpen, Compass, Award, 
  ArrowLeft, Heart, Smile, Gift, Star, Volume2, ShieldCheck, ChevronRight 
} from 'lucide-react';
import kidsDb from '../data/kidsDatabase.json';

const KidsAcademy = () => {
  const navigate = useNavigate();
  const [selectedAge, setSelectedAge] = useState(() => {
    return localStorage.getItem('kids_age_tier') || null; // null triggers onboarding
  });
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('kids_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [time, setTime] = useState(new Date());
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('kids_progress');
    return saved ? JSON.parse(saved) : {};
  });

  // Tick clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Save states
  useEffect(() => {
    if (selectedAge) {
      localStorage.setItem('kids_age_tier', selectedAge);
    }
  }, [selectedAge]);

  useEffect(() => {
    localStorage.setItem('kids_dark_mode', JSON.stringify(isDark));
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const getDuaCue = () => {
    const hour = time.getHours();
    if (hour >= 6 && hour < 18) {
      return {
        type: 'morning',
        text: 'Morning Dua: Alhamdulillahil-ladhee ahyana ba\'da ma amatana wa ilayhin-nushoor ☀️',
        arabic: 'الْحَمْدُ للهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        meaning: 'Praise be to Allah Who gave us life after He caused us to die, and to Him is the resurrection.'
      };
    } else {
      return {
        type: 'evening',
        text: 'Bedtime Dua: Bismika Allahumma amootu wa ahya 🌙',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        meaning: 'In Your name, O Allah, I die and I live.'
      };
    }
  };

  const currentDua = getDuaCue();
  const isDaytime = time.getHours() >= 6 && time.getHours() < 18;

  // Board Game Path Nodes configuration
  const boardNodes = [
    {
      id: 'family',
      title: 'Family & Relatives',
      sub: 'Loving Parents & Siblings',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      shadow: 'shadow-pink-300 dark:shadow-pink-900',
      ageContent: {
        'Seedlings': { desc: 'Say I love you to Mama & Papa!', audio: 'Let\'s hug our parents and say JazakAllah Khair.' },
        'Explorers': { desc: 'Helping parents clean the room', audio: 'Helping our parents is a beautiful Sunnah!' },
        'Leaders': { desc: 'Quran 17:23 - Speak kindly to parents', audio: 'Do not say even a small "uff" to your parents.' }
      }
    },
    {
      id: 'sunnah',
      title: 'Daily Sunnah & Habits',
      sub: 'Eating, Sleeping, & Cleanliness',
      icon: Star,
      color: 'from-amber-400 to-orange-500',
      shadow: 'shadow-amber-300 dark:shadow-amber-900',
      ageContent: {
        'Seedlings': { desc: 'Saying Bismillah before eating', audio: 'Always eat with your right hand!' },
        'Explorers': { desc: 'Sleeping on your right side', audio: 'Dust your bed and read the sleeping Dua.' },
        'Leaders': { desc: 'Wudu rules & daily manners', audio: 'Wudu cleanses us and washes away small mistakes.' }
      }
    },
    {
      id: 'akhlaq',
      title: 'Akhlaq & Friends',
      sub: 'Honesty, Sharing, & Kind Words',
      icon: Smile,
      color: 'from-teal-400 to-emerald-500',
      shadow: 'shadow-emerald-300 dark:shadow-emerald-950',
      ageContent: {
        'Seedlings': { desc: 'Sharing toys with others', audio: 'Sharing makes everyone happy!' },
        'Explorers': { desc: 'Greeting friends with Salaam', audio: 'Assalamu Alaikum means Peace be upon you!' },
        'Leaders': { desc: 'Avoiding bullying & gossip', audio: 'Mulamis is one who speaks with kindness.' }
      }
    },
    {
      id: 'shukr',
      title: 'Gratitude & Sadaqah',
      sub: 'Saying Alhamdulillah & Giving',
      icon: Gift,
      color: 'from-purple-400 to-indigo-500',
      shadow: 'shadow-purple-300 dark:shadow-purple-900',
      ageContent: {
        'Seedlings': { desc: 'Smiling is Sadaqah!', audio: 'Give a big smile right now!' },
        'Explorers': { desc: 'Feeding birds and poor animals', audio: 'Allah rewards kindness to animals.' },
        'Leaders': { desc: 'Saving pocket money for charity', audio: 'Sadaqah extinguishes bad deeds like water puts out fire.' }
      }
    }
  ];

  // Render Onboarding (Age selection)
  if (!selectedAge) {
    return (
      <div className={`min-h-screen flex flex-col justify-center items-center p-6 ${isDark ? 'bg-indigo-950 text-white' : 'bg-sky-50 text-slate-800'} transition-colors duration-300`}>
        {/* Floating clouds or stars visual */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full ${isDark ? 'bg-white' : 'bg-sky-300'}`}
              style={{
                width: Math.random() * 50 + 20,
                height: Math.random() * 50 + 20,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="text-center z-10 max-w-md w-full"
        >
          <div className="flex justify-center mb-2">
            <span className="text-6xl animate-bounce">🌱</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400 drop-shadow-md mb-2">
            Nur Kids Academy
          </h1>
          <p className="text-sm font-semibold opacity-85 mb-8">
            Choose your learning level to start your fun journey!
          </p>

          <div className="space-y-4">
            {[
              { name: 'Seedlings', age: 'Ages 1-3', desc: 'Big letters, audio sounds & cute pictures', color: 'bg-emerald-400 border-emerald-500 hover:bg-emerald-500 text-white', icon: '🌱' },
              { name: 'Explorers', age: 'Ages 4-6', desc: 'Short stories, simple Duas & fun playbacks', color: 'bg-sky-400 border-sky-500 hover:bg-sky-500 text-white', icon: '🔍' },
              { name: 'Leaders', age: 'Ages 7-10', desc: 'Timeline map, Tajweed rules & moral quizzes', color: 'bg-amber-400 border-amber-500 hover:bg-amber-500 text-white', icon: '⭐' }
            ].map((tier) => (
              <motion.button
                key={tier.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedAge(tier.name)}
                className={`w-full p-5 rounded-3xl border-b-8 flex items-center justify-between text-left shadow-lg ${tier.color} transition-all`}
              >
                <div>
                  <h3 className="text-xl font-extrabold flex items-center gap-2">
                    <span>{tier.icon}</span> {tier.name}
                  </h3>
                  <p className="text-xs opacity-90 mt-1">{tier.desc}</p>
                </div>
                <div className="bg-white/20 p-2 rounded-2xl">
                  <span className="text-xs font-black px-2.5 py-1 bg-white/30 rounded-lg">{tier.age}</span>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="p-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all flex items-center justify-center"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
          </div>
          <p className="text-[10px] opacity-50 mt-12 font-semibold">
            Nur Kids Academy • Islamic PWA Children Portal
          </p>
        </motion.div>
      </div>
    );
  }

  // Dashboard variables
  const isSeedling = selectedAge === 'Seedlings';
  const isExplorer = selectedAge === 'Explorers';
  const isLeader = selectedAge === 'Leaders';

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1; // Cute kid voice effect
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-indigo-950 text-white' : 'bg-sky-50 text-slate-800'} pb-24 transition-colors duration-300 overflow-x-hidden relative`}>
      {/* HEADER WIDGET & NAVIGATION */}
      <div className="p-4 flex items-center justify-between z-20 relative">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1 text-xs font-black bg-white/15 dark:bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-black/10 dark:border-white/10 transition-transform active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </button>
        
        <h2 className="text-base font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-sky-400">
          Nur Kids Portal
        </h2>

        <div className="flex items-center gap-2">
          {/* Age Tier Indicator / Switcher */}
          <button 
            onClick={() => setSelectedAge(null)}
            className="text-xs font-black px-3 py-1.5 bg-gradient-to-r from-emerald-400 to-sky-400 text-white rounded-full shadow-sm hover:opacity-90 active:scale-95 transition-transform"
          >
            {selectedAge} 🔄
          </button>
          
          {/* Shifting Theme Toggle */}
          <motion.button 
            onClick={toggleTheme}
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-white/15 dark:bg-white/10 rounded-2xl border border-black/10 dark:border-white/10 shadow-sm transition-all"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Moon className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Sun className="w-5 h-5 text-amber-500 fill-amber-500 animate-spin-slow" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* REAL-TIME CLOCK CALENDAR WIDGET */}
      <div className="px-4 mb-6">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/40 dark:bg-indigo-900/40 border border-black/5 dark:border-white/5 backdrop-blur-lg p-5 rounded-3xl shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          {/* Rotating ambient glow */}
          <div className="absolute -right-16 -top-16 w-32 h-32 bg-sky-400/20 rounded-full blur-2xl" />
          
          <div className="flex items-center gap-4">
            <div className="text-4xl">
              {isDaytime ? (
                <span className="inline-block animate-bounce filter drop-shadow">☀️</span>
              ) : (
                <span className="inline-block animate-pulse filter drop-shadow">🌙</span>
              )}
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
              </div>
              <div className="text-xs font-bold opacity-75 mt-0.5">
                {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-black/10 dark:border-white/10 pt-3 md:pt-0 md:pl-5 flex-1 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-sky-500 dark:text-sky-300">
                Daily Reminder
              </span>
              <button 
                onClick={() => handleSpeak(currentDua.text + ". Meaning: " + currentDua.meaning)}
                className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg text-theme-primary shrink-0 transition-colors"
                title="Listen to Dua"
              >
                <Volume2 className="w-4 h-4 text-emerald-500" />
              </button>
            </div>
            <p className="text-xs font-bold mt-1 line-clamp-1 dark:text-amber-300 text-amber-600">
              {currentDua.text}
            </p>
            <p className="text-[10px] opacity-75 line-clamp-1 leading-snug">
              {currentDua.meaning}
            </p>
          </div>
        </motion.div>
      </div>

      {/* SEEDLINGS OVERSIZED VIEW */}
      {isSeedling && (
        <div className="px-4 space-y-6 animate-fade-in">
          <div className="bg-emerald-400 text-white p-6 rounded-3xl shadow-xl text-center relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 text-9xl">🌱</div>
            <h1 className="text-3xl font-black">As-Salamu Alaikum!</h1>
            <p className="text-sm font-semibold mt-2 opacity-95">Let's learn and play together!</p>
            <button 
              onClick={() => handleSpeak("As-Salamu Alaikum! Welcome to Nur Kids Academy. Let's learn and play together!")}
              className="mt-4 px-6 py-3 bg-white text-emerald-600 font-black rounded-2xl flex items-center justify-center gap-2 mx-auto shadow-md hover:scale-105 active:scale-95 transition-all text-sm border-b-4 border-emerald-700"
            >
              <Volume2 className="w-5 h-5" /> Say Hello!
            </button>
          </div>

          {/* Big Arabic Letters Interactive Section */}
          <div className="bg-white dark:bg-indigo-900/60 p-5 rounded-3xl shadow-md border border-black/5 dark:border-white/5 text-center">
            <h3 className="text-lg font-black mb-3">Tap Arabic Letters! 🗣️</h3>
            <div className="grid grid-cols-4 gap-3">
              {[
                { letter: 'ا', name: 'Alif', audio: 'Alif' },
                { letter: 'ب', name: 'Baa', audio: 'Baa' },
                { letter: 'ت', name: 'Taa', audio: 'Taa' },
                { letter: 'ث', name: 'Thaa', audio: 'Thaa' },
                { letter: 'ج', name: 'Jeem', audio: 'Jeem' },
                { letter: 'ح', name: 'Haa', audio: 'Haa' },
                { letter: 'خ', name: 'Khaa', audio: 'Khaa' },
                { letter: 'د', name: 'Daal', audio: 'Daal' }
              ].map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSpeak(item.name)}
                  className="bg-sky-100 hover:bg-sky-200 dark:bg-indigo-800/80 dark:hover:bg-indigo-700/80 p-4 rounded-2xl border-b-4 border-sky-300 dark:border-indigo-900 flex flex-col items-center justify-center transition-all"
                >
                  <span className="text-3xl font-bold font-arabic text-emerald-600 dark:text-emerald-400">{item.letter}</span>
                  <span className="text-[10px] font-black text-slate-500 dark:text-indigo-200 mt-1">{item.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXPLORERS AUDIO ASSISTED VIEW */}
      {isExplorer && (
        <div className="px-4 mb-6 space-y-4 animate-fade-in">
          <div className="bg-sky-400 text-white p-5 rounded-3xl shadow-xl flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black">Young Explorers! 🔍</h1>
              <p className="text-xs font-semibold opacity-90 mt-1">Read short stories, tap characters, and unlock rewards!</p>
            </div>
            <span className="text-5xl">⛵</span>
          </div>
        </div>
      )}

      {/* LEADERS GAME TRACK MAP & QUIZZES */}
      {isLeader && (
        <div className="px-4 mb-6 space-y-4 animate-fade-in">
          <div className="bg-amber-400 text-slate-900 p-5 rounded-3xl shadow-xl flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black">Future Leaders! ⭐</h1>
              <p className="text-xs font-bold opacity-85 mt-1">Navigate the winding board game, finish quizzes, and earn stars!</p>
            </div>
            <span className="text-5xl">👑</span>
          </div>
        </div>
      )}

      {/* GAMIFIED WINDING BOARD GAME PATH */}
      <div className="px-4 my-8">
        <h3 className="text-lg font-black mb-6 text-center flex items-center justify-center gap-2">
          <span>🎮</span> Your Learning Journey
        </h3>

        {/* Winding game track container */}
        <div className="relative max-w-sm mx-auto py-10 flex flex-col items-center">
          {/* SVG Connector Path */}
          <div className="absolute inset-0 z-0 flex justify-center pointer-events-none">
            <svg className="w-full h-full stroke-emerald-300 dark:stroke-emerald-700 stroke-[6] fill-none opacity-40 stroke-dasharray-[10,8] stroke-linecap-round" viewBox="0 0 300 600">
              <path d="M 150,550 Q 80,450 150,380 T 150,200 Q 220,100 150,50" />
            </svg>
          </div>

          <div className="w-full relative z-10 flex flex-col space-y-12">
            {boardNodes.map((node, index) => {
              const NodeIcon = node.icon;
              const completed = progress[node.id];
              const seedlingContent = node.ageContent['Seedlings'];
              const explorerContent = node.ageContent['Explorers'];
              const leaderContent = node.ageContent['Leaders'];

              // Compute X offsets for winding effect (left, middle, right)
              const aligns = ['justify-center', 'justify-start pl-8', 'justify-center', 'justify-end pr-8'];
              const alignClass = aligns[index % aligns.length];

              return (
                <div key={node.id} className={`w-full flex ${alignClass}`}>
                  <motion.div 
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: 'spring', stiffness: 120 }}
                    className="relative group cursor-pointer"
                    onClick={() => navigate(`/kids/reader/node/${node.id}`)}
                  >
                    {/* Node Button */}
                    <div className={`p-4 rounded-3xl bg-gradient-to-br ${node.color} text-white shadow-xl ${node.shadow} flex items-center gap-3 border-4 border-white dark:border-indigo-800 transition-all w-64`}>
                      <div className="p-3 bg-white/20 rounded-2xl">
                        <NodeIcon className="w-6 h-6" />
                      </div>
                      <div className="text-left flex-1">
                        <h4 className="text-sm font-black tracking-tight leading-tight">{node.title}</h4>
                        <p className="text-[10px] opacity-90 font-medium line-clamp-1">{node.sub}</p>
                      </div>
                      
                      {/* Checkmark reward indicator */}
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-inner ${completed ? 'bg-emerald-500 text-white' : 'bg-black/15'}`}>
                        {completed ? '✓' : index + 1}
                      </div>
                    </div>

                    {/* Speech bubble hint shown above on hover */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 p-2.5 bg-white dark:bg-indigo-900 border border-black/10 dark:border-white/10 rounded-2xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                      <p className="text-[10px] font-bold text-slate-800 dark:text-white leading-tight">
                        {isSeedling && seedlingContent.desc}
                        {isExplorer && explorerContent.desc}
                        {isLeader && leaderContent.desc}
                      </p>
                      <span className="absolute top-full left-1/2 transform -translate-x-1/2 border-[6px] border-transparent border-t-white dark:border-t-indigo-900" />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ADDITIONAL LEARNING MODULES CONTAINER */}
      <div className="px-4 max-w-md mx-auto space-y-6">
        {/* Prophet Stories Carousel Header */}
        <div>
          <h3 className="text-base font-black flex items-center gap-1.5 mb-3">
            <span>📖</span> Prophet Stories Timeline
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {kidsDb.prophetStories.map((story) => (
              <div 
                key={story.id} 
                onClick={() => navigate(`/kids/reader/prophet/${story.id}`)}
                className="bg-white dark:bg-indigo-900/60 p-4 rounded-3xl border border-black/5 dark:border-white/5 hover:border-sky-400 dark:hover:border-sky-400 shadow-md cursor-pointer hover:shadow-lg transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">
                    {story.id === 'adam' && '🌱'}
                    {story.id === 'ibrahim' && '🔥'}
                    {story.id === 'muhammad' && '🐫'}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800 dark:text-white leading-tight">{story.title}</h4>
                    <p className="text-[9px] text-slate-500 dark:text-indigo-200 font-bold mt-0.5">{story.targetAge}</p>
                  </div>
                </div>
                <div className="bg-sky-100 dark:bg-indigo-800/80 p-2 rounded-xl text-sky-600 dark:text-sky-300">
                  <ChevronRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quran & Tajweed */}
        <div>
          <h3 className="text-base font-black flex items-center gap-1.5 mb-3">
            <span>💚</span> Quran & Tajweed
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {kidsDb.quranModules.map((quran) => (
              <div 
                key={quran.surahId}
                onClick={() => navigate(`/kids/reader/quran/${quran.surahId}`)}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 p-4 rounded-3xl border border-emerald-100 dark:border-emerald-900/50 hover:border-emerald-400 hover:shadow-md cursor-pointer text-center transition-all group"
              >
                <span className="text-3xl group-hover:scale-110 inline-block transition-transform">📖</span>
                <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 mt-2 leading-tight">Surah {quran.name}</h4>
                <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">{quran.englishName}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hadith & Modern Scenarios */}
        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => navigate(`/kids/reader/hadith/all`)}
            className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 p-4 rounded-3xl border border-amber-100 dark:border-amber-900/50 hover:border-amber-400 hover:shadow-md cursor-pointer text-center transition-all group"
          >
            <span className="text-3xl group-hover:scale-110 inline-block transition-transform">💬</span>
            <h4 className="text-xs font-black text-amber-800 dark:text-amber-400 mt-2 leading-tight">Daily Hadiths</h4>
            <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">3 Friendly Narration cards</p>
          </div>

          <div 
            onClick={() => navigate(`/kids/reader/scenario/all`)}
            className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 p-4 rounded-3xl border border-purple-100 dark:border-purple-900/50 hover:border-purple-400 hover:shadow-md cursor-pointer text-center transition-all group"
          >
            <span className="text-3xl group-hover:scale-110 inline-block transition-transform">🤝</span>
            <h4 className="text-xs font-black text-purple-800 dark:text-purple-400 mt-2 leading-tight">Moral Scenarios</h4>
            <p className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">Dilemmas & Akhlaq choices</p>
          </div>
        </div>
      </div>

      {/* COPYRIGHT LICENSE WIDGET */}
      <footer className="mt-12 mb-6 text-center space-y-2 opacity-60 text-[10px]">
        <p className="font-bold">
          License & Copyright © 2026 Nur Kids Academy. All Rights Reserved.
        </p>
        <p>Licensed under the MIT License. Sourced authentically from Sahih Hadiths & Quran.</p>
      </footer>
    </div>
  );
};

export default KidsAcademy;
