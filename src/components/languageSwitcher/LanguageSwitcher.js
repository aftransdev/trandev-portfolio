import React, {useState, useEffect} from "react";
import {i18n, languages} from "../../i18n";
import "./LanguageSwitcher.scss";

export default function LanguageSwitcher() {
  const [currentLanguage, setCurrentLanguage] = useState(
    i18n.getCurrentLanguage()
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setCurrentLanguage(i18n.getCurrentLanguage());
  }, []);

  const handleLanguageChange = languageCode => {
    if (i18n.setLanguage(languageCode)) {
      setCurrentLanguage(languageCode);
      setIsOpen(false);
      // Force re-render of the entire app
      window.location.reload();
    }
  };

  const currentLang = languages[currentLanguage];

  return (
    <div className="language-switcher">
      <button
        className="language-switcher-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change language"
      >
        <span className="language-flag">{currentLang.flag}</span>
        <span className="language-code">{currentLang.code.toUpperCase()}</span>
        <span className={`language-arrow ${isOpen ? "open" : ""}`}>▼</span>
      </button>

      {isOpen && (
        <div className="language-dropdown">
          {Object.entries(languages).map(([code, lang]) => (
            <button
              key={code}
              className={`language-option ${
                code === currentLanguage ? "active" : ""
              }`}
              onClick={() => handleLanguageChange(code)}
            >
              <span className="language-flag">{lang.flag}</span>
              <span className="language-name">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
