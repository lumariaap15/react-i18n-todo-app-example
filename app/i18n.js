"use client";

import i18n from "i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import ChainedBackend from "i18next-chained-backend";
import LocalStorageBackend from "i18next-localstorage-backend";
import { initReactI18next } from "react-i18next";

i18n
	.use(ChainedBackend)
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		fallbackLng: {
			"es-AR": ["es", "en"],
			default: ["en"],
		},
		ns: ["common", "todo"],
		defaultNS: "common",
		interpolation: { escapeValue: true },
		backend: {
			backends: [LocalStorageBackend, HttpBackend],
			backendOptions: [{}, { loadPath: "/locales/{{lng}}/{{ns}}.json" }],
		},
		detection: {
			order: ["querystring", "cookie", "localStorage", "navigator"],
		},
	});

export default i18n;
