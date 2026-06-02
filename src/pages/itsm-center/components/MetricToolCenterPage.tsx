import { ComponentType, useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft, BookOpen, Calculator as CalculatorIcon, Code2, FileText, HelpCircle, Info,
  Plug, Printer, ScrollText, ShieldAlert, Terminal, Wrench,
} from "lucide-react";
import { ItsmShell } from "../ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { ToolExplainer } from "@/shared/components/ToolExplainer";
import { addToolExplanations } from "@/shared/lib/toolExplanations";
import { MetricReportTemplate, type ReportTemplateSpec } from "./MetricReportTemplate";
import { ExplanationSteps } from "./ExplanationSteps";

/* ───────────────────── Types ─────────────────────── */
export type BiText = { pt: string; en: string };
export type RuleItem = BiText & { descPt: string; descEn: string; stepsPt?: string[]; stepsEn?: string[] };
export type CodeExample = {
  title: string;
  purposePt: string; purposeEn: string;
  code: string;
  stepsPt: string[]; stepsEn: string[];
};
export type SetupField = BiText & { example?: string; helpPt?: string; helpEn?: string };
export type IntegrationItem = BiText & { categoryPt: string; categoryEn: string; descPt: string; descEn: string };

export interface MetricToolMeta {
  key: string;                          // unique id (e.g. "sla.ir")
  family: "sla" | "kpi";
  titlePt: string; titleEn: string;
  subtitlePt: string; subtitleEn: string;
  tagline: string;                      // small badge label e.g. "ITSM · SLA · Cyber"
  accentColor: string;                  // hex for left borders / chips
  norms: string[];                      // e.g. ["NIST 800-61", "ISO 27035"]
  officialUrl?: string;                 // reference link
  summaryPt: string; summaryEn: string;
  setup: {
    prereqsPt: string; prereqsEn: string;
    fields: SetupField[];
  };
  rules: RuleItem[];
  linuxExample: CodeExample;
  windowsExample: CodeExample;
  integrations: IntegrationItem[];
  report: ReportTemplateSpec;
  explanation: {
    whatPt: string; whatEn: string;
    whatBulletsPt?: string[]; whatBulletsEn?: string[];
    preventsPt: string; preventsEn: string;
    preventsBulletsPt?: string[]; preventsBulletsEn?: string[];
    howToPt: string; howToEn: string;
    howToBulletsPt: string[]; howToBulletsEn: string[];
  };
}

interface Props {
  meta: MetricToolMeta;
  /** Interactive calculator widget (the live tool itself). */
  Calculator: ComponentType;
  /** Optional path of the family index to return to. */
  backHref?: string;
}

/* ───────────────────── Component ────────────────── */
export default function MetricToolCenterPage({ meta, Calculator, backHref }: Props) {
  const { t, pick, pickAny } = useLang();
  const [tab, setTab] = useState("summary");

  // Register the tool explanation lazily so ToolExplainer can resolve it.
  addToolExplanations({
    [meta.key]: {
      whatPt: meta.explanation.whatPt, whatEn: meta.explanation.whatEn,
      whatBulletsPt: meta.explanation.whatBulletsPt,
      whatBulletsEn: meta.explanation.whatBulletsEn,
      preventsPt: meta.explanation.preventsPt, preventsEn: meta.explanation.preventsEn,
      preventsBulletsPt: meta.explanation.preventsBulletsPt,
      preventsBulletsEn: meta.explanation.preventsBulletsEn,
      howToPt: meta.explanation.howToPt, howToEn: meta.explanation.howToEn,
      howToBulletsPt: meta.explanation.howToBulletsPt,
      howToBulletsEn: meta.explanation.howToBulletsEn,
    },
  });

  const back = backHref ?? (meta.family === "sla" ? "/itsm-center/sla-tools" : "/itsm-center/kpi-tools");

  /**
   * Print/PDF export — toggles a body class that drives @media print rules:
   * the active calculator tab + the dedicated `.sla-print-only` section are
   * shown, while the sidebar/tabs/navigation are hidden. Cleans up after the
   * print dialog closes (afterprint) so the UI returns to normal.
   */
  const handlePrint = useCallback(() => {
    if (typeof window === "undefined") return;
    document.body.classList.add("sla-print-mode");
    const cleanup = () => {
      document.body.classList.remove("sla-print-mode");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    // Give Radix forceMount a tick to render the hidden tab content.
    window.setTimeout(() => window.print(), 80);
  }, []);

  useEffect(() => () => document.body.classList.remove("sla-print-mode"), []);

  return (
    <ItsmShell>
      <div data-sla-printable>
      {/* Top bar: back + disclaimer */}
      <div className="mb-4 flex items-start justify-between gap-3 no-print">
        <Link to={back} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("Voltar ao índice", "Back to index")}
        </Link>
        <div className="flex items-center gap-2 max-w-md">
          <ToolExplainer toolKey={meta.key} />
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handlePrint}
            aria-label={t("Imprimir ou exportar para PDF", "Print or export to PDF")}
            className="h-8 gap-1.5 min-h-9"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t("Imprimir / PDF", "Print / PDF")}</span>
          </Button>
          <div className="rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1 text-[10px] leading-snug text-warning-foreground/90 flex items-center gap-1.5">
            <ShieldAlert className="h-3 w-3 text-warning shrink-0" />
            <span>{t("Conteúdo educativo. Validar antes de aplicar em produção.", "Educational content. Validate before applying in production.")}</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-mono mb-1" style={{ color: meta.accentColor }}>
          {meta.tagline}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">{pick(meta.titlePt, meta.titleEn)}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{pick(meta.subtitlePt, meta.subtitleEn)}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {meta.norms.map((n) => (
            <Badge key={n} variant="outline" className="text-[10px] font-mono uppercase tracking-wider">{n}</Badge>
          ))}
        </div>
      </header>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="summary"><BookOpen className="h-3.5 w-3.5 mr-1.5" />{t("Resumo", "Summary")}</TabsTrigger>
          <TabsTrigger value="calc"><CalculatorIcon className="h-3.5 w-3.5 mr-1.5" />{t("Calculadora", "Calculator")}</TabsTrigger>
          <TabsTrigger value="setup"><Wrench className="h-3.5 w-3.5 mr-1.5" />{t("Setup", "Setup")}</TabsTrigger>
          <TabsTrigger value="rules"><ScrollText className="h-3.5 w-3.5 mr-1.5" />{t("Regras & boas práticas", "Rules & best practices")}</TabsTrigger>
          <TabsTrigger value="linux"><Terminal className="h-3.5 w-3.5 mr-1.5" />Linux</TabsTrigger>
          <TabsTrigger value="windows"><Code2 className="h-3.5 w-3.5 mr-1.5" />Windows</TabsTrigger>
          <TabsTrigger value="report"><FileText className="h-3.5 w-3.5 mr-1.5" />{t("Modelo de Relatório", "Report Template")}</TabsTrigger>
          <TabsTrigger value="integrations"><Plug className="h-3.5 w-3.5 mr-1.5" />{t("Integrações", "Integrations")}</TabsTrigger>
        </TabsList>

        {/* ───────── Summary ───────── */}
        <TabsContent value="summary" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 shrink-0 mt-0.5" style={{ color: meta.accentColor }} />
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">{t("O que esta ferramenta faz", "What this tool does")}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {pick(meta.summaryPt, meta.summaryEn)}
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <InstructionsCard
                title={t("Instruções de utilização", "How to use it")}
                steps={pickAny(meta.explanation.howToBulletsPt, meta.explanation.howToBulletsEn)}
                accent={meta.accentColor}
              />
              <InstructionsCard
                title={t("O que previne", "What it prevents")}
                steps={pickAny(
                  meta.explanation.preventsBulletsPt ?? [meta.explanation.preventsPt],
                  meta.explanation.preventsBulletsEn ?? [meta.explanation.preventsEn],
                )}
                accent={meta.accentColor}
              />
            </div>
          </div>
        </TabsContent>

        {/* ───────── Calculator ─────────
             forceMount keeps the live calculator in the DOM so it can be
             included in the print output regardless of the active tab. */}
        <TabsContent
          value="calc"
          forceMount
          data-sla-print="visible"
          className="mt-4 data-[state=inactive]:hidden"
        >
          <div className="rounded-xl border border-border/60 bg-card/60 p-5">
            <Calculator />
          </div>
        </TabsContent>

        {/* ───────── Setup ───────── */}
        <TabsContent value="setup" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {pick(meta.setup.prereqsPt, meta.setup.prereqsEn)}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {meta.setup.fields.map((f, i) => (
                <div key={i} className="rounded-md border border-border/40 bg-background/40 p-3">
                  <div className="text-xs font-semibold text-foreground">{pick(f.pt, f.en)}</div>
                  {(f.helpPt || f.helpEn) && (
                    <div className="text-[11px] text-muted-foreground mt-1">{pick(f.helpPt ?? "", f.helpEn ?? "")}</div>
                  )}
                  {f.example && (
                    <code className="block mt-1.5 text-[11px] font-mono text-foreground/80 bg-secondary/40 rounded px-1.5 py-0.5 w-fit">
                      {f.example}
                    </code>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ───────── Rules ───────── */}
        <TabsContent value="rules" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-3">
            {meta.rules.map((r, i) => {
              const steps = pickAny<string[]>(r.stepsPt ?? [], r.stepsEn ?? []);
              const hasSteps = steps.length > 0;
              const ruleTitle = pick(r.pt, r.en);
              const explanationLabel = t(
                `Abrir explicação passo a passo da regra ${i + 1}: ${ruleTitle}`,
                `Open step-by-step explanation for rule ${i + 1}: ${ruleTitle}`,
              );
              return (
                <div
                  key={i}
                  className="border-l-2 pl-3 flex flex-col sm:flex-row items-start sm:justify-between gap-3"
                  style={{ borderColor: meta.accentColor }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-foreground">{i + 1}. {ruleTitle}</div>
                    <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{pick(r.descPt, r.descEn)}</div>
                  </div>
                  {hasSteps && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="shrink-0 h-9 min-h-11 sm:min-h-9 gap-1.5 self-stretch sm:self-auto"
                          aria-label={explanationLabel}
                        >
                          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t("Explicação", "Explanation")}</span>
                        </Button>
                      </DialogTrigger>
                      <DialogContent
                        className="max-w-2xl max-h-[85vh] overflow-y-auto"
                        aria-labelledby={`rule-${i}-title`}
                        aria-describedby={`rule-${i}-desc`}
                      >
                        <DialogHeader>
                          <DialogTitle id={`rule-${i}-title`}>{i + 1}. {ruleTitle}</DialogTitle>
                          <DialogDescription id={`rule-${i}-desc`}>{pick(r.descPt, r.descEn)}</DialogDescription>
                        </DialogHeader>
                        <section className="mt-3" aria-label={t("Passos da explicação", "Explanation steps")}>
                          <h4 className="text-sm font-semibold text-foreground mb-2">
                            {t("Como aplicar — passo a passo", "How to apply — step by step")}
                          </h4>
                          <ExplanationSteps steps={steps} ruleIndex={i} />
                        </section>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
        <TabsContent value="linux" className="mt-4">
          <ExampleCard ex={meta.linuxExample} accent={meta.accentColor} />
        </TabsContent>

        {/* ───────── Windows example ───────── */}
        <TabsContent value="windows" className="mt-4">
          <ExampleCard ex={meta.windowsExample} accent={meta.accentColor} />
        </TabsContent>

        {/* ───────── Report template ───────── */}
        <TabsContent value="report" className="mt-4">
          <MetricReportTemplate spec={meta.report} accent={meta.accentColor} />
        </TabsContent>

        {/* ───────── Integrations ───────── */}
        <TabsContent value="integrations" className="mt-4">
          <div className="rounded-xl border border-border/60 bg-card/60 p-5 space-y-3">
            <p className="text-xs text-muted-foreground">
              {t(
                "Como alimentar esta métrica a partir das ferramentas instaladas (SIEM, monitorização, ITSM).",
                "How to feed this metric from your installed tooling (SIEM, monitoring, ITSM).",
              )}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {meta.integrations.map((it, i) => (
                <div key={i} className="rounded-md border border-border/40 bg-background/40 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="text-sm font-semibold text-foreground truncate">{pick(it.pt, it.en)}</div>
                    <Badge variant="outline" className="text-[9px] font-mono uppercase tracking-wider shrink-0">
                      {pick(it.categoryPt, it.categoryEn)}
                    </Badge>
                  </div>
                  <div className="text-[11px] text-muted-foreground leading-relaxed">{pick(it.descPt, it.descEn)}</div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* ───────── Print-only export (toggled by Print/PDF button) ─────────
           Hidden by default; the `body.sla-print-mode` class + @media print
           rules in index.css reveal it during the print dialog. Reuses the
           same rule data as the on-screen tab so PT/EN content stays in sync. */}
      <section className="sla-print-only hidden mt-6 text-black" aria-label={t("Resumo imprimível", "Printable summary")}>
        <h2 className="text-base font-semibold mb-2">{t("Resumo da ferramenta", "Tool summary")}</h2>
        <p className="text-sm whitespace-pre-line mb-4">{pick(meta.summaryPt, meta.summaryEn)}</p>
        <h3 className="text-base font-semibold mb-2">{t("Regras & passo a passo", "Rules & step-by-step")}</h3>
        <ol className="space-y-3 list-none p-0">
          {meta.rules.map((r, i) => {
            const steps = pickAny<string[]>(r.stepsPt ?? [], r.stepsEn ?? []);
            return (
              <li key={i} className="sla-print-rule">
                <div className="font-semibold text-sm">{i + 1}. {pick(r.pt, r.en)}</div>
                <div className="text-xs mb-1">{pick(r.descPt, r.descEn)}</div>
                {steps.length > 0 && (
                  <ol className="list-decimal pl-5 text-xs space-y-0.5">
                    {steps.map((s, j) => <li key={j}>{s}</li>)}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Footer legal */}
      <div className="mt-6 rounded-xl border border-warning/30 bg-warning/5 p-4 text-xs leading-relaxed flex gap-3 no-print">
        <ShieldAlert className="h-4 w-4 text-warning shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-warning mb-1">{t("Aviso legal · Educativo", "Legal notice · Educational")}</div>
          <ul className="list-disc pl-4 space-y-0.5 text-foreground/85">
            <li>{t("Conteúdo meramente educativo. Calibrar com o playbook interno antes de aplicar.", "Educational content only. Calibrate with your internal playbook before applying.")}</li>
            <li>{t("Marcas e normas citadas são propriedade dos respetivos titulares.", "Brands and standards mentioned are property of their owners.")}</li>
            <li>{t("Os autores não se responsabilizam por uso indevido dos exemplos.", "Authors are not liable for misuse of the examples.")}</li>
          </ul>
        </div>
      </div>
      </div>{/* /data-sla-printable */}
    </ItsmShell>
  );
}

/* ───────────────────── Sub-components ────────────── */
function InstructionsCard({ title, steps, accent }: { title: string; steps: string[]; accent: string }) {
  return (
    <div className="rounded-md border border-border/40 bg-background/40 p-3">
      <div className="text-xs font-semibold mb-1.5" style={{ color: accent }}>{title}</div>
      <ol className="list-decimal pl-5 space-y-1 text-xs text-foreground/85">
        {steps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
    </div>
  );
}

function ExampleCard({ ex, accent }: { ex: CodeExample; accent: string }) {
  const { t, pick, pickAny } = useLang();
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-2">
      <div className="text-xs font-mono uppercase tracking-wider" style={{ color: accent }}>{ex.title}</div>
      <p className="text-xs text-muted-foreground leading-relaxed">{pick(ex.purposePt, ex.purposeEn)}</p>
      <pre className="text-xs bg-secondary/40 rounded-md p-3 overflow-x-auto whitespace-pre-wrap text-foreground/90">{ex.code}</pre>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{t("Passo a passo", "Step by step")}</div>
        <ol className="list-decimal pl-5 space-y-0.5 text-xs text-foreground/85">
          {pickAny<string[]>(ex.stepsPt, ex.stepsEn).map((s, j) => <li key={j}>{s}</li>)}
        </ol>
      </div>
    </div>
  );
}
