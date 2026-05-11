import { useMemo, useState } from "react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Eye, AlarmClock, Filter, Layers, Bug, Mail,
  Target, Activity, ShieldCheck, BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   ITSM Center — KPI Tools (cibersegurança)
   10 indicadores chave para SOC / IR / Vuln Mgmt / Awareness.
   ========================================================================= */

type ToolMeta = { id: string; pt: string; en: string; icon: LucideIcon; tags: string[] };

const TOOLS: ToolMeta[] = [
  { id: "mttd",     pt: "MTTD — Detecção",                en: "MTTD — Detection",            icon: Eye,         tags: ["SOC"] },
  { id: "mttr",     pt: "MTTR — Resposta",                en: "MTTR — Response",             icon: AlarmClock,  tags: ["IR"] },
  { id: "fpr",      pt: "False Positive Rate",            en: "False Positive Rate",         icon: Filter,      tags: ["SIEM"] },
  { id: "alert",    pt: "Alert → Incident ratio",         en: "Alert → Incident ratio",      icon: Layers,      tags: ["Triage"] },
  { id: "patch",    pt: "Patch Coverage",                 en: "Patch Coverage",              icon: ShieldCheck, tags: ["VM", "CIS-7"] },
  { id: "vulnage",  pt: "Vulnerability Aging (CVSS)",     en: "Vulnerability Aging (CVSS)",  icon: Bug,         tags: ["VM"] },
  { id: "phish",    pt: "Phishing Click Rate",            en: "Phishing Click Rate",         icon: Mail,        tags: ["Awareness"] },
  { id: "attack",   pt: "ATT&CK Coverage",                en: "ATT&CK Coverage",             icon: Target,      tags: ["MITRE"] },
  { id: "util",     pt: "Utilização do Analista SOC",     en: "SOC Analyst Utilization",     icon: Activity,    tags: ["Capacity"] },
  { id: "scoreboard", pt: "Scoreboard de KPIs cyber",     en: "Cyber KPI Scoreboard",        icon: BarChart3,   tags: ["Dashboard"] },
];

const num = (v: string, d = 0) => {
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : d;
};
const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : "—");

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
function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-3 text-sm font-mono text-foreground/90">
      {children}
    </div>
  );
}
function statusFor(v: number, good: number, warn: number, higherIsBetter = true) {
  if (higherIsBetter) {
    if (v >= good) return { label: "GOOD", cls: "text-emerald-400" };
    if (v >= warn) return { label: "WARN", cls: "text-amber-400" };
    return { label: "POOR", cls: "text-red-400" };
  }
  if (v <= good) return { label: "GOOD", cls: "text-emerald-400" };
  if (v <= warn) return { label: "WARN", cls: "text-amber-400" };
  return { label: "POOR", cls: "text-red-400" };
}

/* ---------------- Tools ---------------- */
function MttdTool() {
  const { t } = useLang();
  const [tot, setTot] = useState("420");
  const [n, setN] = useState("12");
  const v = num(tot) / Math.max(1, num(n, 1));
  const s = statusFor(v, 60, 240, false);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Tempo total deteção (min)", "Total detection time (min)")}><NumInput value={tot} onChange={(e) => setTot(e.target.value)} /></Field>
      <Field label={t("Nº incidentes", "Incidents")}><NumInput value={n} onChange={(e) => setN(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>MTTD: <b>{fmt(v, 1)} min</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≤60 min)", "(target ≤60 min)")}</span></ResultBox>
      </div>
    </div>
  );
}

function MttrTool() {
  const { t } = useLang();
  const [tot, setTot] = useState("2400");
  const [n, setN] = useState("12");
  const v = num(tot) / Math.max(1, num(n, 1));
  const s = statusFor(v, 240, 720, false);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Tempo total resposta (min)", "Total response time (min)")}><NumInput value={tot} onChange={(e) => setTot(e.target.value)} /></Field>
      <Field label={t("Nº incidentes", "Incidents")}><NumInput value={n} onChange={(e) => setN(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>MTTR: <b>{fmt(v, 1)} min</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≤4h)", "(target ≤4h)")}</span></ResultBox>
      </div>
    </div>
  );
}

function FprTool() {
  const { t } = useLang();
  const [fp, setFp] = useState("180");
  const [tot, setTot] = useState("420");
  const v = (num(fp) / Math.max(1, num(tot, 1))) * 100;
  const s = statusFor(v, 20, 40, false);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Falsos positivos", "False positives")}><NumInput value={fp} onChange={(e) => setFp(e.target.value)} /></Field>
      <Field label={t("Total de alertas", "Total alerts")}><NumInput value={tot} onChange={(e) => setTot(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>FPR: <b>{fmt(v, 1)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≤20%)", "(target ≤20%)")}</span></ResultBox>
      </div>
    </div>
  );
}

function AlertRatioTool() {
  const { t } = useLang();
  const [alerts, setAlerts] = useState("420");
  const [inc, setInc] = useState("12");
  const ratio = num(alerts) / Math.max(1, num(inc, 1));
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Alertas no período", "Alerts in period")}><NumInput value={alerts} onChange={(e) => setAlerts(e.target.value)} /></Field>
      <Field label={t("Incidentes confirmados", "Confirmed incidents")}><NumInput value={inc} onChange={(e) => setInc(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>{t("Rácio alerta/incidente", "Alert/incident ratio")}: <b>{fmt(ratio, 1)} : 1</b> <span className="text-xs text-muted-foreground">{t("(alvo 10–30:1; >50:1 = ruído)", "(target 10–30:1; >50:1 = noise)")}</span></ResultBox>
      </div>
    </div>
  );
}

function PatchCovTool() {
  const { t } = useLang();
  const [done, setDone] = useState("184");
  const [tot, setTot] = useState("210");
  const v = (num(done) / Math.max(1, num(tot, 1))) * 100;
  const s = statusFor(v, 95, 85);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Endpoints com patch", "Patched endpoints")}><NumInput value={done} onChange={(e) => setDone(e.target.value)} /></Field>
      <Field label={t("Endpoints totais", "Total endpoints")}><NumInput value={tot} onChange={(e) => setTot(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>{t("Cobertura", "Coverage")}: <b>{fmt(v, 2)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">CIS Control 7 (≥95%)</span></ResultBox>
      </div>
    </div>
  );
}

function VulnAgeTool() {
  const { t } = useLang();
  const [crit, setCrit] = useState("3");
  const [high, setHigh] = useState("12");
  const [med, setMed]   = useState("48");
  const [low, setLow]   = useState("120");
  // Weighted age score: lower is better
  const c = num(crit), h = num(high), m = num(med), l = num(low);
  const wScore = c * 9 + h * 5 + m * 2 + l * 0.5;
  const status = c > 0 ? "🔴 Critical aged > 0" : h > 5 ? "🟠 High backlog" : "🟢 Acceptable";
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Críticas >7d", "Critical >7d")}><NumInput value={crit} onChange={(e) => setCrit(e.target.value)} /></Field>
      <Field label={t("Altas >30d", "High >30d")}><NumInput value={high} onChange={(e) => setHigh(e.target.value)} /></Field>
      <Field label={t("Médias >90d", "Medium >90d")}><NumInput value={med} onChange={(e) => setMed(e.target.value)} /></Field>
      <Field label={t("Baixas >180d", "Low >180d")}><NumInput value={low} onChange={(e) => setLow(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>{t("Score ponderado", "Weighted score")}: <b>{fmt(wScore, 1)}</b> · {status} <span className="text-xs text-muted-foreground">{t("(pesos 9/5/2/0.5)", "(weights 9/5/2/0.5)")}</span></ResultBox>
      </div>
    </div>
  );
}

function PhishClickTool() {
  const { t } = useLang();
  const [sent, setSent] = useState("500");
  const [opened, setOpened] = useState("210");
  const [clicked, setClicked] = useState("38");
  const [reported, setReported] = useState("145");
  const open = (num(opened) / Math.max(1, num(sent, 1))) * 100;
  const click = (num(clicked) / Math.max(1, num(sent, 1))) * 100;
  const rep = (num(reported) / Math.max(1, num(sent, 1))) * 100;
  const sClick = statusFor(click, 5, 12, false);
  const sRep = statusFor(rep, 25, 10);
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Enviados", "Sent")}><NumInput value={sent} onChange={(e) => setSent(e.target.value)} /></Field>
      <Field label={t("Abertos", "Opened")}><NumInput value={opened} onChange={(e) => setOpened(e.target.value)} /></Field>
      <Field label={t("Clicados", "Clicked")}><NumInput value={clicked} onChange={(e) => setClicked(e.target.value)} /></Field>
      <Field label={t("Reportados", "Reported")}><NumInput value={reported} onChange={(e) => setReported(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          Open: <b>{fmt(open, 1)}%</b> · Click: <b className={sClick.cls}>{fmt(click, 1)}%</b> · Report: <b className={sRep.cls}>{fmt(rep, 1)}%</b>
          <div className="text-xs text-muted-foreground mt-1">{t("Alvo: click ≤5%, report ≥25% (ENISA Awareness).", "Target: click ≤5%, report ≥25% (ENISA Awareness).")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

function AttackCovTool() {
  const { t } = useLang();
  const [covered, setCovered] = useState("142");
  const [total, setTotal] = useState("201");
  const v = (num(covered) / Math.max(1, num(total, 1))) * 100;
  const s = statusFor(v, 70, 50);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Técnicas com deteção", "Techniques with detection")}><NumInput value={covered} onChange={(e) => setCovered(e.target.value)} /></Field>
      <Field label={t("Total relevantes", "Total relevant")}><NumInput value={total} onChange={(e) => setTotal(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>ATT&CK Coverage: <b>{fmt(v, 1)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("Mapeia regras Sigma/Suricata a TTPs.", "Map Sigma/Suricata rules to TTPs.")}</span></ResultBox>
      </div>
    </div>
  );
}

function UtilTool() {
  const { t } = useLang();
  const [prod, setProd] = useState("110");
  const [avail, setAvail] = useState("160");
  const v = (num(prod) / Math.max(1, num(avail, 1))) * 100;
  const s = statusFor(v, 75, 60);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Horas em casos/triagem", "Hours on cases/triage")}><NumInput value={prod} onChange={(e) => setProd(e.target.value)} /></Field>
      <Field label={t("Horas disponíveis", "Available hours")}><NumInput value={avail} onChange={(e) => setAvail(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>{t("Utilização", "Utilization")}: <b>{fmt(v, 1)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(óptimo 70–85%; >90% = burnout)", "(optimal 70–85%; >90% = burnout)")}</span></ResultBox>
      </div>
    </div>
  );
}

function ScoreboardTool() {
  const { t } = useLang();
  const [mttd, setMttd] = useState("45");      // ≤60
  const [mttr, setMttr] = useState("180");     // ≤240
  const [fpr, setFpr]   = useState("18");      // ≤20
  const [patch, setPatch] = useState("96");    // ≥95
  const [click, setClick] = useState("4");     // ≤5
  const items = useMemo(() => ([
    { k: "MTTD",  v: num(mttd),  target: 60,  hib: false, set: setMttd,  val: mttd,  unit: "min" },
    { k: "MTTR",  v: num(mttr),  target: 240, hib: false, set: setMttr,  val: mttr,  unit: "min" },
    { k: "FPR",   v: num(fpr),   target: 20,  hib: false, set: setFpr,   val: fpr,   unit: "%" },
    { k: "Patch", v: num(patch), target: 95,  hib: true,  set: setPatch, val: patch, unit: "%" },
    { k: "Click", v: num(click), target: 5,   hib: false, set: setClick, val: click, unit: "%" },
  ]), [mttd, mttr, fpr, patch, click]);
  const score = items.reduce((acc, i) => acc + (i.hib ? (i.v >= i.target ? 1 : 0) : (i.v <= i.target ? 1 : 0)), 0);
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-5">
        {items.map((i) => (
          <Field key={i.k} label={`${i.k} (${i.hib ? "≥" : "≤"}${i.target}${i.unit})`}>
            <NumInput value={i.val} onChange={(e) => i.set(e.target.value)} />
          </Field>
        ))}
      </div>
      <div className="grid gap-2 md:grid-cols-5">
        {items.map((i) => {
          const ok = i.hib ? i.v >= i.target : i.v <= i.target;
          return (
            <div key={i.k} className={`rounded-lg border p-3 text-center font-mono ${ok ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-400" : "border-red-500/40 bg-red-500/5 text-red-400"}`}>
              <div className="text-xs uppercase tracking-wider">{i.k}</div>
              <div className="text-2xl font-bold">{fmt(i.v, 0)}{i.unit}</div>
              <div className="text-[10px]">{ok ? "✓ OK" : "✗ MISS"}</div>
            </div>
          );
        })}
      </div>
      <ResultBox>{t("Score global", "Overall score")}: <b>{score}/{items.length}</b></ResultBox>
    </div>
  );
}

const RENDER: Record<string, () => JSX.Element> = {
  mttd: MttdTool, mttr: MttrTool, fpr: FprTool, alert: AlertRatioTool, patch: PatchCovTool,
  vulnage: VulnAgeTool, phish: PhishClickTool, attack: AttackCovTool, util: UtilTool, scoreboard: ScoreboardTool,
};

export default function ItsmKpiToolsPage() {
  const { t, pick } = useLang();
  const [tool, setTool] = useState<string>("mttd");
  const Active = RENDER[tool];

  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center · KPI · Cyber</div>
        <h1 className="text-2xl md:text-3xl font-bold">{t("Ferramentas de KPI — Cibersegurança", "KPI Tools — Cybersecurity")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "10 calculadoras e mini-dashboards para indicadores SOC/IR/Vuln Mgmt: MTTD, MTTR, FPR, Alert/Incident, Patch Coverage, Vuln Aging, Phishing Click Rate, ATT&CK Coverage e scoreboard global.",
            "10 calculators and mini-dashboards for SOC/IR/Vuln Mgmt indicators: MTTD, MTTR, FPR, Alert/Incident, Patch Coverage, Vuln Aging, Phishing Click Rate, ATT&CK Coverage and overall scoreboard.",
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
          "Conteúdo educativo. Alvos ilustrativos — calibra com o teu baseline e os objetivos do SOC (NIST CSF 2.0, ENISA, MITRE).",
          "Educational content. Illustrative targets — calibrate against your baseline and SOC objectives (NIST CSF 2.0, ENISA, MITRE).",
        )}
      </div>
    </ItsmShell>
  );
}
