import { useMemo, useState } from "react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Timer, Percent, Calculator, Layers, AlarmClock, ShieldCheck,
  Activity, Gauge, Calendar, FileText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   ITSM Center — SLA Tools (10 ferramentas interativas)
   Foco: cálculo, simulação e geração de evidência para Service Level Mgmt
   alinhado a ITIL 5 / ISO/IEC 20000-1:2018.
   ========================================================================= */

type ToolMeta = { id: string; pt: string; en: string; icon: LucideIcon; tags: string[] };

const TOOLS: ToolMeta[] = [
  { id: "uptime",    pt: "Uptime → Downtime",        en: "Uptime → Downtime",       icon: Percent,     tags: ["SLO", "Availability"] },
  { id: "credit",    pt: "Crédito por incumprimento", en: "Service Credit",         icon: Calculator,  tags: ["Penalty", "Contract"] },
  { id: "matrix",    pt: "Matriz Prioridade × Tempo", en: "Priority × Time Matrix", icon: Layers,      tags: ["Response", "Resolve"] },
  { id: "mttr",      pt: "MTTR / MTTA / MTBF",        en: "MTTR / MTTA / MTBF",     icon: AlarmClock,  tags: ["Reliability"] },
  { id: "compliance",pt: "Conformidade SLA",          en: "SLA Compliance",         icon: ShieldCheck, tags: ["Tracking"] },
  { id: "errbudget", pt: "Error Budget (SLO)",        en: "Error Budget (SLO)",     icon: Activity,    tags: ["SRE", "SLO"] },
  { id: "hours",     pt: "Horas de Serviço",          en: "Service Hours",          icon: Calendar,    tags: ["8x5", "24x7"] },
  { id: "ola",       pt: "SLA / OLA / UC mapper",     en: "SLA / OLA / UC mapper",  icon: Gauge,       tags: ["Contracts"] },
  { id: "penalty",   pt: "Estimador de Penalidades",  en: "Penalty Estimator",      icon: Timer,       tags: ["Finance"] },
  { id: "report",    pt: "Gerador de Relatório SLA",  en: "SLA Report Generator",   icon: FileText,    tags: ["Output"] },
];

const num = (v: string, d = 0) => {
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : d;
};
const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : "—");

/* ---------------- Atomic UI ---------------- */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-1">{label}</span>
      {children}
    </label>
  );
}
function NumInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      type="number"
      className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
    />
  );
}
function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
    />
  );
}
function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-3 text-sm font-mono text-foreground/90">
      {children}
    </div>
  );
}

/* ---------------- Tools ---------------- */
function UptimeTool() {
  const { t } = useLang();
  const [pct, setPct] = useState("99.9");
  const p = Math.min(100, Math.max(0, num(pct, 99.9)));
  const downPctYear = (100 - p) / 100;
  const minPerMonth = downPctYear * 30 * 24 * 60;
  const minPerYear  = downPctYear * 365 * 24 * 60;
  const hPerYear    = minPerYear / 60;
  return (
    <div className="grid gap-3 md:grid-cols-[200px_1fr]">
      <Field label={t("Uptime alvo (%)", "Target uptime (%)")}>
        <NumInput value={pct} step="0.001" min={0} max={100} onChange={(e) => setPct(e.target.value)} />
      </Field>
      <ResultBox>
        <div>{t("Downtime / mês", "Downtime / month")}: <b>{fmt(minPerMonth, 1)} min</b> ({fmt(minPerMonth / 60, 2)} h)</div>
        <div>{t("Downtime / ano", "Downtime / year")}: <b>{fmt(minPerYear, 0)} min</b> ({fmt(hPerYear, 2)} h)</div>
        <div className="text-xs text-muted-foreground mt-1">{t("Base 30 dias / 365 dias.", "Basis: 30 d / 365 d.")}</div>
      </ResultBox>
    </div>
  );
}

function CreditTool() {
  const { t } = useLang();
  const [target, setTarget] = useState("99.9");
  const [actual, setActual] = useState("99.2");
  const [fee, setFee] = useState("10000");
  const tg = num(target, 99.9), ac = num(actual, 99.2), f = num(fee, 0);
  const breach = Math.max(0, tg - ac);
  const tier = breach === 0 ? 0 : breach < 0.5 ? 5 : breach < 1 ? 10 : breach < 2 ? 20 : 30;
  const credit = (f * tier) / 100;
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Alvo (%)", "Target (%)")}><NumInput value={target} step="0.01" onChange={(e) => setTarget(e.target.value)} /></Field>
      <Field label={t("Real (%)", "Actual (%)")}><NumInput value={actual} step="0.01" onChange={(e) => setActual(e.target.value)} /></Field>
      <Field label={t("Mensalidade (€)", "Monthly fee (€)")}><NumInput value={fee} step="100" onChange={(e) => setFee(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          {t("Quebra", "Breach")}: <b>{fmt(breach, 2)} pp</b> · {t("Crédito", "Credit")}: <b>{tier}%</b> = <b>€ {fmt(credit, 2)}</b>
          <div className="text-xs text-muted-foreground mt-1">{t("Escalões: <0.5pp=5%, <1pp=10%, <2pp=20%, ≥2pp=30%.", "Tiers: <0.5pp=5%, <1pp=10%, <2pp=20%, ≥2pp=30%.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

const PRIORITY = [
  { id: "P1", respMin: 15,  resHr: 4,   pt: "Crítico",  en: "Critical" },
  { id: "P2", respMin: 30,  resHr: 8,   pt: "Alto",     en: "High" },
  { id: "P3", respMin: 120, resHr: 24,  pt: "Médio",    en: "Medium" },
  { id: "P4", respMin: 240, resHr: 72,  pt: "Baixo",    en: "Low" },
];
function MatrixTool() {
  const { t, pick } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
            <th className="py-2 pr-3">{t("Prioridade", "Priority")}</th>
            <th className="py-2 pr-3">{t("Categoria", "Category")}</th>
            <th className="py-2 pr-3">{t("Resposta (min)", "Response (min)")}</th>
            <th className="py-2 pr-3">{t("Resolução (h)", "Resolution (h)")}</th>
            <th className="py-2 pr-3">{t("Janela", "Window")}</th>
          </tr>
        </thead>
        <tbody>
          {PRIORITY.map((p) => (
            <tr key={p.id} className="border-t border-border/40">
              <td className="py-2 pr-3 font-mono"><Badge variant="outline">{p.id}</Badge></td>
              <td className="py-2 pr-3">{pick(p.pt, p.en)}</td>
              <td className="py-2 pr-3 font-mono">{p.respMin}</td>
              <td className="py-2 pr-3 font-mono">{p.resHr}</td>
              <td className="py-2 pr-3 font-mono text-xs">{p.id === "P1" ? "24x7" : p.id === "P2" ? "24x7" : "8x5"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-2">{t("Matriz típica para Service Desk N1/N2 — ajusta no contrato.", "Typical N1/N2 service desk matrix — tune per contract.")}</p>
    </div>
  );
}

function MttrTool() {
  const { t } = useLang();
  const [downtime, setDowntime] = useState("420"); // min
  const [incidents, setIncidents] = useState("12");
  const [ack, setAck] = useState("85"); // min total
  const [period, setPeriod] = useState("43200"); // min in 30d
  const inc = Math.max(1, num(incidents, 1));
  const mttr = num(downtime, 0) / inc;
  const mtta = num(ack, 0) / inc;
  const mtbf = (num(period, 0) - num(downtime, 0)) / inc;
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Downtime total (min)", "Total downtime (min)")}><NumInput value={downtime} onChange={(e) => setDowntime(e.target.value)} /></Field>
      <Field label={t("Nº incidentes", "Incidents")}><NumInput value={incidents} onChange={(e) => setIncidents(e.target.value)} /></Field>
      <Field label={t("Tempo total ACK (min)", "Total ACK time (min)")}><NumInput value={ack} onChange={(e) => setAck(e.target.value)} /></Field>
      <Field label={t("Período (min)", "Period (min)")}><NumInput value={period} onChange={(e) => setPeriod(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          MTTR: <b>{fmt(mttr, 1)} min</b> · MTTA: <b>{fmt(mtta, 1)} min</b> · MTBF: <b>{fmt(mtbf / 60, 2)} h</b>
        </ResultBox>
      </div>
    </div>
  );
}

function ComplianceTool() {
  const { t } = useLang();
  const [met, setMet] = useState("182");
  const [total, setTotal] = useState("200");
  const m = num(met, 0), tt = Math.max(1, num(total, 1));
  const pct = (m / tt) * 100;
  const status = pct >= 99 ? "OK" : pct >= 95 ? "WARN" : "BREACH";
  const color = status === "OK" ? "text-emerald-400" : status === "WARN" ? "text-amber-400" : "text-red-400";
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Tickets dentro do SLA", "Tickets within SLA")}><NumInput value={met} onChange={(e) => setMet(e.target.value)} /></Field>
      <Field label={t("Total de tickets", "Total tickets")}><NumInput value={total} onChange={(e) => setTotal(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Conformidade", "Compliance")}: <b>{fmt(pct, 2)}%</b> · {t("Estado", "Status")}: <b className={color}>{status}</b>
        </ResultBox>
      </div>
    </div>
  );
}

function ErrorBudgetTool() {
  const { t } = useLang();
  const [slo, setSlo] = useState("99.5");
  const [reqs, setReqs] = useState("1000000");
  const [errs, setErrs] = useState("3200");
  const s = num(slo, 99.5), r = Math.max(1, num(reqs, 1)), e = num(errs, 0);
  const allowed = r * (1 - s / 100);
  const consumed = (e / Math.max(1, allowed)) * 100;
  const remaining = Math.max(0, allowed - e);
  const burn = consumed > 100 ? "🔥 Burned" : consumed > 75 ? "⚠️ High" : "✓ Healthy";
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("SLO (%)", "SLO (%)")}><NumInput value={slo} step="0.01" onChange={(e2) => setSlo(e2.target.value)} /></Field>
      <Field label={t("Pedidos no período", "Requests in period")}><NumInput value={reqs} onChange={(e2) => setReqs(e2.target.value)} /></Field>
      <Field label={t("Erros observados", "Observed errors")}><NumInput value={errs} onChange={(e2) => setErrs(e2.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Budget permitido", "Allowed budget")}: <b>{fmt(allowed, 0)}</b> · {t("Consumido", "Consumed")}: <b>{fmt(consumed, 1)}%</b> · {t("Restante", "Remaining")}: <b>{fmt(remaining, 0)}</b> · {burn}
        </ResultBox>
      </div>
    </div>
  );
}

function ServiceHoursTool() {
  const { t } = useLang();
  const [mode, setMode] = useState("8x5");
  const [holidays, setHolidays] = useState("13");
  const h = num(holidays, 0);
  const annual = mode === "24x7" ? 8760 : mode === "12x7" ? 12 * 7 * 52 : mode === "16x7" ? 16 * 7 * 52 : (8 * 5 * 52) - 8 * h;
  const monthly = annual / 12;
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Cobertura", "Coverage")}>
        <SelectInput value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="8x5">8x5</option>
          <option value="12x7">12x7</option>
          <option value="16x7">16x7</option>
          <option value="24x7">24x7</option>
        </SelectInput>
      </Field>
      <Field label={t("Feriados (PT)", "Holidays (PT)")}><NumInput value={holidays} onChange={(e) => setHolidays(e.target.value)} disabled={mode !== "8x5"} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Horas/ano", "Hours/year")}: <b>{fmt(annual, 0)} h</b> · {t("Horas/mês", "Hours/month")}: <b>{fmt(monthly, 1)} h</b>
        </ResultBox>
      </div>
    </div>
  );
}

function OlaMapperTool() {
  const { t } = useLang();
  const ROWS = useMemo(() => ([
    { type: "SLA", pt: "Cliente externo / negócio",        en: "External customer / business",      ex: "Email response < 4h" },
    { type: "OLA", pt: "Equipas internas (N2 ↔ N3)",        en: "Internal teams (N2 ↔ N3)",          ex: "DBA acks within 30 min" },
    { type: "UC",  pt: "Fornecedor externo (underpinning)", en: "External supplier (underpinning)",  ex: "ISP fix < 6h" },
  ]), []);
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
          <th className="py-2 pr-3">{t("Tipo", "Type")}</th>
          <th className="py-2 pr-3">{t("Entre quem", "Parties")}</th>
          <th className="py-2 pr-3">{t("Exemplo", "Example")}</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.type} className="border-t border-border/40">
            <td className="py-2 pr-3"><Badge variant="outline">{r.type}</Badge></td>
            <td className="py-2 pr-3">{t(r.pt, r.en)}</td>
            <td className="py-2 pr-3 font-mono text-xs text-muted-foreground">{r.ex}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PenaltyTool() {
  const { t } = useLang();
  const [breaches, setBreaches] = useState("3");
  const [perBreach, setPerBreach] = useState("250");
  const [cap, setCap] = useState("2000");
  const b = num(breaches, 0), p = num(perBreach, 0), c = num(cap, 0);
  const raw = b * p;
  const final = c > 0 ? Math.min(raw, c) : raw;
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Nº incumprimentos", "# breaches")}><NumInput value={breaches} onChange={(e) => setBreaches(e.target.value)} /></Field>
      <Field label={t("Penalidade unitária (€)", "Per-breach penalty (€)")}><NumInput value={perBreach} onChange={(e) => setPerBreach(e.target.value)} /></Field>
      <Field label={t("Cap mensal (€, 0=sem)", "Monthly cap (€, 0=none)")}><NumInput value={cap} onChange={(e) => setCap(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          {t("Bruto", "Raw")}: <b>€ {fmt(raw, 2)}</b> · {t("Final (com cap)", "Final (capped)")}: <b>€ {fmt(final, 2)}</b>
        </ResultBox>
      </div>
    </div>
  );
}

function ReportGenTool() {
  const { t } = useLang();
  const [svc, setSvc] = useState("Service Desk");
  const [period, setPeriod] = useState("2026-04");
  const [target, setTarget] = useState("99.5");
  const [actual, setActual] = useState("99.1");
  const [tickets, setTickets] = useState("412");
  const [breaches, setBreaches] = useState("7");
  const out = useMemo(() => (
`# SLA Report — ${svc}
Period: ${period}
Target: ${target}%   Actual: ${actual}%
Tickets handled: ${tickets}    Breaches: ${breaches}
Compliance: ${(((num(tickets) - num(breaches)) / Math.max(1, num(tickets))) * 100).toFixed(2)}%
Notes: educational template — tune to ITIL 5 SLM and ISO/IEC 20000-1 cl.8.3.3.`
  ), [svc, period, target, actual, tickets, breaches]);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Serviço", "Service")}>
        <input value={svc} onChange={(e) => setSvc(e.target.value)} className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm" />
      </Field>
      <Field label={t("Período", "Period")}>
        <input value={period} onChange={(e) => setPeriod(e.target.value)} className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono" />
      </Field>
      <Field label={t("Tickets", "Tickets")}><NumInput value={tickets} onChange={(e) => setTickets(e.target.value)} /></Field>
      <Field label={t("Alvo (%)", "Target (%)")}><NumInput value={target} step="0.01" onChange={(e) => setTarget(e.target.value)} /></Field>
      <Field label={t("Real (%)", "Actual (%)")}><NumInput value={actual} step="0.01" onChange={(e) => setActual(e.target.value)} /></Field>
      <Field label={t("Incumprimentos", "Breaches")}><NumInput value={breaches} onChange={(e) => setBreaches(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <pre className="rounded-lg border border-cyan-500/30 bg-background/80 p-3 text-xs font-mono text-foreground/90 whitespace-pre-wrap">{out}</pre>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(out)}
          className="mt-2 rounded-md border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-mono hover:bg-secondary"
        >
          {t("Copiar", "Copy")}
        </button>
      </div>
    </div>
  );
}

const RENDER: Record<string, () => JSX.Element> = {
  uptime: UptimeTool, credit: CreditTool, matrix: MatrixTool, mttr: MttrTool,
  compliance: ComplianceTool, errbudget: ErrorBudgetTool, hours: ServiceHoursTool,
  ola: OlaMapperTool, penalty: PenaltyTool, report: ReportGenTool,
};

export default function ItsmSlaToolsPage() {
  const { t, pick } = useLang();
  const [tool, setTool] = useState<string>("uptime");
  const Active = RENDER[tool];

  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center · SLA</div>
        <h1 className="text-2xl md:text-3xl font-bold">{t("Ferramentas de SLA", "SLA Tools")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "10 utilitários interativos para Service Level Management — cálculo de uptime, créditos, MTTR/MTBF, error budget, conformidade e geração de relatórios SLA.",
            "10 interactive utilities for Service Level Management — uptime, credits, MTTR/MTBF, error budget, compliance and SLA report generation.",
          )}
        </p>
      </header>

      <Tabs value={tool} onValueChange={setTool} className="w-full">
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1 h-auto mb-4">
          {TOOLS.map((tt) => {
            const I = tt.icon;
            return (
              <TabsTrigger key={tt.id} value={tt.id} className="text-xs gap-1">
                <I className="h-3.5 w-3.5" />{pick(tt.pt, tt.en)}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={tool}>
          <div className="rounded-xl border border-border/60 bg-card/40 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 min-w-0">
                {(() => { const T = TOOLS.find((x) => x.id === tool)!; const I = T.icon; return (
                  <>
                    <div className="rounded-md bg-cyan-500/15 p-1.5 ring-1 ring-cyan-500/30 shrink-0">
                      <I className="h-4 w-4 text-cyan-400" />
                    </div>
                    <h2 className="text-base font-semibold truncate">{pick(T.pt, T.en)}</h2>
                  </>
                ); })()}
              </div>
              <div className="flex flex-wrap gap-1">
                {TOOLS.find((x) => x.id === tool)!.tags.map((tg) => (
                  <Badge key={tg} variant="outline" className="text-[9px] font-mono uppercase tracking-wider">{tg}</Badge>
                ))}
              </div>
            </div>
            <Active />
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3 text-xs text-foreground/90">
        {t(
          "Conteúdo educativo. Ajusta tiers, cap e matrizes ao teu contrato e ao Service Level Management ITIL 5 / ISO/IEC 20000-1 cl. 8.3.3.",
          "Educational content. Tune tiers, cap and matrices to your contract and ITIL 5 SLM / ISO/IEC 20000-1 cl. 8.3.3.",
        )}
      </div>
    </ItsmShell>
  );
}
