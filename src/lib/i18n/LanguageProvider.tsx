"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import en from "@/../messages/en.json";
import zh from "@/../messages/zh.json";

type Messages = typeof en;
type Language = "en" | "zh";

interface LanguageContextType {
  locale: Language;
  messages: Messages;
  setLocale: (lang: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Flatten nested object keys for easy access
function getNestedValue(obj: any, path: string): string {
  return path.split(".").reduce((acc, part) => acc && acc[part], obj) || path;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Language>("en");

  // Load saved preference on mount
  useEffect(() => {
    const saved = localStorage.getItem("zebracustom-locale") as Language;
    if (saved && (saved === "en" || saved === "zh")) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (lang: Language) => {
    setLocaleState(lang);
    localStorage.setItem("zebracustom-locale", lang);
    document.documentElement.lang = lang;
  };

  const messages = locale === "zh" ? zh : en;

  const t = (key: string, params?: Record<string, string>): string => {
    let text = getNestedValue(messages, key);
    
    // Replace parameters like {product} with actual values
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(new RegExp(`\\{${k}\\}`, "g"), v);
      });
    }
    
    return text;
  };

  return (
    <LanguageContext.Provider value={{ locale, messages, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
