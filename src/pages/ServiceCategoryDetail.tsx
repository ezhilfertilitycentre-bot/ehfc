import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { getCategoryBySlug } from '../data/servicesData';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../i18n/uiTranslations';
import { SERVICE_CATEGORIES_TA, useLocalizedHospitalData, useLocalizedServiceCategories } from '../i18n/servicesDataTa';
import {
  Sparkles,
  ShieldCheck,
  Heart,
  AlertCircle,
  ArrowRight,
  Baby,
  Microscope,
  Activity,
  HeartPulse,
  Stethoscope,
  Pill,
  Syringe,
  Bed,
  Building2,
  Users,
  Home,
  Phone,
  Clock,
  Check,
  ChevronLeft,
  Calendar,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

interface Props {
  forcedSlug?: string;
}

export const ServiceCategoryDetail: React.FC<Props> = ({ forcedSlug }) => {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const activeSlug = forcedSlug || routeSlug;
  const { language } = useLanguage();
  const c = UI_TEXT[language].common;
  const localizedCategories = useLocalizedServiceCategories();
  const { hospitalInfo } = useLocalizedHospitalData();

  const enCategory = activeSlug ? getCategoryBySlug(activeSlug) : undefined;
  const category = activeSlug
    ? localizedCategories.find((cat) => cat.slug === activeSlug)
    : undefined;

  if (!category || !enCategory) {
    return <Navigate to="/services" replace />;
  }

  const taCat = SERVICE_CATEGORIES_TA[category.slug];

  // Icon mapping
  const renderIcon = (name: string, className = "w-5 h-5") => {
    switch (name) {
      case "Sparkles": return <Sparkles className={className} />;
      case "Heart": return <Heart className={className} />;
      case "Baby": return <Baby className={className} />;
      case "Activity": return <Activity className={className} />;
      case "Users": return <Users className={className} />;
      case "HeartPulse": return <HeartPulse className={className} />;
      case "Microscope": return <Microscope className={className} />;
      case "Building2": return <Building2 className={className} />;
      case "Bed": return <Bed className={className} />;
      case "Pill": return <Pill className={className} />;
      case "Syringe": return <Syringe className={className} />;
      case "Stethoscope": return <Stethoscope className={className} />;
      case "Home": return <Home className={className} />;
      default: return <Activity className={className} />;
    }
  };

  const relatedCategories = category.relatedCategorySlugs
    .map((s) => localizedCategories.find((cat) => cat.slug === s))
    .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));

  return (
    <>
      <MetaTags
        title={`${enCategory.title} - Ezhil Hospital & Fertility Centre`}
        description={`${enCategory.shortDesc} Explore full services, clinical procedures, and specialist consultations at Ezhil Hospital, Dharmapuri.`}
        taTitle={taCat ? `${taCat.title} - எழில் மருத்துவமனை & கருத்தரிப்பு மையம்` : undefined}
        taDescription={
          taCat
            ? `${taCat.shortDesc} தருமபுரி எழில் மருத்துவமனையில் முழுச் சேவைகள் மற்றும் சிறப்பு ஆலோசனைகளை அறியவும்.`
            : undefined
        }
        canonicalPath={`/services/${category.slug}`}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1B61] via-[#1538B8] to-[#B51B83] text-white pt-8 pb-14 sm:pt-10 sm:pb-20 border-b border-pink-200">
        {/* Subtle Decorative Ambient Background */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Integrated In-Hero Breadcrumb */}
          <div className="mb-6 sm:mb-8">
            <Breadcrumb
              variant="dark"
              items={[
                { label: c.servicesAndSpecialities, path: '/services' },
                { label: category.title }
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5 animate-fade-up">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md text-pink-200 font-black text-xs sm:text-sm flex items-center justify-center border border-white/20 shadow-sm">
                  {category.number < 10 ? `0${category.number}` : category.number}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider bg-white/15 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 text-pink-200 shadow-sm">
                  {category.badge}
                </span>
                <span className="text-xs font-semibold text-blue-200 flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{c.dharmapuriTN}</span>
                </span>
              </div>

              <h1
                className={`font-black tracking-tight text-white drop-shadow-md ${
                  language === 'ta'
                    ? 'text-[23px] min-[390px]:text-[26px] sm:text-4xl lg:text-5xl leading-[1.32] sm:leading-tight'
                    : 'text-3xl sm:text-4xl lg:text-5xl leading-tight'
                }`}
              >
                {category.title}
              </h1>

              <p className="text-pink-200 font-semibold text-base sm:text-lg">
                {category.tagline}
              </p>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl">
                {category.shortDesc}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#B51B83] hover:bg-[#9B146E] text-white px-6 py-3 rounded-xl font-extrabold text-sm shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{category.slug === 'home-care' ? c.homeCareEnquiryCta : c.bookDeptAppointment}</span>
                </Link>

                <a
                  href={`tel:${HOSPITAL_INFO.actionPhone}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-pink-300" />
                  <span>{c.callPrefix} {HOSPITAL_INFO.actionPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Showcase Column: Image or Bespoke Healthcare Graphic */}
            <div className="lg:col-span-5">
              {category.image ? (
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/30 h-72 sm:h-80 lg:h-[360px] w-full group">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">
                      {hospitalInfo.name}
                    </span>
                    <span className="text-white font-extrabold text-base sm:text-lg mt-0.5 drop-shadow-sm">
                      {category.title}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/30 h-72 sm:h-80 lg:h-[360px] w-full bg-gradient-to-br from-[#0B1B61]/95 via-[#1538B8]/95 to-[#B51B83]/90 p-6 sm:p-8 flex flex-col justify-between group">
                  {/* Subtle Background Geometric Glow */}
                  <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-pink-400/20 blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-blue-400/20 blur-2xl pointer-events-none" />

                  {/* Top Header of Card */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#1538B8] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {renderIcon(category.iconName, "w-7 h-7")}
                    </div>
                    <span className="text-xs font-bold text-pink-200 uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full border border-white/20">
                      {c.departmentFacility}
                    </span>
                  </div>

                  {/* Middle Feature Highlights */}
                  <div className="relative z-10 space-y-2.5 my-auto">
                    <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                      {category.customVisualTitle || category.title}
                    </h3>

                    {category.customVisualFeatures && category.customVisualFeatures.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {category.customVisualFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2 text-xs text-blue-100 font-medium">
                            <span className="w-4 h-4 rounded-full bg-pink-500/30 text-pink-200 flex items-center justify-center flex-shrink-0 text-[10px]">
                              ✓
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Bottom Strip */}
                  <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-pink-200 font-medium">
                    <span>{c.clinicalWing} {category.number < 10 ? `0${category.number}` : category.number}</span>
                    <span>{c.dharmapuriFacility}</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="bg-slate-50/70 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Quick Back to Directory Link */}
          <div className="flex items-center justify-between">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B51B83] hover:text-[#1538B8] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{c.backToDirectory}</span>
            </Link>
          </div>

          {/* Department Overview */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-soft border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
              <div className="w-8 h-8 rounded-lg bg-pink-100 text-[#B51B83] flex items-center justify-center">
                {renderIcon(category.iconName, "w-4 h-4")}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1538B8]">
                {c.departmentOverview}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-700 text-sm sm:text-base leading-relaxed">
              {category.fullOverview.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {category.verificationNote && (
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 text-amber-900 text-xs sm:text-sm leading-relaxed flex items-start gap-3 mt-4">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">{c.importantClinicalNote}</strong>
                  <span>{category.verificationNote}</span>
                </div>
              </div>
            )}
          </div>

          {/* Speciality Deep Guides Callout */}
          {category.clinicalDetailGuides && category.clinicalDetailGuides.length > 0 && (
            <div className="bg-gradient-to-r from-pink-50 via-white to-blue-50 rounded-3xl p-6 sm:p-8 border-2 border-pink-200/80 shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#B51B83]" />
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1538B8]">
                  {c.exploreGuidesHeading}
                </h3>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm max-w-3xl">
                {c.exploreGuidesDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {category.clinicalDetailGuides.map((guide, gIdx) => (
                  <Link
                    key={gIdx}
                    to={guide.path}
                    className="p-5 bg-white rounded-2xl border border-pink-200 hover:border-[#B51B83] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-1.5 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B51B83] bg-pink-50 px-2.5 py-0.5 rounded-full inline-block">
                        {c.clinicalSpecialityGuide}
                      </span>
                      <h4 className="text-base font-extrabold text-[#1538B8] group-hover:text-[#B51B83] transition-colors flex items-center justify-between">
                        <span>{guide.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#B51B83] group-hover:translate-x-1 transition-transform flex-shrink-0 ml-2" />
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {guide.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#B51B83] inline-flex items-center gap-1 group-hover:underline">
                      <span>{c.readCompleteGuide}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Complete Client Service Offerings Grid */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-extrabold text-[#B51B83] uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full">
                {category.slug === 'home-care' ? c.homeCareScopeBadge : c.departmentOfferingsBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1538B8] mt-2">
                {c.includedServicesHeading}
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                {c.includedServicesSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.services.map((service, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-pink-200 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-pink-100 text-[#B51B83] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {service.name}
                      </h3>
                      {service.note && (
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {service.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {service.isSubjectToConfirmation && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md font-semibold">
                        {c.consultDoctor}
                      </span>
                      <span className="text-slate-400">{c.subjectToSchedule}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Department Infrastructure & Clinical Highlights */}
          {category.clinicalHighlights && category.clinicalHighlights.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1538B8]">
                {c.keyClinicalFacilities}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.clinicalHighlights.map((highlight, hIdx) => (
                  <div
                    key={hIdx}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft space-y-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#1538B8] text-white flex items-center justify-center font-bold text-sm">
                      0{hIdx + 1}
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {highlight.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {highlight.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Departments Wing Navigation */}
          {relatedCategories.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {c.relatedDepartments}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedCategories.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="p-4 rounded-xl bg-slate-50 hover:bg-pink-50 border border-slate-200 hover:border-pink-200 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#B51B83] uppercase tracking-wider block">
                        {c.wing} {rel.number < 10 ? `0${rel.number}` : rel.number}
                      </span>
                      <span className="text-sm font-bold text-slate-800 group-hover:text-[#1538B8] transition-colors">
                        {rel.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#B51B83] group-hover:translate-x-1 transition-transform ml-2" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Appointment CTA Banner */}
          <div className="bg-gradient-to-r from-[#1538B8] via-[#0E2685] to-[#B51B83] rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center space-y-5">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-pink-200 mx-auto">
              <ShieldCheck className="w-4 h-4 text-pink-300" />
              <span>{c.compassionateSince1998}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {c.haveQuestionsAbout} {category.title}?
            </h2>

            <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {c.coordinationDeskDesc}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-[#B51B83] hover:bg-[#9B146E] text-white px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                {category.slug === 'home-care' ? c.homeCareEnquireNow : c.bookConsultation}
              </Link>

              <a
                href={`tel:${HOSPITAL_INFO.actionPhone}`}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white px-7 py-3 rounded-xl font-extrabold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-pink-300" />
                <span>{c.callPrefix} {HOSPITAL_INFO.actionPhone}</span>
              </a>

              <a
                href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `${c.whatsappCategoryPrefix} ${category.title} ${c.whatsappCategorySuffix}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3 rounded-xl font-extrabold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{c.whatsappEnquiry}</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ServiceCategoryDetail;
