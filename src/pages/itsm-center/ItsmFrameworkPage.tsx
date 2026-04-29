import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { BookOpen, Loader2 } from "lucide-react";

type Section = { titlePt?: string; titleEn?: string; title?: string; pointsPt?: string[]; pointsEn?: string[]; points?: string[] };

const KEY_MAP: Record<string, { key: string; titlePt: string; titleEn: string }> = {
  iso20000: { key: "iso20000", titlePt: "ISO/IEC 20000-1:2018", titleEn: "ISO/IEC 20000-1:2018" },
  itil5:    { key: "itil5",    titlePt: "ITIL 5",                titleEn: "ITIL 5" },
  cobit:    { key: "cobit",    titlePt: "COBIT 2019",            titleEn: "COBIT 2019" },
  fitsm:    { key: "fitsm",    titlePt: "FitSM",                 titleEn: "FitSM" },
};

export default function ItsmFrameworkPage() {
  const { framework = "iso20000" } = useParams();
  const { t, lang } = useLang();
  const meta = KEY_MAP[framework] ?? KEY_MAP.iso20000;
  const [data, setData] = useState<Section[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/legislation-summaries/${meta.key}.json`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => setData(Array.isArray(d) ? d : (d?.sections ?? [])))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [meta.key]);

  return (
    <ItsmShell>
      <header className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-cyan-500/15 p-2.5 ring-1 ring-cyan-500/30">
          <BookOpen className="h-5 w-5 text-cyan-400" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono">ITSM Center</div>
          <h1 className="text-2xl font-bold">{lang === "pt" ? meta.titlePt : meta.titleEn}</h1>
        </div>
      </header>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> {t("A carregar resumo…", "Loading summary…")}
        </div>
      )}

      {!loading && data && data.length > 0 && (
        <div className="space-y-4">
          {data.map((s, idx) => {
            const title = lang === "pt" ? (s.titlePt ?? s.title ?? "") : (s.titleEn ?? s.title ?? "");
            const points = lang === "pt" ? (s.pointsPt ?? s.points ?? []) : (s.pointsEn ?? s.points ?? []);
            return (
              <div key={idx} className="rounded-lg border border-border/60 bg-card/40 p-4">
                <h2 className="font-semibold text-foreground mb-2">{title}</h2>
                <ul className="space-y-1.5">
                  {points.map((p, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">›</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {!loading && (!data || data.length === 0) && (
        <p className="text-sm text-muted-foreground">{t("Resumo em breve.", "Summary coming soon.")}</p>
      )}
    </ItsmShell>
  );
}
