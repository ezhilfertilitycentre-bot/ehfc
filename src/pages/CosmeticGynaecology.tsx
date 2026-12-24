import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { Smile, CheckCircle2, Heart, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';

export const CosmeticGynaecology: React.FC = () => {
  const { language } = useLanguage();
  const cg = PAGES_TRANSLATIONS[language].cosmetic;
  const cgTa = PAGES_TRANSLATIONS.ta.cosmetic;

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.cosmetic.metaTitle}
        description={PAGES_TRANSLATIONS.en.cosmetic.metaDesc}
        taTitle={cgTa.metaTitle}
        taDescription={cgTa.metaDesc}
        canonicalPath="/cosmetic-gynaecology"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: cg.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Smile className="w-4 h-4" />
              <span>{cg.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {cg.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {cg.subtitle}
            </p>
          </div>

          {/* Main Content Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-12 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1538B8]">
                  {cg.sectionTitle}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  {cg.p1}
                </p>
                <p className="text-slate-600 text-base leading-relaxed">
                  {cg.p2Prefix} <strong>{cg.p2Hospital}</strong>{cg.p2Suffix}
                </p>
              </div>

              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-pink-200 group">
                <img
                  src="/images/gynaecology-consult.jpg"
                  alt={cg.imgAlt}
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                  <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">{cg.imgBadge}</span>
                  <p className="text-xs font-semibold text-white">{cg.imgCaption}</p>
                </div>
              </div>
            </div>

            {/* Conditions We Help Evaluate */}
            <div className="bg-pink-50/60 rounded-2xl p-6 border border-pink-200">
              <h3 className="text-xl font-bold text-[#B51B83] mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                <span>{cg.conditionsTitle}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cg.conditions.map((cond, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-pink-100 flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#B51B83] flex-shrink-0" />
                    <span className="text-xs font-bold text-slate-800">{cond}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Treatment Options */}
            <div>
              <h3 className="text-xl font-bold text-[#1538B8] mb-3">
                {cg.treatmentsTitle}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {cg.treatmentsDesc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {cg.treatments.map((tr, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                    <div className="font-bold text-[#1538B8] text-sm mb-1">{tr.title}</div>
                    <div className="text-xs text-slate-500">{tr.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Respectful Environment Guarantee */}
            <div className="bg-blue-50/70 rounded-2xl p-6 border border-blue-200 flex items-start gap-4">
              <Shield className="w-6 h-6 text-[#1538B8] flex-shrink-0 mt-1" />
              <div>
                <strong className="text-[#1538B8] font-bold block text-base mb-1">{cg.comfortTitle}</strong>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                  {cg.comfortDesc}
                </p>
                <div className="mt-2 text-xs font-bold text-[#B51B83]">
                  {cg.comfortQuote}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
