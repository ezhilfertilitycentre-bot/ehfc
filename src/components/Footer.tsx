import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock, ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { MAIN_NAV_LINKS, SERVICE_CATEGORY_LINKS, SPECIALITY_GUIDE_LINKS } from '../data/navigationData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-[#B51B83] via-[#9B146E] to-[#7A0D56] text-white pt-14 pb-8 border-t-4 border-[#1538B8] shadow-2xl relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-pink-400/30">
          
          {/* Column 1: Hospital Overview & Expanded Logo (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-pink-100/50 w-full max-w-lg">
              <Logo variant="footer" />
            </div>
            <p className="text-white text-[15px] sm:text-base leading-relaxed font-medium pt-1 max-w-lg">
              Providing patient-focused healthcare, advanced fertility evaluations, and personalized medical guidance to support individuals and families in Dharmapuri and surrounding areas.
            </p>
            <div className="pt-2">
              <a
                href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(HOSPITAL_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Guides (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-black text-base uppercase tracking-wider mb-4 border-l-4 border-white pl-2.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[15px]">
              {MAIN_NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-pink-50 hover:text-white transition-colors flex items-center gap-1.5 font-medium">
                    <ArrowUpRight className="w-3.5 h-3.5 text-pink-300 flex-shrink-0" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-white font-black text-xs uppercase tracking-wider mt-6 mb-3 border-l-2 border-pink-300 pl-2">
              Clinical Guides
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {SPECIALITY_GUIDE_LINKS.map((guide) => (
                <li key={guide.path}>
                  <Link to={guide.path} className="text-pink-100 hover:text-white transition-colors flex items-center gap-1 font-medium">
                    <Sparkles className="w-3 h-3 text-pink-300 flex-shrink-0" />
                    <span>{guide.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 19 Services & Specialities Categories (4 Cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between mb-4 border-l-4 border-white pl-2.5">
              <h3 className="text-white font-black text-base uppercase tracking-wider">
                Services &amp; Specialities (19)
              </h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-2 text-xs sm:text-[13px]">
              {SERVICE_CATEGORY_LINKS.map((service, idx) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-pink-50 hover:text-white transition-colors flex items-center gap-1.5 font-medium group py-0.5"
                    title={service.name}
                  >
                    <span className="text-[10px] text-pink-300/80 font-mono flex-shrink-0">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}.
                    </span>
                    <span className="truncate group-hover:underline">{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact Information (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-black text-base uppercase tracking-wider mb-4 border-l-4 border-white pl-2.5">
              Contact Hospital
            </h3>
            <div className="space-y-3.5 text-xs sm:text-sm text-white font-medium">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-pink-200 flex-shrink-0 mt-0.5" />
                <span className="leading-snug text-xs sm:text-[13px]">{HOSPITAL_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-pink-200 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href={`tel:${HOSPITAL_INFO.primaryPhone}`} className="hover:text-pink-200 font-black text-white text-base tracking-wide transition-colors">
                    {HOSPITAL_INFO.primaryPhone}
                  </a>
                  <a href={`tel:${HOSPITAL_INFO.actionPhone}`} className="hover:text-white text-xs font-bold text-pink-100 transition-colors">
                    / {HOSPITAL_INFO.actionPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-pink-200 flex-shrink-0 mt-0.5" />
                <span className="font-semibold text-xs leading-snug">24-Hour Maternity &amp; Emergency Care</span>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Disclaimer */}
        <div className="py-6 border-b border-pink-400/30 text-sm text-pink-100 text-center max-w-4xl mx-auto leading-relaxed">
          <p className="font-bold text-white mb-1.5 text-base">Medical Disclaimer:</p>
          The information provided on this website is for educational and guidance purposes only and should not be considered a substitute for professional medical advice, diagnosis, or treatment. We do not claim guaranteed treatment outcomes or pregnancy success. Always seek the advice of your qualified healthcare provider with any medical questions.
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-pink-100 gap-4">
          <p>© {new Date().getFullYear()} Ezhil Hospital &amp; Fertility Centre. All Rights Reserved.</p>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 font-medium">
            <div className="flex items-center gap-1.5">
              <span>Compassionate Care in Dharmapuri since 1998</span>
              <Heart className="w-4 h-4 text-white fill-current inline" />
            </div>
            <span className="hidden sm:inline text-pink-400">|</span>
            <div>
              <span>Developed by </span>
              <a
                href="https://vtbusinesssupport.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white hover:text-pink-200 hover:underline transition-colors inline-flex items-center gap-1"
              >
                VT Business Support
                <ArrowUpRight className="w-3.5 h-3.5 text-pink-200" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
