import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import knTranslations from './locales/kn.json';

const resources = {
  en: {
    translation: enTranslations,
  },
  kn: {
    translation: knTranslations,
  },
};

// Check stored language preference or default to English
const savedLanguage = typeof window !== 'undefined' ? localStorage.getItem('shivas_language') || 'en' : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

// Synchronize html lang attribute for accessibility
if (typeof document !== 'undefined') {
  document.documentElement.lang = savedLanguage;
  i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
    try {
      localStorage.setItem('shivas_language', lng);
    } catch {
      // Storage might be restricted
    }
  });
}

export default i18n;
