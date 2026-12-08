import React from 'react';
import { BookOpen, Activity, HeartHandshake, Grid } from 'lucide-react';
import clsx from 'clsx';
import { useSettingsStore } from '../store/settingsStore';
import { getTranslation } from '@islamic/localization';

const BottomNav = ({ activeTab, setActiveTab }) => {
  const { language } = useSettingsStore();
  const t = getTranslation(language);

  const tabs = [
    { id: 'ilm', label: language === 'bn' ? 'ইলম' : language === 'ar' ? 'العلم' : 'Ilm', icon: BookOpen },
    { id: 'amal', label: language === 'bn' ? 'আমল' : language === 'ar' ? 'العمل' : 'Amal', icon: Activity },
    { id: 'service', label: language === 'bn' ? 'সেবা' : language === 'ar' ? 'الخدمات' : 'Service', icon: HeartHandshake },
    { id: 'other', label: language === 'bn' ? 'অন্যান্য' : language === 'ar' ? 'أدوات' : 'Other', icon: Grid },
  ];

  return (
    <nav className="lg:hidden fixed bottom-3 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="max-w-md mx-auto bg-theme-card/90 backdrop-blur-xl border border-theme-border rounded-2xl shadow-2xl p-1.5 pointer-events-auto flex justify-around items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              title={t[tab.id]}
              className={clsx(
                'flex items-center justify-center gap-2 flex-1 py-2.5 px-3 rounded-xl transition-all duration-200 text-xs font-bold',
                isActive
                  ? 'bg-theme-primary text-white shadow-md'
                  : 'text-theme-secondary hover:text-theme-text hover:bg-theme-secondary/60'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={isActive ? 2.5 : 2} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
