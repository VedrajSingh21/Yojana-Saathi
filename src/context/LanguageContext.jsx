import React, { createContext, useState, useContext, useEffect } from 'react';
import translations from '../i18n';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try { const stored = localStorage.getItem('yojana_lang'); return Object.hasOwn(translations, stored) ? stored : 'en'; } catch { return 'en'; }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('yojana_lang', lang); } catch { /* optional preference */ }
  }, [lang]);

  const t = translations[lang] || translations.en;

  const gnaniLangMap = {
    en: 'en-IN',
    hi: 'hi-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    bn: 'bn-IN'
  };
  const gnaniLang = gnaniLangMap[lang] || 'en-IN';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, gnaniLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
