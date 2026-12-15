import React from 'react';
import { Link } from 'react-router-dom';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight, Stethoscope, HeartHandshake, HeartPulse, Microscope, Shield, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../i18n/uiTranslations';

const ICONS = [Microscope, Stethoscope, HeartHandshake, HeartPulse, Shield];

export const OtherSpecialitiesLegacy: React.FC = () => {
  const { language } = useLanguage();
  const os = UI_TEXT[language].otherSpecialitiesLegacy;
  const osTa = UI_TEXT.ta.otherSpecialitiesLegacy;
  const c = UI_TEXT[language].common;

  return (
    <>
      <MetaTags
        title={UI_TEXT.en.otherSpecialitiesLegacy.metaTitle}
        description={UI_TEXT.en.otherSpecialitiesLegacy.metaDesc}
        taTitle={osTa.metaTitle}
        taDescription={osTa.metaDesc}
        canonicalPath="/services/other-specialities"
      />

      <div className="bg-slate-50/70 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Breadcrumb
            items={[
              { label: c.servicesAndSpecialities, path: '/services' },
              { label: os.breadcrumbLabel }
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl font-black text-[#1538B8] tracking-tight">
              {os.heading}
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              {os.intro}
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B51B83] hover:text-[#1538B8] transition-colors pt-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{os.backLink}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {os.items.map((item, idx) => {
              const Icon = ICONS[idx] || Stethoscope;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="bg-white rounded-3xl p-6 shadow-soft border border-slate-200/80 hover:border-pink-200 hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-pink-50 text-[#B51B83] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B51B83] bg-pink-50 px-3 py-1 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#1538B8] group-hover:text-[#B51B83] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B51B83] group-hover:text-[#1538B8]">
                    <span>{c.exploreServices}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default OtherSpecialitiesLegacy;
