import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { Activity, Microscope, CheckCircle2, User, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';

export const FertilityEvaluation: React.FC = () => {
  const { language } = useLanguage();
  const ev = PAGES_TRANSLATIONS[language].evaluation;
  const evTa = PAGES_TRANSLATIONS.ta.evaluation;

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.evaluation.metaTitle}
        description={PAGES_TRANSLATIONS.en.evaluation.metaDesc}
        taTitle={evTa.metaTitle}
        taDescription={evTa.metaDesc}
        canonicalPath="/fertility-evaluation"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: ev.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Activity className="w-4 h-4" />
              <span>{ev.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {ev.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {ev.subtitle}
            </p>
          </div>

          {/* Diagnostic Spotlight Banner with Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-pink-100 mb-10 group">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center bg-white">
              <div className="md:col-span-5 h-56 sm:h-64 md:h-full min-h-[220px] relative overflow-hidden">
                <img
                  src="/images/ultrasound-scan.jpg"
                  alt={ev.imgAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 space-y-3">
                <span className="text-xs font-bold text-[#B51B83] uppercase tracking-wider bg-pink-50 px-3 py-1 rounded-full">
                  {ev.spotlightBadge}
                </span>
                <h2 className="text-2xl font-extrabold text-[#1538B8]">
                  {ev.spotlightTitle}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ev.spotlightDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* Male Evaluation Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
              <div className="flex items-center gap-3 border-b border-blue-200 pb-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[#1538B8] flex items-center justify-center font-bold">
                  <Microscope className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#1538B8]">
                    {ev.maleTitle}
                  </h2>
                  <p className="text-xs text-slate-500">{ev.maleSubtitle}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 border-l-4 border-[#1538B8] pl-3">
                  {ev.semenTitle}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ev.semenDesc}
                </p>

                <ul className="space-y-3 pt-2">
                  {ev.maleTests.map((test, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-blue-50/60 p-3 rounded-xl border border-blue-100">
                      <CheckCircle2 className="w-4 h-4 text-[#1538B8] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 text-sm font-bold block">{test.title}</strong>
                        <span className="text-xs text-slate-600">{test.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Female Evaluation Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
              <div className="flex items-center gap-3 border-b border-pink-200 pb-4">
                <div className="w-10 h-10 rounded-full bg-pink-100 text-[#B51B83] flex items-center justify-center font-bold">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#B51B83]">
                    {ev.femaleTitle}
                  </h2>
                  <p className="text-xs text-slate-500">{ev.femaleSubtitle}</p>
                </div>
              </div>

              <div className="space-y-3">
                <ul className="space-y-3">
                  {ev.femaleTests.map((test, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-pink-50/60 p-3.5 rounded-xl border border-pink-100">
                      <CheckCircle2 className="w-4 h-4 text-[#B51B83] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 text-sm font-bold block">{test.title}</strong>
                        <span className="text-xs text-slate-600">{test.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* Personalised Fertility Assessment Box */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-pink-100 mb-12">
            <h2 className="text-2xl font-bold text-[#1538B8] mb-3 flex items-center gap-2">
              <Heart className="w-6 h-6 text-[#B51B83]" />
              <span>{ev.personalisedTitle}</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              {ev.personalisedDesc}
            </p>
            <div className="p-4 bg-blue-50 rounded-2xl border-l-4 border-[#1538B8] text-sm text-[#1538B8] font-bold">
              {ev.personalisedQuote}
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
