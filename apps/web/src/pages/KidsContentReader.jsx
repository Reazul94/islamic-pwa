import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, RotateCcw, Volume2, ArrowLeft, 
  Award, CheckCircle, HelpCircle, XCircle, Heart, Star, Smile, Gift, Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import kidsDb from '../data/kidsDatabase.json';

const KidsContentReader = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState(-1);
  const [activeVerseIndex, setActiveVerseIndex] = useState(-1);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [readToMe, setReadToMe] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return JSON.parse(localStorage.getItem('kids_dark_mode')) || false;
  });
  const [ageTier, setAgeTier] = useState(() => {
    return localStorage.getItem('kids_age_tier') || 'Explorers';
  });

  const timerRef = useRef(null);

  // Load correct content based on params
  let title = '';
  let contentData = null;
  let textToSpeak = '';

  if (type === 'prophet') {
    contentData = kidsDb.prophetStories.find(story => story.id === id);
    title = contentData ? contentData.title : 'Prophet Story';
    textToSpeak = contentData ? contentData.storyText : '';
  } else if (type === 'quran') {
    contentData = kidsDb.quranModules.find(surah => surah.surahId === id);
    title = contentData ? `Surah ${contentData.name}` : 'Surah Reader';
  } else if (type === 'hadith') {
    contentData = kidsDb.hadithModules;
    title = 'Hadith of the Day';
  } else if (type === 'scenario') {
    contentData = kidsDb.modernScenarios;
    title = 'Akhlaq Dilemmas';
  } else if (type === 'node') {
    // Board Game Path Lessons
    const nodeLessons = {
      family: {
        title: 'Respecting Parents & Siblings',
        desc: 'Prophet Muhammad (PBUH) taught us that our parents, especially our mothers, deserve the highest love and respect! We should help them clean, speak to them softly, and smile at them. Our siblings are our best friends given by Allah; we must share our treats and avoid fighting with them.',
        moral: 'Say "JazakAllah Khair" (May Allah reward you) to Mom and Dad today!',
        badge: 'Family Hero 💖',
        icon: Heart,
        bg: 'from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20',
        border: 'border-pink-200 dark:border-pink-900',
        text: 'text-rose-600 dark:text-rose-400'
      },
      sunnah: {
        title: 'Daily Sunnah Habits',
        desc: 'A Sunnah is something beautiful our beloved Prophet (PBUH) did that we should follow to make Allah happy. Before eating, say "Bismillah" and eat with your right hand. Wash your hands properly. When sleeping, dust your bed, lie on your right side, and recite the bedtime prayers.',
        moral: 'Follow the Sunnah of eating and drinking while sitting down!',
        badge: 'Habit Master ⭐',
        icon: Star,
        bg: 'from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20',
        border: 'border-amber-200 dark:border-amber-900',
        text: 'text-amber-600 dark:text-amber-400'
      },
      akhlaq: {
        title: 'Friendship & Kind Words',
        desc: 'Akhlaq means good character! Being honest, sharing, helping others, and greeting people with "Assalamu Alaikum" are parts of good Akhlaq. We should never speak rudely or leave other children lonely. Our words should bring peace.',
        moral: 'Spread Salaam to three people you see today!',
        badge: 'Kindness Captain 🤝',
        icon: Smile,
        bg: 'from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20',
        border: 'border-emerald-200 dark:border-emerald-900',
        text: 'text-emerald-600 dark:text-emerald-400'
      },
      shukr: {
        title: 'Gratitude & Sadaqah',
        desc: 'Shukr means saying "Alhamdulillah" for all the blessings Allah gave us: our eyes, food, house, and loving families. Sadaqah is giving to those in need. It can be sharing your lunch, giving pocket money to the poor, or simply giving a friendly smile!',
        moral: 'Count 5 blessings today and say Alhamdulillah for each!',
        badge: 'Gratitude Champion 🎁',
        icon: Gift,
        bg: 'from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20',
        border: 'border-purple-200 dark:border-purple-900',
        text: 'text-purple-600 dark:text-purple-400'
      }
    };
    contentData = nodeLessons[id];
    title = contentData ? contentData.title : 'Lesson';
    textToSpeak = contentData ? contentData.desc : '';
  }

  // Handle Speech synthesis (Read to me)
  const handleSpeakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.05; // Friendly pitch
      utterance.onend = () => {
        setIsPlaying(false);
        setActiveWordIndex(-1);
        setActiveVerseIndex(-1);
      };
      
      // Try to sync highlighting by splitting text
      const words = text.split(' ');
      let currentWord = 0;
      
      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          setActiveWordIndex(currentWord);
          currentWord++;
        }
      };
      
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    } else {
      alert("Text-to-speech not supported on this browser.");
    }
  };

  const handleStopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveWordIndex(-1);
    setActiveVerseIndex(-1);
  };

  // Quran Word-by-Word highlighting timer simulation
  useEffect(() => {
    if (type === 'quran' && isPlaying && contentData) {
      const allWords = [];
      contentData.verses.forEach((verse, vIdx) => {
        verse.words.forEach((word, wIdx) => {
          allWords.push({
            vIdx,
            wIdx,
            start: word.start + (vIdx * 12), // simple offset
            end: word.end + (vIdx * 12),
            arabic: word.arabic,
            transliteration: word.transliteration
          });
        });
      });

      const totalDuration = allWords[allWords.length - 1].end * 1000;
      const interval = 100; // tick every 100ms
      
      timerRef.current = setInterval(() => {
        setPlaybackTime(prev => {
          const nextTime = prev + 0.1;
          
          // Find matching word
          const match = allWords.find(w => nextTime >= w.start && nextTime <= w.end);
          if (match) {
            setActiveVerseIndex(match.vIdx);
            setActiveWordIndex(match.wIdx);
          } else {
            // Find active verse
            const currentVerse = contentData.verses.find((v, idx) => {
              const start = v.words[0].start + (idx * 12);
              const end = v.words[v.words.length - 1].end + (idx * 12);
              return nextTime >= start && nextTime <= end;
            });
            if (currentVerse) {
              setActiveVerseIndex(contentData.verses.indexOf(currentVerse));
            }
          }

          if (nextTime * 1000 >= totalDuration) {
            clearInterval(timerRef.current);
            setIsPlaying(false);
            setActiveWordIndex(-1);
            setActiveVerseIndex(-1);
            return 0;
          }
          return nextTime;
        });
      }, interval);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isPlaying, type, contentData]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlayToggle = () => {
    if (isPlaying) {
      handleStopSpeech();
    } else {
      if (type === 'quran') {
        setIsPlaying(true);
        setPlaybackTime(0);
        // Quran audio simulation speech
        const arabicText = contentData.verses.map(v => v.arabic).join(' ');
        handleSpeakText(arabicText);
      } else {
        handleSpeakText(textToSpeak);
      }
    }
  };

  const handleQuizAnswer = (qIdx, optIdx) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qIdx]: optIdx
    }));
  };

  const checkQuizAnswers = () => {
    let score = 0;
    contentData.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) {
        score++;
      }
    });

    setQuizScore(score);
    setQuizCompleted(true);

    if (score === contentData.quiz.length) {
      // Fire confetti celebration!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      // Save node progress
      saveNodeProgress(id);
    }
  };

  const saveNodeProgress = (nodeId) => {
    const saved = JSON.parse(localStorage.getItem('kids_progress')) || {};
    saved[nodeId] = true;
    localStorage.setItem('kids_progress', JSON.stringify(saved));
  };

  const markNodeComplete = () => {
    saveNodeProgress(id);
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.6 }
    });
    // Add success popup
    alert(`MashaAllah! You completed this lesson and earned the: ${contentData.badge || 'Learner Badge'}! 🏆`);
    navigate('/kids');
  };

  const handleHadithChallenge = (hadithId) => {
    saveNodeProgress(hadithId);
    confetti({
      particleCount: 80,
      spread: 50,
      colors: ['#fbbf24', '#f59e0b', '#34d399']
    });
    alert("MashaAllah! Challenge accepted and completed! 🌟");
  };

  const handleScenarioSelection = (scenarioId, opt) => {
    setSelectedAnswers(prev => ({ ...prev, [scenarioId]: opt.text }));
    if (opt.isCorrect) {
      saveNodeProgress(scenarioId);
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.7 }
      });
      alert(`MashaAllah! ${opt.feedback}`);
    } else {
      alert(`Oops! ${opt.feedback} Try again!`);
    }
  };

  if (!contentData) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-sky-50 text-slate-800">
        <h2 className="text-xl font-bold">Content Not Found</h2>
        <button onClick={() => navigate('/kids')} className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-xl">Back to Kids Academy</button>
      </div>
    );
  }

  // Render specific styles based on age
  const seedlingClass = ageTier === 'Seedlings' ? 'text-xl md:text-2xl leading-loose font-extrabold' : 'text-sm md:text-base leading-relaxed';

  return (
    <div className={`min-h-screen pb-24 ${isDark ? 'bg-indigo-950 text-white' : 'bg-sky-50 text-slate-800'} transition-colors duration-300`}>
      {/* HEADER NAVIGATION */}
      <div className="p-4 flex items-center justify-between z-20 relative bg-white/10 dark:bg-black/10 backdrop-blur-md border-b border-black/5 dark:border-white/5">
        <button
          onClick={() => { handleStopSpeech(); navigate('/kids'); }}
          className="flex items-center gap-1.5 text-xs font-black bg-white/20 dark:bg-white/10 px-3.5 py-2 rounded-2xl transition-transform active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" /> Exit Portal
        </button>
        <span className="text-sm font-black truncate max-w-[150px]">{title}</span>
        <span className="text-xs font-black px-2.5 py-1 bg-sky-400 text-white rounded-full">{ageTier}</span>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        
        {/* AUDIO CONTROLLER BANNER */}
        {(type === 'prophet' || type === 'quran' || type === 'node') && (
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-indigo-900/60 p-4 rounded-3xl shadow-md border border-black/5 dark:border-white/5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <button
                onClick={handlePlayToggle}
                className={`p-3.5 rounded-2xl ${isPlaying ? 'bg-amber-500' : 'bg-emerald-500'} text-white shadow-md active:scale-95 transition-transform flex items-center justify-center`}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
              </button>
              <div>
                <h4 className="text-xs font-extrabold">{isPlaying ? 'Playing Sound' : 'Read Aloud'}</h4>
                <p className="text-[10px] opacity-75">{isPlaying ? 'Listening to voiceover...' : 'Tap play to listen!'}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold opacity-60">Read to Me</span>
              <button 
                onClick={() => setReadToMe(!readToMe)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${readToMe ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${readToMe ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </motion.div>
        )}

        {/* 1. PROPHET STORIES SECTION */}
        {type === 'prophet' && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-6"
          >
            {/* Story display */}
            <div className="bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-black tracking-wider text-sky-500">The Story</span>
                <span className="text-xs font-extrabold opacity-75">Target: {contentData.targetAge}</span>
              </div>

              {/* Story text with word-level speech highlighting */}
              <p className={`text-slate-800 dark:text-slate-100 font-medium ${seedlingClass}`}>
                {contentData.storyText.split(' ').map((word, idx) => {
                  const isActive = isPlaying && idx === activeWordIndex;
                  return (
                    <span 
                      key={idx} 
                      className={`inline-block mx-0.5 rounded transition-colors ${isActive ? 'bg-amber-300 text-slate-900 font-extrabold scale-105 duration-100 shadow-sm px-0.5' : ''}`}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>

              {/* Audio cues rendered beautifully */}
              <div className="border-t border-black/5 dark:border-white/5 pt-4">
                <h5 className="text-[10px] uppercase font-extrabold text-amber-500 mb-2">Sound Effect cues for Kids:</h5>
                <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/50 rounded-2xl flex flex-wrap gap-2 items-center text-[10px] font-bold text-amber-800 dark:text-amber-300">
                  {contentData.audioScript.split('] ').map((segment, sIdx) => {
                    if (segment.includes('[')) {
                      const parts = segment.split('[');
                      const tag = parts[1].split(']')[0];
                      const icon = segment.split(' ').pop();
                      return (
                        <span key={sIdx} className="px-2.5 py-1 bg-white dark:bg-indigo-950/50 rounded-lg shadow-sm flex items-center gap-1">
                          <span>{icon}</span> {tag}
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>

              {/* Moral */}
              <div className="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 flex gap-3">
                <span className="text-2xl shrink-0">💡</span>
                <div>
                  <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400">Moral of the Story:</h4>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-300 mt-1 leading-snug">{contentData.moral}</p>
                </div>
              </div>
            </div>

            {/* Story quiz */}
            <div className="bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-4">
              <h3 className="text-base font-black flex items-center gap-1.5">
                <Award className="w-5 h-5 text-amber-400" /> Story Quiz challenge!
              </h3>
              
              <div className="space-y-6">
                {contentData.quiz.map((q, qIdx) => (
                  <div key={qIdx} className="space-y-2">
                    <h4 className="text-xs font-black flex items-start gap-1.5 leading-snug">
                      <span className="bg-amber-400 text-slate-900 text-[10px] px-1.5 py-0.5 rounded-md shrink-0">Q{qIdx+1}</span>
                      <span>{q.question}</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selectedAnswers[qIdx] === optIdx;
                        const isCorrect = q.answer === optIdx;
                        let btnStyle = 'border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5';
                        
                        if (quizCompleted) {
                          if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
                          else if (isSelected) btnStyle = 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400';
                        } else if (isSelected) {
                          btnStyle = 'border-sky-400 bg-sky-400/15';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={quizCompleted}
                            onClick={() => handleHadithChallenge && handleQuizAnswer(qIdx, optIdx)}
                            className={`p-3 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {quizCompleted && isCorrect && <CheckCircle size={16} className="text-emerald-500" />}
                            {quizCompleted && isSelected && !isCorrect && <XCircle size={16} className="text-rose-500" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {!quizCompleted ? (
                <button
                  onClick={checkQuizAnswers}
                  disabled={Object.keys(selectedAnswers).length < contentData.quiz.length}
                  className="w-full py-3 bg-gradient-to-r from-emerald-400 to-sky-400 text-white font-black rounded-2xl hover:scale-105 active:scale-95 disabled:opacity-50 transition-transform text-xs shadow-md border-b-4 border-sky-600 mt-2"
                >
                  Submit My Answers! 🌟
                </button>
              ) : (
                <div className="text-center pt-2">
                  <h4 className="text-sm font-black text-slate-800 dark:text-white">
                    Score: {quizScore} / {contentData.quiz.length}
                  </h4>
                  <p className="text-[10px] opacity-75 mt-1 font-semibold">
                    {quizScore === contentData.quiz.length ? 'Perfect Score! MashaAllah! 🎉' : 'Review the story and try again!'}
                  </p>
                  <button 
                    onClick={() => { setSelectedAnswers({}); setQuizCompleted(false); setQuizScore(null); }}
                    className="mt-3 px-4 py-2 bg-slate-200 dark:bg-indigo-800 rounded-xl text-xs font-extrabold hover:opacity-90 transition-all"
                  >
                    Reset Quiz
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 2. QURAN MODULES SECTION */}
        {type === 'quran' && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-6"
          >
            <div className="text-center">
              <span className="text-3xl">📖</span>
              <h2 className="text-xl font-black mt-2 text-emerald-600 dark:text-emerald-400">{contentData.name}</h2>
              <p className="text-xs opacity-75 font-semibold mt-0.5">{contentData.englishName}</p>
              <p className="text-[10px] opacity-75 italic max-w-xs mx-auto mt-2 leading-relaxed">{contentData.description}</p>
            </div>

            <div className="space-y-6 border-t border-black/5 dark:border-white/5 pt-6 text-right">
              {contentData.verses.map((verse, vIdx) => {
                const isVerseActive = isPlaying && vIdx === activeVerseIndex;
                
                return (
                  <div 
                    key={verse.number} 
                    className={`p-4 rounded-2xl transition-all space-y-3 ${isVerseActive ? 'bg-emerald-50 dark:bg-emerald-950/20 ring-2 ring-emerald-400' : ''}`}
                  >
                    {/* Verse Arabic text with Word highlighting */}
                    <div className="text-2xl md:text-3xl leading-loose font-semibold font-arabic tracking-wide flex flex-row-reverse flex-wrap gap-x-2 gap-y-3 justify-start">
                      {verse.words.map((word, wIdx) => {
                        const isWordActive = isVerseActive && wIdx === activeWordIndex;
                        return (
                          <span 
                            key={wIdx}
                            onClick={() => handleSpeakText(word.arabic)}
                            className={`cursor-pointer rounded transition-colors px-1 ${isWordActive ? 'bg-amber-300 dark:bg-amber-500 text-slate-900 font-extrabold scale-110 shadow-sm duration-100' : 'hover:bg-slate-100 dark:hover:bg-indigo-800'}`}
                            title={word.transliteration}
                          >
                            {word.arabic}
                          </span>
                        );
                      })}
                      <span className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full w-6 h-6 inline-flex items-center justify-center shrink-0 font-bold select-none self-center">
                        {verse.number}
                      </span>
                    </div>

                    {/* Transliteration and English translation */}
                    <div className="text-left space-y-1 select-none">
                      <p className="text-[10px] font-bold text-slate-500 dark:text-indigo-200">
                        {verse.transliteration}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        {verse.translation}
                      </p>
                    </div>

                    {/* Word-by-word mini-meanings list */}
                    <div className="text-left border-t border-dashed border-black/5 dark:border-white/5 pt-2 flex flex-wrap gap-1.5 justify-start">
                      {verse.words.map((word, wIdx) => (
                        <div key={wIdx} className="bg-slate-100 dark:bg-indigo-900/60 p-1.5 rounded-lg text-[9px] font-bold border border-black/5 dark:border-white/5">
                          <span className="text-emerald-600 dark:text-emerald-400 font-arabic font-bold block text-right">{word.arabic}</span>
                          <span className="opacity-60 block mt-0.5">{word.transliteration}</span>
                          <span className="text-slate-700 dark:text-slate-200 block font-black">{word.translation}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <button 
              onClick={() => { saveNodeProgress(`quran-${id}`); confetti(); alert("MashaAllah! You read this Surah and earned a star! ⭐"); navigate('/kids'); }}
              className="w-full py-3 bg-emerald-500 text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-transform text-xs shadow-md border-b-4 border-emerald-700 mt-4"
            >
              Mark Surah Completed! 🎉
            </button>
          </motion.div>
        )}

        {/* 3. HADITH MODULES SECTION */}
        {type === 'hadith' && (
          <div className="space-y-6">
            {contentData.map((hadith) => (
              <motion.div 
                key={hadith.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-3">
                  <span className="text-[10px] font-black uppercase text-amber-500">Prophetic Hadith</span>
                  <span className="text-[9px] font-bold opacity-60">{hadith.source}</span>
                </div>

                <div className="text-right">
                  <p className="text-xl md:text-2xl font-arabic font-semibold leading-loose text-emerald-600 dark:text-emerald-400">
                    {hadith.hadithText}
                  </p>
                </div>

                <div className="space-y-2 text-left">
                  <p className="text-[10px] font-bold text-slate-500 dark:text-indigo-200">
                    {hadith.transliteration}
                  </p>
                  <p className="text-xs font-black text-slate-800 dark:text-white leading-relaxed">
                    "{hadith.translation}"
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                    {hadith.lesson}
                  </p>
                </div>

                {/* Practical action challenge step */}
                <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-2xl border border-amber-100 dark:border-amber-900/50 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🏃</span>
                    <h4 className="text-xs font-black text-amber-800 dark:text-amber-400">Daily Challenge:</h4>
                  </div>
                  <p className="text-xs text-amber-600 dark:text-amber-300 font-bold leading-snug">{hadith.actionStep}</p>
                  
                  <button 
                    onClick={() => handleHadithChallenge(hadith.id)}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl text-xs transition-transform active:scale-95 shadow-sm"
                  >
                    Challenge Completed! 👍
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 4. MODERN SCENARIOS SECTION */}
        {type === 'scenario' && (
          <div className="space-y-6">
            {contentData.map((scenario) => (
              <motion.div 
                key={scenario.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-3">
                  <span className="text-[10px] font-black uppercase text-purple-500">Ethical Dilemma</span>
                  <span className="text-[10px] font-bold opacity-60">Akhlaq Helper</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-black text-purple-600 dark:text-purple-400">{scenario.title}</h3>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    {scenario.description}
                  </p>
                </div>

                {/* Options choices */}
                <div className="space-y-2 pt-2">
                  {scenario.options.map((opt, oIdx) => {
                    const isSelected = selectedAnswers[scenario.id] === opt.text;
                    let borderClass = 'border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5';
                    
                    if (isSelected) {
                      borderClass = opt.isCorrect 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                        : 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400';
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleScenarioSelection(scenario.id, opt)}
                        className={`w-full p-4 rounded-2xl border text-left text-xs font-bold leading-snug transition-all flex items-start justify-between gap-3 ${borderClass}`}
                      >
                        <span>{opt.text}</span>
                        {isSelected && opt.isCorrect && <CheckCircle size={16} className="text-emerald-500 shrink-0 mt-0.5" />}
                        {isSelected && !opt.isCorrect && <XCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 5. BOARD GAME LESSONS SECTION */}
        {type === 'node' && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`bg-white dark:bg-indigo-900/40 p-6 rounded-3xl shadow-lg border border-black/5 dark:border-white/5 space-y-6`}
          >
            <div className="text-center space-y-2">
              <div className={`p-4 bg-white/20 dark:bg-black/25 w-16 h-16 rounded-full inline-flex items-center justify-center border-4 border-white dark:border-indigo-950 shadow-md ${contentData.text}`}>
                {React.createElement(contentData.icon, { className: "w-8 h-8" })}
              </div>
              <h2 className="text-lg font-black">{contentData.title}</h2>
              <span className="text-[10px] font-bold px-3 py-1 bg-emerald-400 text-white rounded-full uppercase tracking-wider">
                Active Lesson
              </span>
            </div>

            {/* Lesson text with highlighting */}
            <p className={`text-slate-800 dark:text-slate-100 font-medium leading-loose ${seedlingClass} border-t border-black/5 dark:border-white/5 pt-4`}>
              {contentData.desc.split(' ').map((word, idx) => {
                const isActive = isPlaying && idx === activeWordIndex;
                return (
                  <span 
                    key={idx} 
                    className={`inline-block mx-0.5 rounded transition-colors ${isActive ? 'bg-amber-300 text-slate-900 font-extrabold scale-105 duration-100 shadow-sm px-0.5' : ''}`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            {/* Practical goal */}
            <div className="bg-sky-50 dark:bg-indigo-950/40 p-4 rounded-2xl border border-sky-100 dark:border-indigo-900/50 flex gap-3 items-start">
              <span className="text-2xl shrink-0">🎯</span>
              <div>
                <h4 className="text-xs font-black text-sky-700 dark:text-sky-300">Action Step Challenge:</h4>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-1 leading-snug">{contentData.moral}</p>
              </div>
            </div>

            {/* Big Finish Button */}
            <button 
              onClick={markNodeComplete}
              className="w-full py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-transform text-xs shadow-md border-b-4 border-emerald-700"
            >
              Complete Challenge & Claim Badge! 🏆
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default KidsContentReader;
