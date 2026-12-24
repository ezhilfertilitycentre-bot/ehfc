import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BabyHeartSymbol } from './BabyHeartSymbol';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../i18n/uiTranslations';

interface LogoProps {
  variant?: 'light' | 'dark' | 'footer';
  className?: string;
  showText?: boolean;
}

// Fallback order: /ezhil-logo.svg → /ezhil-logo.png → built-in monogram
const LOGO_SOURCES = ['/ezhil-logo.svg', '/ezhil-logo.png'];

export const Logo: React.FC<LogoProps> = ({ variant, className = '', showText = true }) => {
  const [srcIndex, setSrcIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);
  const { language } = useLanguage();
  const h = UI_TEXT[language].header;

  const handleError = () => {
    if (srcIndex + 1 < LOGO_SOURCES.length) {
      setSrcIndex(srcIndex + 1);
    } else {
      setAllFailed(true);
    }
  };

  const isFooter = variant === 'footer';
  const isTamil = language === 'ta';

  const hospitalBrandName = isTamil
    ? 'எழில் மருத்துவமனை & கருத்தரிப்பு மையம்'
    : 'EZHIL HOSPITAL & FERTILITY CENTRE';
  const doctorBrandName = isTamil ? 'டாக்டர் செந்தில்வடிவு' : 'DR.C.SENTHILVADIVU';
  const founderDesignation = isTamil ? 'நிறுவனர்' : 'Founder';

  return (
    <Link
      to="/"
      className={`inline-flex items-center ${
        isTamil && !isFooter ? 'gap-1.5 sm:gap-2.5 lg:gap-1.5 xl:gap-2 flex-1 lg:flex-none lg:flex-shrink-0' : 'gap-2.5 sm:gap-4'
      } group focus:outline-none focus:ring-2 focus:ring-[#B51B83] rounded-xl py-1 px-1 min-w-0 ${isFooter ? 'w-full justify-between' : ''} ${className}`}
      aria-label={h.logoAria}
    >
      <div
        className={`flex items-center min-w-0 ${
          isTamil && !isFooter ? 'gap-1.5 min-[390px]:gap-2 sm:gap-3 lg:gap-1.5 xl:gap-2.5' : 'gap-2.5 sm:gap-3.5 xl:gap-4'
        }`}
      >
        {/* ── Official Hospital Logo Badge ── */}
        <div
          className={`relative flex-shrink-0 ${
            isFooter
              ? 'w-14 h-14 sm:w-16 sm:h-16'
              : isTamil
                ? 'w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 sm:w-13 sm:h-13 md:w-14 md:h-14 lg:w-9 lg:h-9 xl:w-12 xl:h-12 2xl:w-[60px] 2xl:h-[60px]'
                : 'w-12 h-12 sm:w-14 sm:h-14 xl:w-[64px] xl:h-[64px]'
          } rounded-full overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300 bg-[#B51B83] p-[3px] ring-2 ring-[#B51B83]/35`}
        >
          {!allFailed ? (
            <img
              key={srcIndex}
              src={LOGO_SOURCES[srcIndex]}
              alt={hospitalBrandName}
              className="w-full h-full object-contain rounded-full"
              onError={handleError}
            />
          ) : (
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="48" fill="#FFFFFF" />
              <text
                x="50" y="58"
                textAnchor="middle"
                fontSize="38" fontWeight="bold"
                fill="#1538B8" fontFamily="Arial, sans-serif"
              >E</text>
            </svg>
          )}
        </div>

        {/* ── Prominent Hospital Name Branding ── */}
        {showText && (
          <div className={`flex flex-col justify-center min-w-0 ${isTamil && !isFooter ? 'lg:min-w-max' : ''}`}>
            <div
              className={`text-shimmer font-black select-none py-0.5 ${
                isTamil
                  ? isFooter
                    ? 'text-[14px] sm:text-[18px] md:text-[19px] leading-[1.38] md:leading-[1.25]'
                    : 'text-[11.5px] min-[390px]:text-[13px] sm:text-[15px] md:text-[18px] lg:text-[11px] xl:text-[14.5px] min-[1400px]:text-[17px] 2xl:text-[19.5px] lg:whitespace-nowrap leading-[1.42] sm:leading-[1.3] lg:leading-[1.2] break-words'
                  : `leading-[1.12] tracking-tight uppercase ${
                      isFooter
                        ? 'text-[17px] sm:text-[20px] md:text-[22px]'
                        : 'text-[16.5px] sm:text-[21px] md:text-[25px] lg:text-[22px] xl:text-[26px] 2xl:text-[29px] 2xl:whitespace-nowrap'
                    }`
              }`}
              style={{
                fontWeight: 900,
                background:
                  'linear-gradient(90deg, #1538B8 0%, #3A25A8 16%, #B51B83 36%, #E54AB4 52%, #B51B83 68%, #3A25A8 84%, #1538B8 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 2px 10px rgba(181,27,131,0.28))',
              }}
              aria-label={hospitalBrandName}
            >
              {hospitalBrandName}
            </div>
            <div
              className={`font-black text-[#1538B8] mt-0.5 ${
                isTamil
                  ? 'text-[10.5px] min-[390px]:text-[11.5px] sm:text-[13px] lg:text-[10.5px] xl:text-[12px] 2xl:text-[13.5px] min-[400px]:whitespace-nowrap leading-snug'
                  : 'text-xs sm:text-[13px] xl:text-[14px] tracking-wider uppercase leading-tight'
              }`}
              style={{ fontWeight: 900 }}
            >
              {doctorBrandName}
            </div>
            <div
              className={`font-extrabold text-[#B51B83] mt-0.5 ${
                isTamil
                  ? 'text-[10px] min-[390px]:text-[10.5px] sm:text-xs lg:text-[10px] xl:text-[11px] 2xl:text-xs whitespace-nowrap leading-snug'
                  : 'text-[11px] sm:text-xs tracking-widest uppercase leading-tight'
              }`}
              style={{ fontWeight: 800 }}
            >
              {founderDesignation}
            </div>
          </div>
        )}
      </div>

      {/* ── Baby-Heart Symbol — neatly aligned beside hospital name ── */}
      {showText && (
        <div
          className={`flex items-center flex-shrink-0 ${
            isTamil && !isFooter ? 'gap-1 sm:gap-2 lg:gap-1 xl:gap-1.5' : 'gap-1.5 sm:gap-2.5'
          }`}
        >
          {/* Subtle vertical divider */}
          <div
            className="self-stretch w-px flex-shrink-0"
            style={{
              background: 'linear-gradient(to bottom, transparent, #B51B83 25%, #1538B8 75%, transparent)',
              opacity: 0.3,
              margin: '0 2px',
            }}
          />

          {/* Symbol scales gently on hover with the logo */}
          <div
            className="flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
            title={h.symbolTitle}
          >
            <BabyHeartSymbol
              size={isFooter ? 54 : 54}
              className={
                isFooter
                  ? 'w-12 h-12 sm:w-14 sm:h-14'
                  : isTamil
                    ? 'w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-8 lg:h-8 xl:w-10 xl:h-10 2xl:w-[50px] 2xl:h-[50px]'
                    : 'w-10 h-10 sm:w-12 sm:h-12 xl:w-[54px] xl:h-[54px]'
              }
            />
          </div>
        </div>
      )}
    </Link>
  );
};
