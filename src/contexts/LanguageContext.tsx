import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "pt" | "en" | "fr";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  /**
   * Translate helper.
   * - `t(pt, en)` → returns PT or EN; for FR falls back to EN.
   * - `t(pt, en, fr)` → returns the matching language; FR falls back to EN if empty.
   */
  t: (pt: string, en: string, fr?: string) => string;
}

const STORAGE_KEY = "cyberstart:lang";

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "pt" || stored === "en" || stored === "fr") return stored;
    } catch { /* ignore */ }
    return "pt";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* ignore */ }
  };

  useEffect(() => {
    try { document.documentElement.lang = lang; } catch { /* ignore */ }
  }, [lang]);

  const t = (pt: string, en: string, fr?: string) => {
    if (lang === "pt") return pt;
    if (lang === "fr") return fr && fr.length > 0 ? fr : en;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
