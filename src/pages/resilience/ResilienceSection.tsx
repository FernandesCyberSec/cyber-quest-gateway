import { useCallback, useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, FileText, ListChecks, GraduationCap, LayoutDashboard, Download, Printer, RotateCcw, CheckCircle2, Circle, Copy } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StudyController } from "@/pages/itsm-center/components/StudyController";
import { toast } from "sonner";
import type { DomainConfig, ReportTemplate } from "./types";
import { RISK } from "./data/riskData";
import { BCM } from "./data/bcmData";
import { AUDIT } from "./data/auditData";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import CyberRiskPage from "@/pages/cyber-risk/CyberRiskPage";

export type View = "overview" | "standards" | "templates" | "checklists" | "study" | "cyber-assessment" | "cyber-management";

const NAV: { view: View; path: string; pt: string; en: string; icon: typeof BookOpen; riskOnly?: boolean }[] = [
  { view: "overview", path: "", pt: "Visão Geral", en: "Overview", icon: LayoutDashboard },
  { view: "standards", path: "/normas", pt: "Normas", en: "Standards", icon: BookOpen },
  { view: "templates", path: "/templates", pt: "Modelos de Relatório", en: "Report Templates", icon: FileText },
  { view: "checklists", path: "/checklists", pt: "Checklists por Cenário", en: "Scenario Checklists", icon: ListChecks },
  { view: "study", path: "/estudo", pt: "Estudo (Quiz & Flashcards)", en: "Study (Quiz & Flashcards)", icon: GraduationCap },
  { view: "cyber-assessment", path: "/cyber-risk-assessment", pt: "Cyber Risk Assessment", en: "Cyber Risk Assessment", icon: ShieldAlert, riskOnly: true },
  { view: "cyber-management", path: "/cyber-risk-management", pt: "Cyber Risk Management", en: "Cyber Risk Management", icon: ShieldCheck, riskOnly: true },
];

function templateToMarkdown(tpl: ReportTemplate, pick: (pt: string, en: string) => string): string {
  const lines = [`# ${pick(tpl.titlePt, tpl.titleEn)}`, "", `> ${pick(tpl.purposePt, tpl.purposeEn)}`, `> ${pick("Base normativa", "Standard basis")}: ${tpl.basis}`, ""];
  lines.push(`**${pick("Organização", "Organisation")}:** ____  **${pick("Versão", "Version")}:** ____  **${pick("Data", "Date")}:** ____  **${pick("Classificação", "Classification")}:** ____`, "");
  for (const s of tpl.sections) {
    lines.push(`## ${pick(s.headingPt, s.headingEn)}`, "");
    const fields = pick("x", "y") === "x" ? s.fieldsPt : s.fieldsEn;
    for (const f of fields) lines.push(f.includes("|") ? `| ${f} |\n|${f.split("|").map(() => "---").join("|")}|\n| ${f.split("|").map(() => " ").join("|")} |` : `- ${f}: ____________________`);
    lines.push("");
  }
  return lines.join("\n");
}

function Overview({ c }: { c: DomainConfig }) {
  const { pick } = useLang();
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">{pick(c.introPt, c.introEn)}</p>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {c.lifecycle.map((s, i) => (
          <li key={s.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="font-mono text-[11px] text-primary mb-1">{String(i + 1).padStart(2, "0")}</div>
            <div className="font-semibold text-foreground">{pick(s.pt, s.en)}</div>
            <p className="mt-1 text-[13px] text-muted-foreground">{pick(s.descPt, s.descEn)}</p>
          </li>
        ))}
      </ol>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          [c.standards.length, pick("normas", "standards")],
          [c.templates.length, pick("modelos de relatório", "report templates")],
          [c.scenarios.length, pick("cenários com checklist", "scenario checklists")],
        ].map(([n, l]) => (
          <div key={String(l)} className="rounded-xl border border-border/60 bg-card/40 p-4 text-center">
            <div className="text-2xl font-bold text-primary">{n}</div>
            <div className="text-xs text-muted-foreground">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Standards({ c }: { c: DomainConfig }) {
  const { pick } = useLang();
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {c.standards.map((s) => (
        <article key={s.code} className="rounded-xl border border-border/60 bg-card/50 p-4">
          <div className="font-mono text-xs text-primary">{s.code}</div>
          <h2 className="font-semibold text-foreground mt-0.5">{pick(s.titlePt, s.titleEn)}</h2>
          <p className="text-[13px] text-muted-foreground mt-1">{pick(s.scopePt, s.scopeEn)}</p>
          <ul className="mt-3 space-y-1.5">
            {(pick("x", "y") === "x" ? s.keyPt : s.keyEn).map((k) => (
              <li key={k} className="flex gap-2 text-[13px] text-foreground/90"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />{k}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function Templates({ c }: { c: DomainConfig }) {
  const { t, pick, lang } = useLang();
  const [exporting, setExporting] = useState(false);
  const [active, setActive] = useState(c.templates[0].id);
  const tpl = c.templates.find((x) => x.id === active) ?? c.templates[0];
  const md = useMemo(() => templateToMarkdown(tpl, pick), [tpl, pick]);
  const download = () => {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${c.key}-${tpl.id}.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const downloadPdf = async () => {
    setExporting(true);
    try {
      const { createTemplatePdf } = await import("./templatePdf");
      createTemplatePdf(tpl, lang === "pt" ? "pt" : "en").save(`${c.key}-${tpl.id}.pdf`);
    } catch {
      toast.error(t("Não foi possível gerar o PDF. Tenta novamente.", "Could not generate the PDF. Please try again."));
    } finally {
      setExporting(false);
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {c.templates.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === active} onClick={() => setActive(x.id)}
            className={`rounded-md border px-3 py-1.5 text-xs min-h-[36px] ${x.id === active ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"}`}>
            {pick(x.titlePt, x.titleEn)}
          </button>
        ))}
      </div>
      <article className="rounded-xl border border-border/60 bg-card/50 p-5 print:border-0">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{pick(tpl.titlePt, tpl.titleEn)}</h2>
            <p className="text-[13px] text-muted-foreground">{pick(tpl.purposePt, tpl.purposeEn)}</p>
            <p className="font-mono text-[11px] text-primary mt-1">{tpl.basis}</p>
          </div>
          <div className="flex gap-2 print:hidden">
            <Button size="sm" variant="outline" onClick={() => { void navigator.clipboard.writeText(md); toast.success(t("Copiado", "Copied")); }}><Copy className="h-3.5 w-3.5 mr-1.5" />{t("Copiar", "Copy")}</Button>
            <Button size="sm" variant="outline" onClick={download}><Download className="h-3.5 w-3.5 mr-1.5" />.md</Button>
            <Button size="sm" variant="outline" onClick={downloadPdf} disabled={exporting}><Download className="h-3.5 w-3.5 mr-1.5" />PDF</Button>
          </div>
        </div>
        <div className="space-y-4">
          {tpl.sections.map((s) => (
            <section key={s.headingEn}>
              <h3 className="text-sm font-semibold text-foreground border-b border-border/50 pb-1 mb-2">{pick(s.headingPt, s.headingEn)}</h3>
              <ul className="space-y-1.5">
                {(pick("x", "y") === "x" ? s.fieldsPt : s.fieldsEn).map((f) =>
                  f.includes("|") ? (
                    <li key={f} className="overflow-x-auto">
                      <table className="w-full text-[12px] border border-border/60">
                        <thead><tr>{f.split("|").map((h) => <th key={h} className="border border-border/60 px-2 py-1 text-left font-medium bg-muted/40">{h.trim()}</th>)}</tr></thead>
                        <tbody><tr>{f.split("|").map((h) => <td key={h} className="border border-border/60 px-2 py-3" />)}</tr></tbody>
                      </table>
                    </li>
                  ) : (
                    <li key={f} className="text-[13px] text-foreground/90 flex gap-2"><span className="text-muted-foreground">▸</span><span className="flex-1">{f}<span className="block border-b border-dashed border-border/70 mt-3" /></span></li>
                  ),
                )}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

function Checklists({ c }: { c: DomainConfig }) {
  const { t, pick } = useLang();
  const LS = `${c.key}-scenario-checklists`;
  const [active, setActive] = useState(c.scenarios[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(LS) ?? "{}")); } catch { setDone({}); } }, [LS]);
  const persist = useCallback((n: Record<string, boolean>) => { setDone(n); try { localStorage.setItem(LS, JSON.stringify(n)); } catch { /* ignore */ } }, [LS]);
  const sc = c.scenarios.find((s) => s.id === active) ?? c.scenarios[0];
  const keys = sc.phases.flatMap((p, pi) => p.items.map((_, ii) => `${sc.id}:${pi}:${ii}`));
  const completed = keys.filter((k) => done[k]).length;
  const pct = keys.length ? Math.round((completed / keys.length) * 100) : 0;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {c.scenarios.map((s) => (
          <button key={s.id} role="tab" aria-selected={s.id === active} onClick={() => setActive(s.id)}
            className={`rounded-md border px-3 py-1.5 text-xs min-h-[36px] ${s.id === active ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"}`}>
            {pick(s.titlePt, s.titleEn)}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-border/60 bg-card/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <h2 className="font-semibold text-foreground">{pick(sc.titlePt, sc.titleEn)}</h2>
            <p className="text-[13px] text-muted-foreground">{pick(sc.contextPt, sc.contextEn)}</p>
          </div>
          <div className="flex gap-2 print:hidden">
            <Button size="sm" variant="outline" onClick={() => window.print()}><Printer className="h-3.5 w-3.5 mr-1.5" />PDF</Button>
            <Button size="sm" variant="outline" onClick={() => { const n = { ...done }; keys.forEach((k) => delete n[k]); persist(n); }}><RotateCcw className="h-3.5 w-3.5 mr-1.5" />{t("Reiniciar", "Reset")}</Button>
          </div>
        </div>
        <div className="text-xs text-muted-foreground mb-1">{completed}/{keys.length} ({pct}%)</div>
        <Progress value={pct} />
      </div>
      {sc.phases.map((p, pi) => (
        <section key={p.titleEn} className="rounded-xl border border-border/60 bg-card/40 p-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">{pick(p.titlePt, p.titleEn)}</h3>
          <ul className="space-y-2">
            {p.items.map((it, ii) => {
              const k = `${sc.id}:${pi}:${ii}`;
              const on = !!done[k];
              return (
                <li key={k}>
                  <button type="button" aria-pressed={on} onClick={() => persist({ ...done, [k]: !on })}
                    className={`w-full text-left flex gap-3 rounded-lg border p-3 min-h-[44px] ${on ? "border-primary/40 bg-primary/5" : "border-border/60 hover:border-primary/40"}`}>
                    {on ? <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" /> : <Circle className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />}
                    <span className={`text-sm ${on ? "line-through text-foreground/70" : "text-foreground"}`}>{pick(it.pt, it.en)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="text-[11px] text-muted-foreground">{t("O progresso fica apenas neste navegador.", "Progress stays in this browser only.")}</p>
    </div>
  );
}

export function ResilienceSection({ domain, view }: { domain: "risk" | "bcm" | "audit"; view: View }) {
  const { t, pick } = useLang();
  const c = domain === "risk" ? RISK : domain === "audit" ? AUDIT : BCM;
  const current = NAV.find((n) => n.view === view) ?? NAV[0];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside className="rounded-xl border border-border/60 bg-card/40 p-3 lg:sticky lg:top-20 lg:self-start print:hidden" aria-label={pick(c.namePt, c.nameEn)}>
        <div className="px-2 pb-3 mb-2 border-b border-border/50">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">{pick(c.kickerPt, c.kickerEn)}</div>
          <h2 className="text-sm font-semibold text-foreground">{pick(c.namePt, c.nameEn)}</h2>
        </div>
        <nav className="space-y-0.5">
          {NAV.filter((n) => !n.riskOnly || domain === "risk").map((n) => {
            const I = n.icon;
            return (
              <NavLink key={n.view} to={c.base + n.path} end
                className={({ isActive }) => `flex items-center gap-2 rounded-md px-2.5 py-2 text-[13px] ${isActive ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"}`}>
                <I className="h-3.5 w-3.5" aria-hidden="true" /><span>{pick(n.pt, n.en)}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
      <section className="min-w-0">
        {view === "cyber-assessment" || view === "cyber-management" ? (
          <CyberRiskPage key={view} mode={view === "cyber-assessment" ? "assessment" : "management"} />
        ) : (<>
        <header className="mb-6">
          <div className="text-[10px] uppercase tracking-[0.18em] text-primary font-mono mb-1">{pick(c.namePt, c.nameEn)}</div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">{pick(current.pt, current.en)}</h1>
        </header>
        {view === "overview" && <Overview c={c} />}
        {view === "standards" && <Standards c={c} />}
        {view === "templates" && <Templates c={c} />}
        {view === "checklists" && <Checklists c={c} />}
        {view === "study" && (
          <StudyController toolKey={`${c.key}-center`} toolName={t(c.namePt, c.nameEn)} flashcards={c.flashcards} quizQuestions={c.quiz} />
        )}
        </>)}
      </section>
    </div>
  );
}

export default ResilienceSection;
