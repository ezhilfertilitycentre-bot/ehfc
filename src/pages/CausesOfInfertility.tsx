import React from 'react';
import { Link } from 'react-router-dom';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { HelpCircle, User, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';

export const CausesOfInfertility: React.FC = () => {
  const { language } = useLanguage();
  const ci = PAGES_TRANSLATIONS[language].causes;
  const ciTa = PAGES_TRANSLATIONS.ta.causes;

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.causes.metaTitle}
        description={PAGES_TRANSLATIONS.en.causes.metaDesc}
        taTitle={ciTa.metaTitle}
        taDescription={ciTa.metaDesc}
        canonicalPath="/causes-of-infertility"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: ci.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>{ci.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {ci.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {ci.subtitle}
            </p>
          </div>

          {/* Intro Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-pink-100 mb-12">
            <h2 className="text-2xl font-bold text-[#1538B8] mb-3">
              {ci.introTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {ci.introP1} <strong>{ci.introHospital}</strong>{ci.introP2}
            </p>
          </div>

          {/* Female Causes Section */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-12">
            <div className="flex items-center gap-3 border-b border-pink-200 pb-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-[#B51B83] flex items-center justify-center font-bold">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#B51B83]">
                  {ci.femaleTitle}
                </h2>
                <p className="text-xs text-slate-500">{ci.femaleSubtitle}</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Ovulatory Dysfunction */}
              <div className="p-6 bg-pink-50/50 rounded-2xl border border-pink-100">
                <h3 className="text-xl font-bold text-[#1538B8] mb-2">{ci.ovulatoryTitle}</h3>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">
                  {ci.ovulatoryDesc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                  {ci.ovulatoryFactors.map((factor, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B51B83] flex-shrink-0" /> {factor}
                    </li>
                  ))}
                </ul>
              </div>

              {/* PCOS */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="text-xl font-bold text-[#1538B8] mb-2">{ci.pcosTitle}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ci.pcosDesc}
                </p>
              </div>

              {/* Ovarian Reserve & Age */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="text-xl font-bold text-[#1538B8] mb-2">{ci.ovarianTitle}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ci.ovarianDesc}
                </p>
              </div>

              {/* Thyroid & Prolactin */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="text-xl font-bold text-[#1538B8] mb-2">{ci.thyroidTitle}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ci.thyroidDesc}
                </p>
              </div>

              {/* Endometriosis */}
              <div className="p-6 bg-pink-50/50 rounded-2xl border border-pink-100">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-[#1538B8] mb-2">{ci.endoTitle}</h3>
                    <p className="text-slate-700 text-sm leading-relaxed mb-3">
                      {ci.endoDesc}
                    </p>
                  </div>
                </div>
                <Link to="/endometriosis-infertility" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B51B83] hover:underline uppercase tracking-wider">
                  <span>{ci.endoLink}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Male Causes Section */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-12">
            <div className="flex items-center gap-3 border-b border-blue-200 pb-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#1538B8] flex items-center justify-center font-bold">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1538B8]">
                  {ci.maleTitle}
                </h2>
                <p className="text-xs text-slate-500">{ci.maleSubtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ci.maleFactors.map((factor, idx) => (
                <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-[#1538B8] text-base mb-1">{factor.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {factor.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Joint Factors & Unexplained Infertility */}
          <div className="bg-gradient-to-br from-pink-50 via-white to-blue-50 rounded-3xl p-8 sm:p-10 border border-pink-200 shadow-md mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-[#1538B8] flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-[#B51B83]" />
                  <span>{ci.bothTitle}</span>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ci.bothDesc}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1538B8] flex items-center gap-2 mb-2">
                  <HelpCircle className="w-5 h-5 text-[#B51B83]" />
                  <span>{ci.unexplainedTitle}</span>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {ci.unexplainedDesc}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
