import {en} from "./translations/en";
import {nl} from "./translations/nl";
import {languages, defaultLanguage} from "./languages";

const translations = {
  en,
  nl
};

class I18nService {
  constructor() {
    this.currentLanguage = this.getStoredLanguage() || defaultLanguage;
    this.translations = translations;
  }

  getStoredLanguage() {
    if (typeof window !== "undefined") {
      return localStorage.getItem("preferredLanguage") || defaultLanguage;
    }
    return defaultLanguage;
  }

  setLanguage(language) {
    if (this.getSupportedLanguages().includes(language)) {
      this.currentLanguage = language;
      if (typeof window !== "undefined") {
        localStorage.setItem("preferredLanguage", language);
      }
      return true;
    }
    return false;
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  getSupportedLanguages() {
    return supportedLanguages;
  }

  getLanguages() {
    return languages;
  }

  t(key) {
    const keys = key.split(".");
    let value = this.translations[this.currentLanguage];

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        // Fallback to English if translation not found
        value = this.translations[defaultLanguage];
        for (const fallbackKey of keys) {
          if (value && typeof value === "object" && fallbackKey in value) {
            value = value[fallbackKey];
          } else {
            return key; // Return key if translation not found
          }
        }
        break;
      }
    }

    return value || key;
  }

  // Helper method for array translations
  tArray(key) {
    const translation = this.t(key);
    return Array.isArray(translation) ? translation : [];
  }
}

export const i18n = new I18nService();
export {languages, defaultLanguage};
export const supportedLanguages = Object.keys(languages);
