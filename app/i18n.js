"use client";

import i18n from "i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import ChainedBackend from "i18next-chained-backend";
import LocalStorageBackend from "i18next-localstorage-backend";
import { initReactI18next } from "react-i18next";

// 🎯 SLIDE 1: Configuration - Essential Production Features
// Focus: Lazy loading, chained backend, hierarchical fallbacks, caching

i18n
  // 🔗 CHAINED BACKEND: LocalStorage + HTTP for performance
  .use(ChainedBackend)
  
  // 🌐 LANGUAGE DETECTOR: Auto-detect user's language
  .use(LanguageDetector)
  
  // ⚛️ REACT INTEGRATION
  .use(initReactI18next)
  
  .init({
    // 🎯 HIERARCHICAL FALLBACKS: Smart language fallback chain
    fallbackLng: {
      'es-AR': ['es', 'en'],    // Argentine Spanish → Spanish → English
      'es-MX': ['es', 'en'],    // Mexican Spanish → Spanish → English
      'default': ['en']         // Everything else → English
    },
    
    // 📚 NAMESPACES: Organize translations by feature (enables lazy loading)
    ns: ['common', 'todo'],
    defaultNS: 'common',
    
    // 🎪 CHAINED BACKEND: Two-tier caching strategy
    backend: {
      backends: [
        LocalStorageBackend, // 1st: Fast local cache
        HttpBackend          // 2nd: Reliable server fetch
      ],
      backendOptions: [
        {
          // 💾 CACHING: Cache translations for 7 days
          expirationTime: 7 * 24 * 60 * 60 * 1000,
          defaultVersion: 'v1.0.3'  // Version for cache invalidation
        },
        {
          // 🌐 HTTP: Load from server (supports lazy loading)
          loadPath: '/locales/{{lng}}/{{ns}}.json'
        }
      ]
    },
    
    // 🔍 LANGUAGE DETECTION: How to detect user's preferred language
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator'],
      caches: ['localStorage', 'cookie']
    },
    
    // ⚡ PERFORMANCE: Load only what's needed
    load: 'languageOnly',     // Skip regional variants (en-US → en)
    preload: ['en', 'es'],    // Preload common languages
    
    // 🔧 Basic settings
    interpolation: {
      escapeValue: false      // React already escapes
    },
    
    // 🔄 React integration
    react: {
      useSuspense: false      // Handle loading manually
    },
    
    // 🐛 BONUS: Development helpers
    debug: process.env.NODE_ENV === 'development',
    saveMissing: process.env.NODE_ENV === 'development',
    // saveMissingTo: 'current', // Save to current language, not fallback
    
    // // 📝 BONUS: Custom missing key handler - enhanced logging
    // missingKeyHandler: process.env.NODE_ENV === 'development' ? 
    //   (lng, ns, key, fallbackValue) => {
    //     console.log(`🔍 Missing translation: ${ns}:${key} for language: ${lng}`);
    //     console.log(`📋 Add this to public/locales/${lng}/${ns}.json:`, {
    //       [key]: fallbackValue || key
    //     });
    //   } : false
  });

// 🎯 Simple utility functions
export const changeLanguage = (lng) => i18n.changeLanguage(lng);
export const getCurrentLanguage = () => i18n.language;

export default i18n;