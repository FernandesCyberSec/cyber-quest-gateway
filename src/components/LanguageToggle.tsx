import { useLang } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      className="flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-muted transition-colors"
    >
      <span className={lang === "pt" ? "text-primary font-bold" : ""}>PT</span>
      <span className="text-muted-foreground">/</span>
      <span className={lang === "en" ? "text-primary font-bold" : ""}>EN</span>
    </button>
  );
}
