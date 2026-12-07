import { createContext, useContext, useEffect, useState } from "react";
import translations from "../i18n/translations.js";

const AppContext = createContext(null);

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("nexa-theme");
    if (saved) return saved;
  } catch (e) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const getInitialLang = () => {
  try {
    return localStorage.getItem("nexa-lang") || "ar";
  } catch (e) {
    return "ar";
  }
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("nexa-theme", theme); } catch (e) {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = translations[lang].meta.title;
    try { localStorage.setItem("nexa-lang", lang); } catch (e) {}
  }, [lang]);

  const value = {
    theme,
    lang,
    t: translations[lang],
    // اختيار النص حسب اللغة من كائن { ar, en }
    L: (obj) => (obj && typeof obj === "object" ? obj[lang] : obj),
    toggleTheme: () => setTheme((p) => (p === "dark" ? "light" : "dark")),
    toggleLang: () => setLang((p) => (p === "ar" ? "en" : "ar")),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
