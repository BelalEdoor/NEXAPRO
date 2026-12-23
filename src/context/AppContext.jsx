import { createContext, useContext, useEffect, useMemo, useState } from "react";
import translations from "../i18n/translations.js";
import { useContent } from "./ContentContext.jsx";
import { applyOverrides } from "../utils/texts.js";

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
  const { texts } = useContent();
  // النصوص الافتراضية + أي نصوص تم تعديلها من لوحة التحكم
  const t = useMemo(() => applyOverrides(translations[lang], texts, lang), [lang, texts]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("nexa-theme", theme); } catch (e) {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;
    try { localStorage.setItem("nexa-lang", lang); } catch (e) {}
  }, [lang, t]);

  const value = {
    theme,
    lang,
    t,
    // اختيار النص حسب اللغة من كائن { ar, en }
    L: (obj) => (obj && typeof obj === "object" ? obj[lang] : obj),
    toggleTheme: () => setTheme((p) => (p === "dark" ? "light" : "dark")),
    toggleLang: () => setLang((p) => (p === "ar" ? "en" : "ar")),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
