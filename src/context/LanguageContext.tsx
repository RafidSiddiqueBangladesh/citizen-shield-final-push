import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "bn";

type LanguageContextValue = {
  language: Language;
  setLanguage: (l: Language) => void;
  toggle: () => void;
};

const defaultValue: LanguageContextValue = {
  language: "en",
  setLanguage: () => {},
  toggle: () => {},
};

const LanguageContext = createContext<LanguageContextValue>(defaultValue);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem("cs_language");
      return (stored as Language) || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cs_language", language);
    } catch {}
  }, [language]);

  function setLanguage(l: Language) {
    setLanguageState(l);
  }

  function toggle() {
    setLanguageState((prev) => (prev === "en" ? "bn" : "en"));
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  return useContext(LanguageContext);
}

export default LanguageContext;
