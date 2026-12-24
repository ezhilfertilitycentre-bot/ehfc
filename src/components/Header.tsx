import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, ChevronDown, Menu, X, Calendar, MapPin, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { SERVICE_CATEGORY_LINKS, SPECIALITY_GUIDE_LINKS } from '../data/navigationData';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT, getNavLabel } from '../i18n/uiTranslations';
import { useLocalizedHospitalData } from '../i18n/servicesDataTa';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesExpanded, setIsMobileServicesExpanded] = useState(false);
  const location = useLocation();
  const { language } = useLanguage();
  const isTamil = language === 'ta';
  const h = UI_TEXT[language].header;
  const c = UI_TEXT[language].common;
  const { hospitalInfo } = useLocalizedHospitalData();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const categoryLinks = SERVICE_CATEGORY_LINKS;
  const specialityGuides = SPECIALITY_GUIDE_LINKS;

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm transition-all duration-300">
      {/* Top Bar - Brand Colors Magenta & Royal Blue */}
      <div className="bg-gradient-to-r from-[#B51B83] via-[#8E176E] to-[#1538B8] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center flex-wrap gap-4 justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-pink-200" />
              <span>{h.location}</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-pink-100">
              <Clock className="w-3.5 h-3.5" />
              <span>{h.emergency247}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${HOSPITAL_INFO.actionPhone}`}
              className="flex items-center gap-1.5 hover:text-pink-200 transition-colors font-semibold"
              title={h.callActionTitle}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{HOSPITAL_INFO.actionPhone}</span>
            </a>
            <a
              href={`tel:${HOSPITAL_INFO.primaryPhone}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-pink-200 transition-colors"
            >
              <span>/ {HOSPITAL_INFO.primaryPhone}</span>
            </a>
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(hospitalInfo.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-0.5 rounded-full font-medium transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>{h.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-200 ${
          isTamil
            ? `px-2.5 sm:px-5 lg:px-3 xl:px-4 2xl:px-6 ${isScrolled ? 'py-2 shadow-md' : 'py-2.5 sm:py-4'}`
            : `px-3 sm:px-6 lg:px-8 ${isScrolled ? 'py-2.5 shadow-md' : 'py-3.5 sm:py-5'}`
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between ${
            isTamil
              ? 'max-w-[1560px] gap-1.5 lg:gap-1.5 xl:gap-3 2xl:gap-4'
              : 'max-w-[1480px] gap-2 lg:gap-4 xl:gap-5'
          }`}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation Links */}
          <nav
            className={`hidden lg:flex items-center space-x-0.5 xl:space-x-1 flex-shrink-0 ${
              isTamil ? 'lg:translate-y-1.5' : ''
            }`}
          >
            <Link
              to="/"
              className={`${
                isTamil
                  ? 'px-1.5 min-[1400px]:px-2 2xl:px-2.5 text-[10.5px] xl:text-[11.5px] min-[1400px]:text-[12.5px] 2xl:text-sm'
                  : 'px-2 xl:px-2.5 text-xs xl:text-sm'
              } py-2 rounded-md font-semibold whitespace-nowrap transition-colors ${isActive('/') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:text-[#1538B8] hover:bg-slate-50'
                }`}
            >
              {h.home}
            </Link>

            <Link
              to="/about"
              className={`${
                isTamil
                  ? 'px-1.5 min-[1400px]:px-2 2xl:px-2.5 text-[10.5px] xl:text-[11.5px] min-[1400px]:text-[12.5px] 2xl:text-sm'
                  : 'px-2 xl:px-2.5 text-xs xl:text-sm'
              } py-2 rounded-md font-semibold whitespace-nowrap transition-colors ${isActive('/about') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:text-[#1538B8] hover:bg-slate-50'
                }`}
            >
              {h.about}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link
                to="/services"
                className={`flex items-center gap-1 ${
                  isTamil
                    ? 'px-1.5 min-[1400px]:px-2 2xl:px-2.5 text-[10.5px] xl:text-[11.5px] min-[1400px]:text-[12.5px] 2xl:text-sm'
                    : 'px-2 xl:px-2.5 text-xs xl:text-sm'
                } py-2 rounded-md font-semibold whitespace-nowrap transition-colors ${location.pathname.startsWith('/services') ||
                  location.pathname.includes('/causes') ||
                  location.pathname.includes('/fertility-evaluation') ||
                  location.pathname.includes('/endometriosis') ||
                  location.pathname.includes('/cosmetic') ||
                  location.pathname.includes('/sexual-medicine')
                  ? 'text-[#B51B83] bg-pink-50'
                  : 'text-[#30323A] hover:text-[#1538B8] hover:bg-slate-50'
                  }`}
              >
                <span>{h.services}</span>
                <ChevronDown
                  className={`${
                    isTamil ? 'w-3.5 h-3.5 2xl:w-4 2xl:h-4' : 'w-4 h-4'
                  } transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {/* Compact 2-Column Category Dropdown */}
              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[660px] max-h-[78vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-4 mt-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Top Bar: Direct Link to Master Directory */}
                  <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-[#1538B8] uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#B51B83]" />
                      <span>{categoryLinks.length} {h.categoriesCountSuffix}</span>
                    </span>
                    <Link
                      to="/services"
                      className="text-xs font-bold text-[#B51B83] hover:text-[#1538B8] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{h.viewAllDirectory}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  {/* 2-Column Compact Category Links */}
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {categoryLinks.map((item, idx) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${isActive(item.path)
                            ? 'text-[#B51B83] bg-pink-50 font-bold'
                            : 'text-slate-700 hover:text-[#1538B8] hover:bg-slate-50'
                          }`}
                      >
                        <span className="w-4 text-[10px] text-slate-400 font-mono">
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <span className="truncate">{getNavLabel(item.path, item.name, language)}</span>
                      </Link>
                    ))}
                  </div>

                  {/* Bottom Strip: Quick Access to Preserved Clinical Guides */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 bg-slate-50/70 -mx-4 -mb-4 p-3 rounded-b-2xl flex items-center justify-between text-[11px] gap-2">
                    <span className="text-slate-500 font-semibold flex-shrink-0">{h.specialisedGuides}</span>
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {specialityGuides.map((guide) => (
                        <Link
                          key={guide.path}
                          to={guide.path}
                          className="font-medium text-[#B51B83] hover:underline"
                        >
                          {getNavLabel(guide.path, guide.name, language)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`${
                isTamil
                  ? 'px-1.5 min-[1400px]:px-2 2xl:px-2.5 text-[10.5px] xl:text-[11.5px] min-[1400px]:text-[12.5px] 2xl:text-sm'
                  : 'px-2 xl:px-2.5 text-xs xl:text-sm'
              } py-2 rounded-md font-semibold whitespace-nowrap transition-colors ${isActive('/contact') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:text-[#1538B8] hover:bg-slate-50'
                }`}
            >
              {h.contact}
            </Link>
          </nav>

          {/* Action CTAs + Desktop Language Switcher */}
          <div
            className={`hidden sm:flex items-center flex-shrink-0 ${
              isTamil ? 'gap-1.5 xl:gap-2 2xl:gap-2.5 lg:translate-y-1.5' : 'gap-2 xl:gap-3'
            }`}
          >
            {isTamil ? (
              <>
                <LanguageSwitcher compact className="hidden lg:inline-flex min-[1400px]:hidden" />
                <LanguageSwitcher className="hidden min-[1400px]:inline-flex" />
              </>
            ) : (
              <LanguageSwitcher className="hidden lg:inline-flex" />
            )}
            <Link
              to="/contact"
              className={`inline-flex items-center gap-1.5 bg-[#B51B83] hover:bg-[#9B146E] text-white ${
                isTamil
                  ? 'px-2 xl:px-2.5 min-[1400px]:px-3.5 2xl:px-4 text-[10.5px] xl:text-[11.5px] min-[1400px]:text-[12.5px] 2xl:text-sm'
                  : 'px-3 xl:px-4 text-xs xl:text-sm'
              } py-2 rounded-lg font-bold whitespace-nowrap shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5`}
            >
              <Calendar className={isTamil ? 'w-3.5 h-3.5 xl:w-4 xl:h-4' : 'w-4 h-4'} />
              <span>{h.bookAppointment}</span>
            </Link>
          </div>

          {/* Mobile Language Switcher & Hamburger Button */}
          <div className="flex items-center gap-1.5 lg:hidden flex-shrink-0">
            <LanguageSwitcher compact />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-[#B51B83] hover:bg-pink-50 focus:outline-none"
              aria-label={h.toggleMenuLabel}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-4 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              className={`px-4 py-2.5 rounded-lg text-base font-semibold ${isActive('/') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:bg-slate-50'
                }`}
            >
              {h.home}
            </Link>

            <Link
              to="/about"
              className={`px-4 py-2.5 rounded-lg text-base font-semibold ${isActive('/about') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:bg-slate-50'
                }`}
            >
              {h.about}
            </Link>

            {/* Mobile Services Accordion */}
            <div className="py-2 border-y border-slate-100 my-1">
              <button
                onClick={() => setIsMobileServicesExpanded(!isMobileServicesExpanded)}
                className="w-full flex items-center justify-between px-4 py-2 text-sm font-bold text-[#1538B8]"
              >
                <span>{h.services} ({categoryLinks.length})</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesExpanded ? 'rotate-180' : ''}`} />
              </button>

              {isMobileServicesExpanded && (
                <div className="mt-1 space-y-1 pl-2 animate-in fade-in duration-150">
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-xs font-bold text-[#B51B83] bg-pink-50 rounded-lg"
                  >
                    {h.allServicesOverview}
                  </Link>
                  {categoryLinks.map((item, idx) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-4 py-1.5 text-xs font-medium ${isActive(item.path) ? 'text-[#B51B83] font-bold' : 'text-slate-600 hover:text-[#1538B8]'
                        }`}
                    >
                      {idx + 1}. {getNavLabel(item.path, item.name, language)}
                    </Link>
                  ))}

                  <div className="pt-2 border-t border-slate-100 mt-2 px-4">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      {h.specialityGuidesHeader}
                    </span>
                    {specialityGuides.map((guide) => (
                      <Link
                        key={guide.path}
                        to={guide.path}
                        className="block py-1 text-xs text-[#B51B83] font-semibold"
                      >
                        • {getNavLabel(guide.path, guide.name, language)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`px-4 py-2.5 rounded-lg text-base font-semibold ${isActive('/contact') ? 'text-[#B51B83] bg-pink-50' : 'text-[#30323A] hover:bg-slate-50'
                }`}
            >
              {h.contact}
            </Link>

            {/* Mobile Drawer Language Switcher */}
            <div className="px-4 py-2 flex items-center justify-between border-t border-slate-100 mt-1">
              <span className="text-xs font-bold text-slate-500">Language / மொழி</span>
              <LanguageSwitcher />
            </div>

            {/* Mobile CTAs */}
            <div className="pt-3 flex flex-col gap-2">
              <Link
                to="/contact"
                className="w-full text-center bg-[#B51B83] text-white py-3 rounded-lg font-bold shadow-md"
              >
                {h.bookAppointment}
              </Link>

              <a
                href={`tel:${HOSPITAL_INFO.actionPhone}`}
                className="w-full text-center border-2 border-[#1538B8] text-[#1538B8] py-2.5 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>{c.callPrefix} {HOSPITAL_INFO.actionPhone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
