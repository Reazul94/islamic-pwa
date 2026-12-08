import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, HandMetal, Moon, Navigation, Shield, Compass, BookOpen } from 'lucide-react';

const AmalTab = () => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'tracker', title: 'Daily Salat Tracker', icon: CheckCircle2, desc: 'Log prayers & view consistency charts', action: () => navigate('/tracker') },
    { id: 'tasbih', title: 'Digital Tasbih', icon: HandMetal, desc: 'Offline count clicker with target vibration', action: () => navigate('/tasbih') },
    { id: 'hisnul', title: 'Hisnul Muslim', icon: Shield, desc: 'Complete Fortress of the Muslim Azkar', action: () => navigate('/hisnul-muslim') },
    { id: 'duas', title: 'Dua Explorer', icon: BookOpen, desc: 'Daily Dua & Azkar explorer with references', action: () => navigate('/duas') },
    { id: 'ramadan', title: 'Ramadan Manager', icon: Moon, desc: 'Suhoor, Iftar & 30-day fasting tracker', action: () => navigate('/ramadan') },
    { id: 'hajj', title: 'Hajj & Umrah Guide', icon: Compass, desc: 'Step-by-step pilgrimage guide & checklist', action: () => navigate('/hajj') },
    { id: 'mushaf', title: 'Mushaf', icon: Navigation, desc: 'Physical Quran page reading layout', action: () => navigate('/mushaf') }
  ];

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id} 
              onClick={item.action}
              className="bg-theme-card p-5 rounded-3xl shadow-sm border border-theme-border flex flex-col items-center justify-center text-center hover:shadow-lg hover:-translate-y-0.5 cursor-pointer hover:border-theme-primary transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-theme-primary-light text-theme-primary rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-sm text-theme-text">{item.title}</h3>
              <p className="text-[11px] text-theme-secondary mt-1 leading-snug">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AmalTab;
