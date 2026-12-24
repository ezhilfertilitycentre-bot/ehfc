import React from 'react';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { AppointmentForm } from '../components/AppointmentForm';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { Phone, MessageCircle, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_TRANSLATIONS } from '../i18n/pagesTranslations';
import { useLocalizedHospitalData } from '../i18n/servicesDataTa';

export const Contact: React.FC = () => {
  const { language } = useLanguage();
  const ct = PAGES_TRANSLATIONS[language].contact;
  const ctTa = PAGES_TRANSLATIONS.ta.contact;
  const { hospitalInfo } = useLocalizedHospitalData();

  return (
    <>
      <MetaTags
        title={PAGES_TRANSLATIONS.en.contact.metaTitle}
        description={PAGES_TRANSLATIONS.en.contact.metaDesc}
        taTitle={ctTa.metaTitle}
        taDescription={ctTa.metaDesc}
        canonicalPath="/contact"
      />

      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: ct.breadcrumb }]} />

          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Phone className="w-4 h-4" />
              <span>{ct.badge}</span>
            </div>
            <h1
              className={`font-black text-[#1538B8] tracking-tight ${
                language === 'ta'
                  ? 'text-[23px] min-[390px]:text-[26px] sm:text-5xl leading-[1.32] sm:leading-tight'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {ct.title}
            </h1>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              {ct.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">

            {/* Left Column: Contact Details & Quick Actions */}
            <div className="lg:col-span-5 space-y-8">

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
                <h2 className="text-2xl font-extrabold text-[#1538B8] border-b border-pink-200 pb-3">
                  {ct.directContactsTitle}
                </h2>

                {/* Primary Call Action Phone */}
                <div className="p-4 bg-pink-50/80 rounded-2xl border border-pink-200 space-y-2">
                  <div className="text-xs font-bold text-[#B51B83] uppercase tracking-wider">
                    {ct.primaryLineLabel}
                  </div>
                  <div className="text-2xl font-black text-[#1538B8]">
                    {HOSPITAL_INFO.actionPhone}
                  </div>
                  <a
                    href={`tel:${HOSPITAL_INFO.actionPhone}`}
                    className="inline-flex items-center gap-2 bg-[#B51B83] hover:bg-[#9B146E] text-white px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{ct.clickToCall} {HOSPITAL_INFO.actionPhone}</span>
                  </a>
                </div>

                {/* Additional Hospital Phone */}
                <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
                  <div className="text-xs font-bold text-[#1538B8] uppercase tracking-wider">
                    {ct.secondaryLineLabel}
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">
                    {HOSPITAL_INFO.primaryPhone}
                  </div>
                  <a
                    href={`tel:${HOSPITAL_INFO.primaryPhone}`}
                    className="inline-flex items-center gap-2 border border-[#1538B8] text-[#1538B8] hover:bg-blue-100 px-4 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{ct.callPrefix} {HOSPITAL_INFO.primaryPhone}</span>
                  </a>
                </div>

                {/* WhatsApp Action */}
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                  <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {ct.whatsappLabel}
                  </div>
                  <a
                    href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(hospitalInfo.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{ct.chatWhatsapp}</span>
                  </a>
                </div>

                {/* Address & Hours */}
                <div className="space-y-4 pt-2 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B51B83] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-slate-900">{ct.addressLabel}</strong>
                      <span>{ct.addressLines[0]}<br />{ct.addressLines[1]}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1538B8] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold text-slate-900">{ct.hoursLabel}</strong>
                      <span>{ct.hoursLine1}</span>
                      <span className="block text-xs text-slate-500 mt-0.5">{ct.hoursLine2}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Appointment Form */}
            <div className="lg:col-span-7">
              <AppointmentForm className="shadow-2xl border-2 border-pink-100" />
            </div>

          </div>

          {/* Embedded Google Map */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden mb-12">
            {/* Map Header */}
            <div className="px-8 pt-7 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100">
              <div>
                <h2 className="text-2xl font-extrabold text-[#1538B8] flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-[#B51B83]" />
                  <span>{ct.mapTitle}</span>
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {ct.mapSubtitle}
                </p>
              </div>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B51B83] hover:bg-[#9B146E] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-colors flex-shrink-0"
              >
                <MapPin className="w-4 h-4" />
                <span>{ct.getDirections}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Live iframe embed — no API key required */}
            <div className="w-full h-96 sm:h-[440px]">
              <iframe
                title={ct.mapIframeTitle}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.5!2d78.4433994!3d11.9966795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac70398428a9d1%3A0x5d7f13ac16caf33!2sEZHIL%20HOSPITAL%20AND%20FERTILITY%20CENTER!5e0!3m2!1sen!2sin!4v1698000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
