import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { Shield, CheckCircle2, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';

export const SexualMedicine: React.FC = () => {
  const { language } = useLanguage();
  const sx = PAGES_TRANSLATIONS[language].sexual;
  const sxTa = PAGES_TRANSLATIONS.ta.sexual;

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.sexual.metaTitle}
        description={PAGES_TRANSLATIONS.en.sexual.metaDesc}
        taTitle={sxTa.metaTitle}
        taDescription={sxTa.metaDesc}
        canonicalPath="/sexual-medicine"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: sx.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-[#1538B8] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Shield className="w-4 h-4" />
              <span>{sx.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {sx.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {sx.subtitle}
            </p>
          </div>

          {/* Confidential Notice Card with Image */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-blue-100 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1538B8] flex items-center justify-center flex-shrink-0 font-bold">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#1538B8]">
                    {sx.confidentialTitle}
                  </h2>
                </div>
                <p className="text-slate-600 text-base leading-relaxed">
                  {sx.confidentialP1Prefix} <strong>{sx.confidentialHospital}</strong>{sx.confidentialP1Suffix}
                </p>
                <div className="p-3 bg-blue-50 rounded-xl text-xs font-semibold text-[#1538B8] border-l-4 border-[#1538B8]">
                  {sx.confidentialNote}
                </div>
              </div>

              <div className="lg:col-span-5 h-64 lg:h-full min-h-[260px] relative overflow-hidden group">
                <img
                  src="/images/sexual-medicine.jpg"
                  alt={sx.imgAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">{sx.imgBadge}</span>
                  <p className="text-xs font-semibold text-white">{sx.imgCaption}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Medical Topics Grid */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-12 space-y-10">
            <div>
              <h2 className="text-2xl font-extrabold text-[#1538B8] mb-4">
                {sx.concernsTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sx.concerns.map((concern, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#B51B83] flex-shrink-0" />
                    <span className="text-xs font-bold text-slate-800">{concern}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep Breakdown of ED & Evaluation */}
            <div className="border-t border-slate-200 pt-8 space-y-6">
              <h3 className="text-xl font-bold text-[#1538B8]">
                {sx.edTitle}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {sx.edDescPrefix} <strong>{sx.edDescBold}</strong> {sx.edDescSuffix}
              </p>

              <div className="p-5 bg-blue-50/70 rounded-2xl border border-blue-200 text-xs text-slate-700 space-y-2">
                <strong className="text-[#1538B8] font-bold block text-sm">{sx.cyclingTitle}</strong>
                {sx.cyclingDesc}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
