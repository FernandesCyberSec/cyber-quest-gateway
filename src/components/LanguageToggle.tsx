import { useLang, type Lang } from "@/contexts/LanguageContext";

const OPTIONS: { code: Lang; flag: string; label: string }[] = [
  { code: "pt", flag: "🇵🇹", label: "Português" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
];

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-muted/50 p-0.5">
      {OPTIONS.map((opt) => (
        <button
          key={opt.code}
          onClick={() => setLang(opt.code)}
          className={`rounded-md px-2 py-1 text-sm transition-all duration-200 ${
            lang === opt.code
              ? "bg-primary/10 text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
          title={opt.label}
          aria-label={opt.label}
          aria-pressed={lang === opt.code}
        >
          {opt.flag}
        </button>
      ))}
    </div>
  );
}
