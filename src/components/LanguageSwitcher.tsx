"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ variant = "default" }: { variant?: "default" | "compact" }) {
  const { locale, setLocale } = useLanguage();

  if (variant === "compact") {
    return (
      <button
        onClick={() => setLocale(locale === "en" ? "zh" : "en")}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        aria-label="Switch language"
      >
        <Globe className="w-4 h-4" />
        <span>{locale === "en" ? "中文" : "EN"}</span>
      </button>
    );
  }

  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => setLocale("en")}
        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
          locale === "en"
            ? "bg-white text-black shadow-sm"
            : "text-gray-500 hover:text-black"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale("zh")}
        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
          locale === "zh"
            ? "bg-white text-black shadow-sm"
            : "text-gray-500 hover:text-black"
        }`}
      >
        中文
      </button>
    </div>
  );
}
