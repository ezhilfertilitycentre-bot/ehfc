import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Language = 'en' | 'ta';

const STORAGE_KEY = 'ehfc_preferred_language';

interface LanguageContextValue {
  language: Language;
  isTamil: boolean;
  hasSelectedLanguage: boolean;
  setLanguage: (lang: Language) => void;
  selectInitialLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: <T>(en: T, ta: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const readStoredLanguage = (): Language | null => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ta') {
      return stored;
    }
    return null;
  } catch {
    return null;
  }
};

const writeStoredLanguage = (lang: Language): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, lang);
    }
  } catch {
    // Storage unavailable (e.g., private mode / strict browser settings) — continue safely in memory
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initialStored] = useState<Language | null>(() => readStoredLanguage());
  const [language, setLanguageState] = useState<Language>(initialStored ?? 'en');
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState<boolean>(initialStored !== null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    setHasSelectedLanguage(true);
    writeStoredLanguage(lang);
  }, []);

  const selectInitialLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    setHasSelectedLanguage(true);
    writeStoredLanguage(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === 'en' ? 'ta' : 'en';
      writeStoredLanguage(next);
      return next;
    });
    setHasSelectedLanguage(true);
  }, []);

  const t = useCallback(
    <T,>(en: T, ta: T): T => (language === 'ta' ? ta : en),
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isTamil: language === 'ta',
        hasSelectedLanguage,
        setLanguage,
        selectInitialLanguage,
        toggleLanguage,
        t
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
