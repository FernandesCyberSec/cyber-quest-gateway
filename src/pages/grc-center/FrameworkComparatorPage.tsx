import { useMemo, useState } from "react";
import { GitCompare, Download } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { downloadCsv } from "@/pages/osint-center/components/OsintSubPage";

type Status = "ok" | "partial" | "gap";
type Row = { domainPt: string; domainEn: string; iso: Status; nist: Status; cis: Status };

const ROWS: Row[] = [
  { domainPt: "Políticas de segurança",   domainEn: "Security policies",        iso: "ok",      nist: "ok",      cis: "ok" },
  { domainPt: "Gestão de ativos",         domainEn: "Asset management",         iso: "gap",     nist: "partial", cis: "ok" },
  { domainPt: "Controlo de acessos",      domainEn: "Access control",           iso: "partial", nist: "ok",      cis: "ok" },
  { domainPt: "Criptografia",             domainEn: "Cryptography",             iso: "ok",      nist: "ok",      cis: "partial" },
  { domainPt: "Resposta a incidentes",    domainEn: "Incident response",        iso: "ok",      nist: "ok",      cis: "ok" },
  { domainPt: "Continuidade de negócio",  domainEn: "Business continuity",      iso: "gap",     nist: "partial", cis: "gap" },
  { domainPt: "Gestão de vulnerabilidades", domainEn: "Vulnerability mgmt",     iso: "partial", nist: "ok",      cis: "ok" },
  { domainPt: "Awareness & Training",     domainEn: "Awareness & training",     iso: "ok",      nist: "partial", cis: "ok" },
  { domainPt: "Gestão de fornecedores",   domainEn: "Supplier management",      iso: "partial", nist: "partial", cis: "gap" },
  { domainPt: "Logging & monitorização",  domainEn: "Logging & monitoring",     iso: "ok",      nist: "ok",      cis: "ok" },
];

const STATUS_LABEL: Record<Status, string> = { ok: "Cobertura", partial: "Parcial", gap: "Lacuna" };
const STATUS_LABEL_EN: Record<Status, string> = { ok: "Covered", partial: "Partial", gap: "Gap" };

const cellClass = (s: Status) =>
  s === "ok"
    ? "bg-accent/10 text-accent border-accent/30"
    : s === "partial"
    ? "bg-warning/10 text-warning border-warning/30"
    : "bg-destructive/10 text-destructive border-destructive/30";

export default function FrameworkComparatorPage() {
  const { t, lang } = useLang();
  const [framework, setFramework] = useState<"all" | "iso" | "nist" | "cis">("all");

  const stats = useMemo(() => {
    const out: Record<"iso" | "nist" | "cis", { ok: number; partial: number; gap: number }> = {
      iso: { ok: 0, partial: 0, gap: 0 },
      nist: { ok: 0, partial: 0, gap: 0 },
      cis: { ok: 0, partial: 0, gap: 0 },
    };
    ROWS.forEach((r) => { out.iso[r.iso]++; out.nist[r.nist]++; out.cis[r.cis]++; });
    return out;
  }, []);

  const visibleRows = useMemo(() => {
    if (framework === "all") return ROWS;
    return ROWS.filter((r) => r[framework] !== "ok"); // focus on issues for selected framework
  }, [framework]);

  return (
    <GrcShell>
      <LiveHeader centerName="Framework Comparator" />
      <PageHeader toolKey="framework-comparator"
        eyebrow="GRC · COMPARATOR"
        title={t("Comparador de Frameworks", "Framework Comparator")}
        description={t(
          "Cobertura cruzada ISO 27001 vs NIST CSF vs CIS Controls v8. Identifica lacunas e sobreposições por domínio.",
          "Cross-coverage ISO 27001 vs NIST CSF vs CIS Controls v8. Surfaces gaps and overlaps by domain.",
        )}
      />

      <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {(["iso", "nist", "cis"] as const).map((k) => (
          <div key={k} className="rounded-xl border border-border/60 bg-card/60 px-4 py-3">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {k === "iso" ? "ISO 27001" : k === "nist" ? "NIST CSF" : "CIS v8"}
            </div>
            <div className="mt-2 flex items-center gap-3 text-xs font-mono">
              <span className="text-accent">{stats[k].ok} {t("ok", "ok")}</span>
              <span className="text-warning">{stats[k].partial} {t("parcial", "partial")}</span>
              <span className="text-destructive">{stats[k].gap} {t("lacuna", "gap")}</span>
            </div>
          </div>
        ))}
      </div>

      <Panel
        title={t("Matriz de cobertura", "Coverage matrix")}
        subtitle={`${visibleRows.length}/${ROWS.length}`}
        icon={<GitCompare className="h-4 w-4" />}
        accent="accent"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1" role="group" aria-label={t("Foco por framework", "Focus by framework")}>
            {(["all", "iso", "nist", "cis"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFramework(f)}
                className={`h-7 px-2.5 rounded text-[11px] uppercase tracking-wider border transition-colors ${
                  framework === f
                    ? "bg-accent/15 border-accent/40 text-accent"
                    : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "all" ? t("Todos", "All") : f === "iso" ? "ISO" : f === "nist" ? "NIST" : "CIS"}
                {f !== "all" && <span className="ml-1 opacity-60">({t("foco lacunas", "gaps focus")})</span>}
              </button>
            ))}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              downloadCsv(
                "framework-comparator.csv",
                visibleRows.map((r) => ({
                  domain: lang === "pt" ? r.domainPt : r.domainEn,
                  iso: r.iso,
                  nist: r.nist,
                  cis: r.cis,
                })),
              )
            }
          >
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">{t("Domínio", "Domain")}</th>
                <th className="py-2 pr-3 text-center">ISO 27001</th>
                <th className="py-2 pr-3 text-center">NIST CSF</th>
                <th className="py-2 text-center">CIS v8</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {visibleRows.map((r) => (
                <tr key={r.domainEn} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 text-foreground/90">{lang === "pt" ? r.domainPt : r.domainEn}</td>
                  {(["iso", "nist", "cis"] as const).map((k) => (
                    <td key={k} className="py-1.5 pr-3 text-center">
                      <span className={`inline-flex items-center justify-center rounded border px-2 py-0.5 text-[10px] uppercase tracking-wider ${cellClass(r[k])}`}>
                        {lang === "pt" ? STATUS_LABEL[r[k]] : STATUS_LABEL_EN[r[k]]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
