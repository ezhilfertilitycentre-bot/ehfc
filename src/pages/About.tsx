import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { Sparkles, CheckCircle2, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';
import { useLocalizedHospitalData } from '../i18n/servicesDataTa';

export const About: React.FC = () => {
  const { language } = useLanguage();
  const a = PAGES_TRANSLATIONS[language].about;
  const aTa = PAGES_TRANSLATIONS.ta.about;
  const { milestones } = useLocalizedHospitalData();

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.about.metaTitle}
        description={PAGES_TRANSLATIONS.en.about.metaDesc}
        taTitle={aTa.metaTitle}
        taDescription={aTa.metaDesc}
        canonicalPath="/about"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: a.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>{a.establishedBadge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {a.heroTitle}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {a.heroSubtitle}
            </p>
          </div>

          {/* Leadership & Heritage Section */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-pink-100 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-extrabold text-[#B51B83] uppercase tracking-wider">
                  {a.leadershipLabel}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1538B8]">
                  {a.heritageTitle}
                </h2>
                <div className="text-xl font-bold text-[#B51B83]">
                  {a.heritageSubtitle}
                </div>
                <div className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-[#1538B8]">
                  <span className="text-[#B51B83] uppercase tracking-wider">{a.founderLabel}</span>
                  <span className="text-base font-extrabold text-[#1538B8]">{a.founderName}</span>
                </div>
                <p className="text-slate-600 text-base leading-relaxed">
                  {a.heritageP1Prefix}{' '}
                  <strong className="text-slate-900 font-bold">{a.founderName}</strong>{' '}
                  {a.heritageP1Suffix}
                </p>
                <div className="p-4 bg-pink-50 rounded-2xl border-l-4 border-[#B51B83] text-sm text-[#30323A] font-semibold italic">
                  {a.promiseQuote}
                </div>
              </div>

              <div className="lg:col-span-4 relative rounded-2xl overflow-hidden shadow-lg border border-pink-200 group">
                <img
                  src="/images/maternity-care.jpg"
                  alt={a.imgAlt}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="w-10 h-10 rounded-full bg-[#B51B83] text-white flex items-center justify-center font-black text-sm mb-2 shadow-md">
                    EH
                  </div>
                  <h3 className="font-extrabold text-white text-base">{a.imgYearsTitle}</h3>
                  <p className="text-xs text-pink-200 mt-0.5">{a.imgYearsDesc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Historical Timeline Milestones */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#1538B8] mb-2">
                {a.milestonesTitle}
              </h2>
              <p className="text-slate-600 text-sm">
                {a.milestonesSubtitle}
              </p>
            </div>

            <div className="space-y-6 max-w-4xl mx-auto">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-pink-300 transition-all flex flex-col md:flex-row gap-6 items-start">
                  <div className="bg-[#B51B83] text-white px-4 py-2 rounded-xl font-extrabold text-sm flex-shrink-0 shadow-sm">
                    {milestone.year}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-[#1538B8]">{milestone.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Medical & Surgical Services Offered */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 mb-16 space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-extrabold text-[#B51B83] uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full">
                {a.expertiseBadge}
              </span>
              <h2 className="text-3xl font-extrabold text-[#1538B8]">
                {a.expertiseTitle}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {a.expertiseSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {a.expertiseCards.map((card, idx) => (
                <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-[#1538B8] text-lg mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B51B83] flex-shrink-0" />
                    <span>{card.title}</span>
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Looking Towards the Future */}
          <div className="bg-gradient-to-r from-[#1538B8] via-[#0E2685] to-[#B51B83] rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-16">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-pink-200">
                <Compass className="w-4 h-4 text-pink-300" />
                <span>{a.visionBadge}</span>
              </div>
              <h2 className="text-3xl font-extrabold">{a.visionTitle}</h2>
              <p className="text-blue-100 text-base leading-relaxed">
                {a.visionDesc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {a.futureServices.map((srv, idx) => (
                  <div key={idx} className="bg-white/10 p-3 rounded-xl text-center font-bold text-sm">
                    {srv}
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
