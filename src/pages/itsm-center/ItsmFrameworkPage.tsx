import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { BookOpen, Loader2 } from "lucide-react";

const KEY_MAP: Record<string, { key: string; titlePt: string; titleEn: string }> = {
  iso20000: { key: "iso20000", titlePt: "ISO/IEC 20000-1:2018", titleEn: "ISO/IEC 20000-1:2018" },
  itil5:    { key: "itil5",    titlePt: "ITIL 5",                titleEn: "ITIL 5" },
  cobit:    { key: "cobit",    titlePt: "COBIT 2019",            titleEn: "COBIT 2019" },
  fitsm:    { key: "fitsm",    titlePt: "FitSM",                 titleEn: "FitSM" },
};

/** Lightweight markdown → HTML renderer for headings, paragraphs and lists. */
function renderMarkdown(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { out.push(""); continue; }
    if (line.startsWith("#### ")) out.push(`<h4 class="text-sm font-semibold text-foreground mt-4 mb-1">${escapeHtml(line.slice(5))}</h4>`);
    else if (line.startsWith("### ")) out.push(`<h3 class="text-base font-semibold text-cyan-400 mt-5 mb-2">${escapeHtml(line.slice(4))}</h3>`);
    else if (line.startsWith("## ")) out.push(`<h2 class="text-lg font-bold text-foreground mt-6 mb-2">${escapeHtml(line.slice(3))}</h2>`);
    else if (line.startsWith("# ")) out.push(`<h1 class="text-xl font-bold text-foreground mt-6 mb-3">${escapeHtml(line.slice(2))}</h1>`);
    else if (/^[-*] /.test(line)) out.push(`<li class="text-sm text-muted-foreground ml-5 list-disc">${escapeHtml(line.slice(2))}</li>`);
    else out.push(`<p class="text-sm text-muted-foreground leading-relaxed mb-2">${escapeHtml(line)}</p>`);
  }
  return out.join("\n");
}
function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export default function ItsmFrameworkPage() {
  const { framework = "iso20000" } = useParams();
  const { t, lang } = useLang();
  const meta = KEY_MAP[framework] ?? KEY_MAP.iso20000;
  const [md, setMd] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/legislation-summaries/${meta.key}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d === "object") {
          const text = lang === "pt" ? (d.pt ?? d.en ?? "") : (d.en ?? d.pt ?? "");
          setMd(typeof text === "string" ? text : "");
        } else {
          setMd("");
        }
      })
      .catch(() => setMd(""))
      .finally(() => setLoading(false));
  }, [meta.key, lang]);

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

      {!loading && md && (
        <div
          className="rounded-lg border border-border/60 bg-card/40 p-5 max-w-4xl"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: renderMarkdown(md) }}
        />
      )}

      {!loading && !md && (
        <p className="text-sm text-muted-foreground">{t("Resumo em breve.", "Summary coming soon.")}</p>
      )}
    </ItsmShell>
  );
}
