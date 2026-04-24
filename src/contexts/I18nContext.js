import React, {createContext, useContext, useState, useEffect} from "react";
import {i18n} from "../i18n";

const I18nContext = createContext();

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};

export const I18nProvider = ({children}) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    i18n.getCurrentLanguage()
  );

  useEffect(() => {
    const handleLanguageChange = () => {
      setCurrentLanguage(i18n.getCurrentLanguage());
    };

    // Listen for language changes
    window.addEventListener("storage", handleLanguageChange);

    return () => {
      window.removeEventListener("storage", handleLanguageChange);
    };
  }, []);

  const changeLanguage = language => {
    if (i18n.setLanguage(language)) {
      setCurrentLanguage(language);
      return true;
    }
    return false;
  };

  const t = key => i18n.t(key);
  const tArray = key => i18n.tArray(key);

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    tArray,
    languages: i18n.getLanguages(),
    supportedLanguages: i18n.getSupportedLanguages()
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
