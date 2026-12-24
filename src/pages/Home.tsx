import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Award, Users, Activity, Sparkles, Phone, ArrowRight, CheckCircle2, Clock, MapPin, Building, ChevronRight } from 'lucide-react';
import { MetaTags } from '../components/MetaTags';
import { ServiceCard } from '../components/ServiceCard';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';
import { UI_TEXT } from '../i18n/uiTranslations';
import { useLocalizedHomeServices, useLocalizedHospitalData } from '../i18n/servicesDataTa';

export const Home: React.FC = () => {
  const { language } = useLanguage();
  const h = PAGES_TRANSLATIONS[language].home;
  const hTa = PAGES_TRANSLATIONS.ta.home;
  const c = UI_TEXT[language].common;
  const services = useLocalizedHomeServices();
  const { achievements } = useLocalizedHospitalData();

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.home.metaTitle}
        description={PAGES_TRANSLATIONS.en.home.metaDesc}
        taTitle={hTa.metaTitle}
        taDescription={hTa.metaDesc}
        canonicalPath="/"
      />

      {/* Full-Width Hero Background Section */}
      <section className="relative overflow-hidden py-4 sm:py-6 lg:py-7 min-h-[calc(100svh-215px)] 2xl:min-h-[calc(100svh-195px)] lg:max-h-[680px] flex items-center border-b border-pink-100">
        {/* Full-width Background Image with Responsive Crop */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/fertility-hero.jpg"
            alt={h.heroImgAlt}
            className="w-full h-full object-cover object-[center_30%] sm:object-[center_25%]"
          />
          {/* Subtle multi-gradient overlay for pristine text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 sm:via-white/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-white/40 sm:hidden" />
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-3xl space-y-2.5 sm:space-y-3 lg:space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-pink-100/90 backdrop-blur-sm border border-pink-200 text-[#B51B83] px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B51B83]" />
              <span>{h.heroBadge}</span>
            </div>

            <h1
              className={`font-black text-[#1538B8] tracking-tight drop-shadow-xs ${
                language === 'ta'
                  ? 'text-[21px] min-[390px]:text-[24px] sm:text-4xl lg:text-[42px] xl:text-[46px] leading-[1.32] sm:leading-[1.2] lg:leading-[1.15]'
                  : 'text-[26px] sm:text-4xl lg:text-[42px] xl:text-[46px] leading-[1.08]'
              }`}
            >
              {h.heroTitleLine1}<br />
              <span className="text-[#B51B83]">{h.heroTitleLine2}</span>
            </h1>

            <p className="text-slate-800 text-[13px] sm:text-base lg:text-[17px] leading-snug sm:leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              {h.heroIntroPrefix ? `${h.heroIntroPrefix} ` : ''}
              <strong className="text-slate-900 font-extrabold">{h.heroIntroHospital}</strong>
              {h.heroIntroSuffix}
            </p>

            <div className="pt-0.5 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-[#B51B83] hover:bg-[#9B146E] text-white px-3 sm:px-7 py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-base shadow-xl hover:shadow-2xl transition-all duration-200 text-center transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                {h.bookAppointment}
              </Link>

              <a
                href={`tel:${HOSPITAL_INFO.actionPhone}`}
                className="w-full sm:w-auto bg-white/95 backdrop-blur-sm border-2 border-[#1538B8] text-[#1538B8] hover:bg-blue-50 px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl font-extrabold text-xs sm:text-base transition-colors flex items-center justify-center gap-1.5 sm:gap-2 shadow-md whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>{c.callPrefix} {HOSPITAL_INFO.actionPhone}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-2.5 sm:pt-3 border-t border-slate-300/70 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left bg-white/80 sm:bg-transparent backdrop-blur-xs p-1.5 sm:p-0 rounded-xl">
                <div className="text-lg sm:text-2xl lg:text-[26px] font-black text-[#1538B8] leading-tight">1998</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-700">{h.establishedJourney}</div>
              </div>
              <div className="text-center lg:text-left border-x border-slate-300/80 px-1.5 sm:px-2 bg-white/80 sm:bg-transparent backdrop-blur-xs p-1.5 sm:p-0 rounded-xl">
                <div className="text-lg sm:text-2xl lg:text-[26px] font-black text-[#B51B83] leading-tight">5,000+</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-700">{h.infertilityCases}</div>
              </div>
              <div className="text-center lg:text-left bg-white/80 sm:bg-transparent backdrop-blur-xs p-1.5 sm:p-0 rounded-xl">
                <div className="text-lg sm:text-2xl lg:text-[26px] font-black text-[#1538B8] leading-tight">24/7</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-700">{h.maternityCare}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Hospital Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1538B8] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <Building className="w-3.5 h-3.5" />
                <span>{h.heritageBadge}</span>
              </div>
              
              <h2
                className={`font-extrabold text-[#1538B8] ${
                  language === 'ta'
                    ? 'text-2xl sm:text-4xl leading-[1.38] sm:leading-tight'
                    : 'text-3xl sm:text-4xl leading-tight'
                }`}
              >
                <span className="font-black text-[#B51B83] bg-pink-100/90 px-3 py-0.5 rounded-xl border border-pink-200/80 inline-block mr-1 mb-1 sm:mb-0 shadow-xs">
                  {h.welcomeWord}
                </span>{' '}
                {h.welcomeRest}
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                {h.overviewP1Prefix ? `${h.overviewP1Prefix} ` : ''}
                <strong className="font-bold text-slate-900">{h.overviewHospital}</strong>
                {h.overviewP1Suffix}
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                {h.overviewP2}
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[#B51B83] font-extrabold text-base hover:text-[#1538B8] transition-colors group"
                >
                  <span>{h.exploreStory}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-pink-100 group">
                <img
                  src="/images/ultrasound-scan.jpg"
                  alt={h.overviewImgAlt}
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">{h.overviewImgBadge}</span>
                  <p className="text-sm sm:text-base font-extrabold text-white mt-1">
                    {h.overviewImgCaption}
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 via-white to-blue-50 p-6 rounded-2xl border border-pink-100 shadow-md space-y-4">
                <h3 className="text-lg font-bold text-[#1538B8] flex items-center gap-2 border-b border-pink-200 pb-2">
                  <ShieldCheck className="w-5 h-5 text-[#B51B83]" />
                  <span>{h.whyChooseTitle}</span>
                </h3>

                <ul className="space-y-3 text-slate-700 text-xs sm:text-sm font-medium">
                  {h.whyChooseItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs ${
                          idx % 2 === 0 ? 'bg-pink-100 text-[#B51B83]' : 'bg-blue-100 text-[#1538B8]'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <strong className="text-slate-900 block font-bold">{item.title}</strong>
                        {item.desc}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Verified Key Services Cards */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold text-[#B51B83] uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full">
              {h.verifiedCareBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1538B8]">
              {h.servicesTitle}
            </h2>
            <p className="text-slate-600 text-base">
              {h.servicesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#1538B8] hover:bg-[#0E2685] text-white px-8 py-3.5 rounded-xl font-extrabold shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <span>{h.viewAllServices}</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Hospital Achievements Counter Section */}
      <section className="py-16 bg-gradient-to-r from-[#1538B8] via-[#0E2685] to-[#B51B83] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-pink-200">
              <Award className="w-4 h-4 text-pink-300" />
              <span>{h.milestonesBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black">
              {h.milestonesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {achievements.slice(0, 4).map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                <div className="text-3xl sm:text-5xl font-black text-pink-300 mb-2">
                  {item.number}
                </div>
                <div className="text-base font-extrabold text-white mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-blue-100 font-medium">
                  {item.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Consultant Overview Section (Approved PDF Info - NO standalone Doctors Page) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold text-[#B51B83] uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full">
              {h.teamBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1538B8]">
              {h.teamTitle}
            </h2>
            <p className="text-slate-600 text-base">
              {h.teamSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {h.teamCards.map((card, idx) => {
              const Icon = idx === 0 ? Users : idx === 1 ? Activity : Heart;
              const isBlue = idx === 1;
              return (
                <div
                  key={idx}
                  className={`bg-slate-50 rounded-2xl p-6 border border-slate-200 ${
                    isBlue ? 'hover:border-blue-200' : 'hover:border-pink-200'
                  } transition-colors`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4 ${
                      isBlue ? 'bg-blue-100 text-[#1538B8]' : 'bg-pink-100 text-[#B51B83]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1538B8] mb-1">{card.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-3">
                    {card.desc}
                  </p>
                  <div className={`text-xs font-semibold ${isBlue ? 'text-[#1538B8]' : 'text-[#B51B83]'}`}>
                    {card.footer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
};
