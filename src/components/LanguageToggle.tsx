import { useLang } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => setLang("pt")}
        className={`rounded-md px-1.5 py-1 text-lg transition-all ${lang === "pt" ? "ring-2 ring-primary scale-110" : "opacity-50 hover:opacity-80"}`}
        title="Português"
        aria-label="Português"
      >
        🇵🇹
      </button>
      <button
        onClick={() => setLang("en")}
        className={`rounded-md px-1.5 py-1 text-lg transition-all ${lang === "en" ? "ring-2 ring-primary scale-110" : "opacity-50 hover:opacity-80"}`}
        title="English"
        aria-label="English"
      >
        🇬🇧
      </button>
    </div>
  );
}
