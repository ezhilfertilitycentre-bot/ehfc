import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  className = ''
}) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 shadow-2xs ${className}`}
      role="group"
      aria-label="Language switcher — English or Tamil"
    >
      <Globe className={`text-[#1538B8] flex-shrink-0 ${compact ? 'w-3.5 h-3.5 mx-1' : 'w-3.5 h-3.5 mx-1.5'}`} aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label="Switch website language to English"
        className={`${
          compact ? 'px-1.5 py-1 text-[11px]' : 'px-2 py-1 text-xs'
        } rounded-md font-extrabold transition-all cursor-pointer ${
          language === 'en'
            ? 'bg-[#1538B8] text-white shadow-xs'
            : 'text-slate-600 hover:text-[#1538B8]'
        }`}
      >
        EN
      </button>
      <span className="text-slate-300 text-xs select-none px-0.5" aria-hidden="true">|</span>
      <button
        type="button"
        onClick={() => setLanguage('ta')}
        aria-pressed={language === 'ta'}
        aria-label="இணையதள மொழியைத் தமிழுக்கு மாற்றவும்"
        className={`${
          compact ? 'px-1.5 py-1 text-[11px]' : 'px-2 py-1 text-xs'
        } rounded-md font-extrabold transition-all cursor-pointer ${
          language === 'ta'
            ? 'bg-[#B51B83] text-white shadow-xs'
            : 'text-slate-600 hover:text-[#B51B83]'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
};

export default LanguageSwitcher;
