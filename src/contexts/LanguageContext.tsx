import { createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback } from "react";
import { translateAnyToFr, translateEnToFr, translatePtToFr } from "./enToFrDictionary";

export type Lang = "pt" | "en" | "fr";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  /**
   * Translate helper.
   * - `t(pt, en)` → returns PT or EN; for FR auto-translates from EN.
   * - `t(pt, en, fr)` → returns the matching language; FR falls back to EN
   *   auto-translation when `fr` is empty.
   */
  t: (pt: string, en: string, fr?: string) => string;
  /**
   * Pick the best label between PT/EN inputs for the current language.
   * Used by reusable components (reports, dialogs) that only have PT/EN
   * labels but still need a French rendering. When lang === "fr", tries
   * EN→FR then PT→FR auto-translation.
   */
  pick: (pt: string, en: string) => string;
  /**
   * Generic variant of `pick` that works with arrays/objects too.
   * For non-string values, returns PT or EN by language; FR falls back to EN
   * (auto EN→FR translation only applies to plain strings).
   */
  pickAny: <T>(pt: T, en: T) => T;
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

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try { document.documentElement.lang = lang; } catch { /* ignore */ }
  }, [lang]);

  const t = useCallback((pt: string, en: string, fr?: string) => {
    if (lang === "pt") return pt;
    if (lang === "fr") {
      if (fr && fr.length > 0) return fr;
      // Try EN→FR first; fall back to PT→FR if EN dictionary has no match.
      const tryEn = translateEnToFr(en);
      if (tryEn !== en) return tryEn;
      const tryPt = translatePtToFr(pt);
      if (tryPt !== pt) return tryPt;
      return en;
    }
    return en;
  }, [lang]);

  const pick = useCallback((pt: string, en: string) => {
    if (lang === "pt") return pt;
    if (lang === "fr") return translateAnyToFr(en) !== en ? translateAnyToFr(en) : translateAnyToFr(pt, true);
    return en;
  }, [lang]);

  const pickAny = useCallback(<T,>(pt: T, en: T): T => {
    if (lang === "pt") return pt;
    if (lang === "fr") {
      // For strings only, try auto-translation; otherwise fall back to EN.
      if (typeof en === "string") {
        const tr = translateAnyToFr(en);
        return (tr === en && typeof pt === "string"
          ? translateAnyToFr(pt as unknown as string, true)
          : tr) as unknown as T;
      }
      return en;
    }
    return en;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, pick, pickAny }), [lang, setLang, t, pick, pickAny]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

