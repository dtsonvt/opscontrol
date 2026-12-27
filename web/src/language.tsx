import { useState, useEffect, type ReactNode } from "react";
import { LanguageContext, type Language } from "./languageContext";
import { vi } from "./locales/vi";
import { en } from "./locales/en";

const STORAGE_KEY = "oc_language";

const dictionaries = { vi, en };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    return saved === "en" || saved === "vi" ? saved : "en";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLanguage = (newLang: Language) => setLangState(newLang);
  const toggleLanguage = () => setLangState((prev) => (prev === "vi" ? "en" : "vi"));

  // Hàm dịch chuỗi dạng 'apps.title' hoặc 'toasts.appDeleted'
  const t = (path: string, params?: Record<string, string | number>): string => {
    const dict = dictionaries[lang] || dictionaries.en;
    const keys = path.split(".");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let current: any = dict;

    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key];
      } else {
        // Fallback to English if a translation key is missing
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let fallback: any = dictionaries.en;
        for (const k of keys) {
          if (fallback && typeof fallback === "object" && k in fallback) {
            fallback = fallback[k];
          } else {
            return path;
          }
        }
        current = fallback;
        break;
      }
    }

    if (typeof current !== "string") {
      return path;
    }

    // Thay thế tham số {name}, {tag}...
    if (params) {
      let result = current;
      for (const [pKey, pVal] of Object.entries(params)) {
        result = result.replaceAll(`{${pKey}}`, String(pVal));
      }
      return result;
    }

    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
