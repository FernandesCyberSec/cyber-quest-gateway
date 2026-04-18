import { useMemo, useState } from "react";
import { PortfolioShell } from "../PortfolioLayout";
import { Panel, PageHeader } from "../components/Panel";
import { useLang } from "@/contexts/LanguageContext";
import { FileBarChart } from "lucide-react";

type Severity = "low" | "medium" | "high" | "critical";
type Risk = {
  id: string;
  pt: string;
  en: string;
  category: string;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  treatment: "Mitigate" | "Accept" | "Transfer" | "Avoid";
};

const RISKS: Risk[] = [
  { id: "R-001", pt: "Phishing direcionado a colaboradores",   en: "Targeted phishing against staff",        category: "Human",      likelihood: 4, impact: 4, treatment: "Mitigate" },
  { id: "R-002", pt: "Ransomware via RDP exposto",             en: "Ransomware via exposed RDP",              category: "Network",    likelihood: 3, impact: 5, treatment: "Mitigate" },
  { id: "R-003", pt: "Fuga de dados por bucket S3 público",    en: "Data leak via public S3 bucket",          category: "Cloud",      likelihood: 2, impact: 5, treatment: "Mitigate" },
  { id: "R-004", pt: "Indisponibilidade do fornecedor SaaS",   en: "SaaS provider outage",                    category: "Supplier",   likelihood: 3, impact: 3, treatment: "Transfer" },
  { id: "R-005", pt: "Insider threat — administrador",         en: "Insider threat — administrator",          category: "Human",      likelihood: 2, impact: 5, treatment: "Mitigate" },
  { id: "R-006", pt: "Patch crítico não aplicado a tempo",     en: "Critical patch not applied in time",      category: "Vulnerability", likelihood: 4, impact: 4, treatment: "Mitigate" },
  { id: "R-007", pt: "Não conformidade RGPD em processador",   en: "GDPR non-compliance at processor",        category: "Compliance", likelihood: 2, impact: 4, treatment: "Mitigate" },
  { id: "R-008", pt: "DDoS volumétrico ao site público",       en: "Volumetric DDoS on public site",          category: "Network",    likelihood: 3, impact: 3, treatment: "Transfer" },
];

function sevOf(l: number, i: number): Severity {
  const s = l * i;
  if (s >= 16) return "critical";
  if (s >= 12) return "high";
  if (s >= 6) return "medium";
  return "low";
}

const sevColor: Record<Severity, string> = {
  low: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  medium: "text-amber-400 border-amber-400/30 bg-amber-400/5",
  high: "text-orange-400 border-orange-400/30 bg-orange-400/5",
  critical: "text-rose-400 border-rose-400/30 bg-rose-400/5",
};

export default function RiskRegisterPage() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<Severity | "all">("all");

  const rows = useMemo(() => {
    return RISKS.map((r) => ({ ...r, sev: sevOf(r.likelihood, r.impact) }))
      .filter((r) => filter === "all" || r.sev === filter)
      .sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact);
  }, [filter]);

  const totals = useMemo(() => {
    const acc: Record<Severity, number> = { low: 0, medium: 0, high: 0, critical: 0 };
    for (const r of RISKS) acc[sevOf(r.likelihood, r.impact)]++;
    return acc;
  }, []);

  return (
    <PortfolioShell>
      <PageHeader
        eyebrow="GRC"
        title={t("Risk Register", "Risk Register")}
        description={t(
          "Registo de riscos com matriz 5×5, classificação por severidade e plano de tratamento — alinhado com ISO 27005 e RGPD.",
          "Risk register with 5×5 matrix, severity scoring and treatment plan — aligned with ISO 27005 and GDPR.",
        )}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4" style={{ minHeight: 92 }}>
        {(["critical", "high", "medium", "low"] as Severity[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(filter === s ? "all" : s)}
            className={`rounded-xl border bg-card/60 px-4 py-3 text-left transition ${
              filter === s ? sevColor[s] : "border-border/60 hover:border-primary/40"
            }`}
            style={{ minHeight: 88 }}
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {t(
                s === "critical" ? "Crítico" : s === "high" ? "Alto" : s === "medium" ? "Médio" : "Baixo",
                s.charAt(0).toUpperCase() + s.slice(1),
              )}
            </div>
            <div className="mt-1 text-2xl font-bold font-mono tabular-nums">{totals[s]}</div>
          </button>
        ))}
      </div>

      <Panel title={t("Riscos Identificados", "Identified Risks")} icon={<FileBarChart className="h-4 w-4" />}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/40">
                <th className="py-2 pr-3 font-medium">ID</th>
                <th className="py-2 pr-3 font-medium">{t("Risco", "Risk")}</th>
                <th className="py-2 pr-3 font-medium">{t("Categoria", "Category")}</th>
                <th className="py-2 pr-3 font-medium text-center">L</th>
                <th className="py-2 pr-3 font-medium text-center">I</th>
                <th className="py-2 pr-3 font-medium">{t("Severidade", "Severity")}</th>
                <th className="py-2 pr-3 font-medium">{t("Tratamento", "Treatment")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-border/30 hover:bg-secondary/20">
                  <td className="py-2 pr-3 font-mono text-[12px] text-muted-foreground">{r.id}</td>
                  <td className="py-2 pr-3 text-foreground/90">{lang === "pt" ? r.pt : r.en}</td>
                  <td className="py-2 pr-3 text-muted-foreground text-[12px]">{r.category}</td>
                  <td className="py-2 pr-3 text-center font-mono">{r.likelihood}</td>
                  <td className="py-2 pr-3 text-center font-mono">{r.impact}</td>
                  <td className="py-2 pr-3">
                    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono uppercase ${sevColor[r.sev]}`}>
                      {r.sev}
                    </span>
                  </td>
                  <td className="py-2 pr-3 font-mono text-[12px] text-foreground/80">{r.treatment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <p className="text-sm text-muted-foreground py-6 text-center">{t("Sem riscos para o filtro selecionado.", "No risks for the selected filter.")}</p>
        )}
      </Panel>
    </PortfolioShell>
  );
}
