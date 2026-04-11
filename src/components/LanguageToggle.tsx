import { useLang } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-muted/50 p-0.5">
      <button
        onClick={() => setLang("pt")}
        className={`rounded-md px-2 py-1 text-sm transition-all duration-200 ${
          lang === "pt"
            ? "bg-primary/10 text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        title="Português"
        aria-label="Português"
      >
        🇵🇹
      </button>
      <button
        onClick={() => setLang("en")}
        className={`rounded-md px-2 py-1 text-sm transition-all duration-200 ${
          lang === "en"
            ? "bg-primary/10 text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        title="English"
        aria-label="English"
      >
        🇬🇧
      </button>
    </div>
  );
}
