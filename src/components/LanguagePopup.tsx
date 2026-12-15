import React, { useEffect, useRef } from 'react';
import { Globe, CheckCircle2, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const LanguagePopup: React.FC = () => {
  const { hasSelectedLanguage, selectInitialLanguage } = useLanguage();
  const englishBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!hasSelectedLanguage) {
      englishBtnRef.current?.focus();
    }
  }, [hasSelectedLanguage]);

  useEffect(() => {
    if (hasSelectedLanguage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        selectInitialLanguage('en');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasSelectedLanguage, selectInitialLanguage]);

  if (hasSelectedLanguage) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      aria-describedby="language-modal-subtitle"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-pink-100 overflow-hidden">
        {/* Top Brand Gradient Accent */}
        <div className="bg-gradient-to-r from-[#1538B8] via-[#8E176E] to-[#B51B83] px-6 py-5 text-white text-center relative">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center mx-auto mb-3 shadow-sm">
            <Globe className="w-6 h-6 text-pink-200" />
          </div>
          <h2
            id="language-modal-title"
            className="text-lg sm:text-xl font-black tracking-tight leading-snug"
          >
            Welcome to Ezhil Hospital &amp; Fertility Centre
          </h2>
          <p className="text-xs sm:text-sm text-pink-100 font-medium mt-1">
            எழில் மருத்துவமனை &amp; கருத்தரிப்பு மையத்திற்கு வரவேற்கிறோம்
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5">
          <div id="language-modal-subtitle" className="text-center space-y-1">
            <p className="text-base sm:text-lg font-extrabold text-[#1538B8]">
              Choose Your Preferred Language
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              ref={englishBtnRef}
              type="button"
              onClick={() => selectInitialLanguage('en')}
              className="group flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border-2 border-[#1538B8]/25 bg-blue-50/50 hover:bg-[#1538B8] hover:border-[#1538B8] text-[#1538B8] hover:text-white transition-all duration-200 shadow-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1538B8] focus:ring-offset-2 cursor-pointer"
            >
              <span className="text-lg font-black tracking-tight">English</span>
              <span className="text-[11px] font-semibold opacity-80 group-hover:text-blue-100">
                Continue in English
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectInitialLanguage('ta')}
              className="group flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border-2 border-[#B51B83]/25 bg-pink-50/60 hover:bg-[#B51B83] hover:border-[#B51B83] text-[#B51B83] hover:text-white transition-all duration-200 shadow-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:ring-offset-2 cursor-pointer"
            >
              <span className="text-lg font-black tracking-tight">தமிழ்</span>
              <span className="text-[11px] font-semibold opacity-80 group-hover:text-pink-100">
                தமிழில் தொடரவும்
              </span>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-500 text-center">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>You can switch languages anytime from the top navigation bar.</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <HeartHandshake className="w-3.5 h-3.5 text-[#B51B83] flex-shrink-0" />
            <span>Harur, Dharmapuri (DT), Tamil Nadu</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguagePopup;
