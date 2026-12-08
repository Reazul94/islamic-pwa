import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, CheckCircle2, Circle } from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';

const HAJJ_UMRAH_STEPS = [
  {
    id: 'ihram',
    titleEn: '1. Ihram & Miqat Intention',
    titleBn: '১. ইহরাম ও মীকাত থেকে নিয়ত',
    descEn: 'Perform Ghusl, wear Ihram garments, and make Niyyah at the Miqat followed by Talbiyah.',
    descBn: 'গোসল করে ইহরামের কাপড় পরিধান করুন এবং মীকাত থেকে নিয়ত করে তালবিয়া পাঠ শুরু করুন।',
  },
  {
    id: 'tawaf',
    titleEn: '2. Tawaf around the Kaaba (7 Circuits)',
    titleBn: '২. কাবা শরীফ তাওয়াফ (৭ চক্কর)',
    descEn: 'Begin at Hajar al-Aswad, keep the Kaaba on your left, and complete 7 circuits with Dua and Dhikr.',
    descBn: 'হাজরে আসওয়াদ থেকে শুরু করে কাবাকে বামে রেখে ৭ চক্কর তাওয়াফ সম্পন্ন করুন।',
  },
  {
    id: 'sai',
    titleEn: "3. Sa'i between Safa and Marwah",
    titleBn: '৩. সাফা ও মারওয়ার মাঝে সাঈ',
    descEn: 'Walk 7 laps starting at Safa and ending at Marwah, remembering Hajar (AS).',
    descBn: 'সাফা থেকে শুরু করে মারওয়ায় ৭ বার সাঈ সম্পন্ন করুন।',
  },
  {
    id: 'halq',
    titleEn: '4. Halq or Taqsir (Shaving/Trimming Hair)',
    titleBn: '৪. হলক বা কসর (মাথা মুণ্ডন বা চুল ছাঁটা)',
    descEn: 'Men shave or trim hair evenly; women trim a fingertip length. This completes Umrah.',
    descBn: 'পুরুষেরা মাথা মুণ্ডন বা চুল ছোট করবেন এবং নারীরা আঙুলের এক কর পরিমাণ চুল কাটবেন।',
  },
  {
    id: 'arafat',
    titleEn: '5. Day of Arafah & Muzdalifah (Hajj)',
    titleBn: '৫. আরাফাহ ও মুযদালিফায় অবস্থান (হজ)',
    descEn: 'Stand in Arafah on 9th Dhu al-Hijjah making sincere Dua, then proceed to Muzdalifah after sunset.',
    descBn: '৯ জিলহজ আরাফাতের ময়দানে অবস্থান ও দোয়া, সূর্যাস্তের পর মুযদালিফায় গমন।',
  },
  {
    id: 'jamarat',
    titleEn: '6. Rami (Jamarat), Qurbani & Tawaf al-Ifadah',
    titleBn: '৬. জামারায় কঙ্কর নিক্ষেপ, কুরবানি ও তাওয়াফে ইফাদা',
    descEn: 'Perform Rami at Jamarat al-Aqabah on 10th Dhu al-Hijjah, offer sacrifice, shave/trim, and perform Tawaf al-Ifadah.',
    descBn: '১০ জিলহজ বড় জামারায় কঙ্কর নিক্ষেপ, কুরবানি, হলক/কসর এবং তাওয়াফে ইফাদা আদায় করুন।',
  },
];

export default function HajjUmrahPage() {
  const navigate = useNavigate();
  const { language } = useSettingsStore();
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hajj_umrah_steps') || '{}');
    } catch {
      return {};
    }
  });

  const toggleStep = (id) => {
    const next = { ...completed, [id]: !completed[id] };
    setCompleted(next);
    localStorage.setItem('hajj_umrah_steps', JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text pb-12">
      <header className="sticky top-0 z-30 bg-theme-card/90 backdrop-blur-md border-b border-theme-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-theme-secondary">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-base font-extrabold flex items-center gap-2">
            <Compass size={18} className="text-theme-primary" />
            {language === 'en' ? 'Hajj & Umrah Step-by-Step Guide' : 'হজ ও উমরাহ গাইড'}
          </h1>
          <p className="text-[11px] text-theme-secondary">
            {language === 'en' ? 'Offline interactive pilgrimage checklist' : 'অফলাইন হজ ও উমরাহ চেকলিস্ট'}
          </p>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <div className="bg-theme-primary-light border border-theme-border rounded-3xl p-4 text-xs text-theme-text">
          <p className="font-bold">
            {language === 'en' ? 'Talbiyah:' : 'তালবিয়া:'}
          </p>
          <p className="text-base text-right text-theme-primary mt-1" style={{ fontFamily: 'Amiri, serif', direction: 'rtl' }}>
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ
          </p>
        </div>

        {HAJJ_UMRAH_STEPS.map((step) => {
          const isDone = !!completed[step.id];
          return (
            <div
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className="bg-theme-card border border-theme-border rounded-3xl p-4 flex items-start gap-3 cursor-pointer hover:border-theme-primary transition-all"
            >
              <div className="mt-0.5 text-theme-primary">
                {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} />}
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold">{language === 'en' ? step.titleEn : step.titleBn}</h2>
                <p className="text-xs text-theme-secondary leading-relaxed">
                  {language === 'en' ? step.descEn : step.descBn}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
