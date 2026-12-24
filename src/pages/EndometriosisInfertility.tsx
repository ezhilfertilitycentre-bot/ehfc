import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { Stethoscope, CheckCircle2, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';

export const EndometriosisInfertility: React.FC = () => {
  const { language } = useLanguage();
  const en = PAGES_TRANSLATIONS[language].endometriosis;
  const enTa = PAGES_TRANSLATIONS.ta.endometriosis;

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.endometriosis.metaTitle}
        description={PAGES_TRANSLATIONS.en.endometriosis.metaDesc}
        taTitle={enTa.metaTitle}
        taDescription={enTa.metaDesc}
        canonicalPath="/endometriosis-infertility"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: en.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Stethoscope className="w-4 h-4" />
              <span>{en.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {en.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {en.subtitle}
            </p>
          </div>

          {/* Detailed Content Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-12 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1538B8]">
                  {en.whatIsTitle}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  {en.whatIsP1}
                </p>
                <p className="text-slate-600 text-base leading-relaxed">
                  {en.whatIsP2Prefix} <strong>{en.whatIsP2Bold}</strong>
                </p>
              </div>

              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-pink-200 group">
                <img
                  src="/images/gynaecology-consult.jpg"
                  alt={en.imgAlt}
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                  <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">{en.imgBadge}</span>
                  <p className="text-xs font-semibold text-white">{en.imgCaption}</p>
                </div>
              </div>
            </div>

            {/* Impact on Fertility */}
            <div className="bg-pink-50/70 p-6 rounded-2xl border border-pink-200">
              <h3 className="text-xl font-bold text-[#B51B83] mb-2 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                <span>{en.impactTitle}</span>
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                {en.impactP1}
              </p>
              <p className="text-slate-700 text-sm leading-relaxed">
                {en.impactP2}
              </p>
            </div>

            {/* Diagnosis & Treatment Approaches */}
            <div>
              <h3 className="text-xl font-bold text-[#1538B8] mb-4">
                {en.diagnosisTitle}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {en.diagnosisIntro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {en.diagnosisItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#B51B83] flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-700">
                      <strong className="block text-slate-900 font-bold">{item.title}</strong>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
