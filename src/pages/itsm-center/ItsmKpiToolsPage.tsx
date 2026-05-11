import { useMemo, useState } from "react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Smile, Star, TrendingUp, Layers, Repeat, RefreshCw,
  CircleDollarSign, Activity, Gauge, BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   ITSM Center — KPI Tools (10 ferramentas interativas)
   Indicadores chave para Service Desk, Change e Continual Improvement
   alinhados a ITIL 5 / ISO/IEC 20000-1.
   ========================================================================= */

type ToolMeta = { id: string; pt: string; en: string; icon: LucideIcon; tags: string[] };

const TOOLS: ToolMeta[] = [
  { id: "fcr",     pt: "FCR — First Contact Resolution", en: "FCR — First Contact Resolution", icon: Repeat,             tags: ["Service Desk"] },
  { id: "csat",    pt: "CSAT — Satisfação",              en: "CSAT — Satisfaction",            icon: Smile,              tags: ["Customer"] },
  { id: "nps",     pt: "NPS — Net Promoter Score",       en: "NPS — Net Promoter Score",       icon: Star,               tags: ["Customer"] },
  { id: "aging",   pt: "Ticket Aging",                   en: "Ticket Aging",                   icon: Layers,             tags: ["Backlog"] },
  { id: "trend",   pt: "Backlog Trend",                  en: "Backlog Trend",                  icon: TrendingUp,         tags: ["Trend"] },
  { id: "change",  pt: "Change Success Rate",            en: "Change Success Rate",            icon: RefreshCw,          tags: ["Change"] },
  { id: "reopen",  pt: "Reopen Rate",                    en: "Reopen Rate",                    icon: Repeat,             tags: ["Quality"] },
  { id: "cost",    pt: "Custo por Ticket",               en: "Cost per Ticket",                icon: CircleDollarSign,   tags: ["Finance"] },
  { id: "util",    pt: "Utilização do Agente",           en: "Agent Utilization",              icon: Activity,           tags: ["Capacity"] },
  { id: "scoreboard", pt: "Scoreboard de KPIs",          en: "KPI Scoreboard",                 icon: BarChart3,          tags: ["Dashboard"] },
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
function FcrTool() {
  const { t } = useLang();
  const [solved, setSolved] = useState("145");
  const [total, setTotal] = useState("220");
  const v = (num(solved) / Math.max(1, num(total, 1))) * 100;
  const s = statusFor(v, 75, 60);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Resolvidos no 1.º contacto", "Solved on first contact")}><NumInput value={solved} onChange={(e) => setSolved(e.target.value)} /></Field>
      <Field label={t("Total de contactos", "Total contacts")}><NumInput value={total} onChange={(e) => setTotal(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>FCR: <b>{fmt(v, 2)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≥75%)", "(target ≥75%)")}</span></ResultBox>
      </div>
    </div>
  );
}

function CsatTool() {
  const { t } = useLang();
  const [s5, setS5] = useState("80");
  const [s4, setS4] = useState("45");
  const [s3, setS3] = useState("18");
  const [s2, setS2] = useState("6");
  const [s1, setS1] = useState("3");
  const sat = num(s5) + num(s4);
  const total = sat + num(s3) + num(s2) + num(s1);
  const csat = (sat / Math.max(1, total)) * 100;
  const s = statusFor(csat, 85, 70);
  return (
    <div className="grid gap-3 md:grid-cols-5">
      {[["5", s5, setS5], ["4", s4, setS4], ["3", s3, setS3], ["2", s2, setS2], ["1", s1, setS1]].map(([lbl, v, set]) => (
        <Field key={lbl as string} label={`${lbl}★`}>
          <NumInput value={v as string} onChange={(e) => (set as (s: string) => void)(e.target.value)} />
        </Field>
      ))}
      <div className="md:col-span-5">
        <ResultBox>CSAT: <b>{fmt(csat, 1)}%</b> ({sat}/{total}) · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(4–5★ contam como satisfeitos)", "(4–5★ counted as satisfied)")}</span></ResultBox>
      </div>
    </div>
  );
}

function NpsTool() {
  const { t } = useLang();
  const [pro, setPro] = useState("60");
  const [pas, setPas] = useState("25");
  const [det, setDet] = useState("15");
  const total = num(pro) + num(pas) + num(det);
  const nps = total ? ((num(pro) - num(det)) / total) * 100 : 0;
  const s = statusFor(nps, 50, 0);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Promotores (9–10)", "Promoters (9–10)")}><NumInput value={pro} onChange={(e) => setPro(e.target.value)} /></Field>
      <Field label={t("Passivos (7–8)", "Passives (7–8)")}><NumInput value={pas} onChange={(e) => setPas(e.target.value)} /></Field>
      <Field label={t("Detratores (0–6)", "Detractors (0–6)")}><NumInput value={det} onChange={(e) => setDet(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>NPS: <b>{fmt(nps, 0)}</b> · <b className={s.cls}>{s.label}</b></ResultBox>
      </div>
    </div>
  );
}

function AgingTool() {
  const { t } = useLang();
  const [b1, setB1] = useState("60");
  const [b2, setB2] = useState("35");
  const [b3, setB3] = useState("12");
  const [b4, setB4] = useState("4");
  const total = num(b1) + num(b2) + num(b3) + num(b4);
  const aged = num(b3) + num(b4);
  const pctAged = total ? (aged / total) * 100 : 0;
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("0–1 dia", "0–1 day")}><NumInput value={b1} onChange={(e) => setB1(e.target.value)} /></Field>
      <Field label={t("2–7 dias", "2–7 days")}><NumInput value={b2} onChange={(e) => setB2(e.target.value)} /></Field>
      <Field label={t("8–30 dias", "8–30 days")}><NumInput value={b3} onChange={(e) => setB3(e.target.value)} /></Field>
      <Field label={t(">30 dias", ">30 days")}><NumInput value={b4} onChange={(e) => setB4(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>{t("Total", "Total")}: <b>{total}</b> · {t("Envelhecidos (>7d)", "Aged (>7d)")}: <b>{aged}</b> ({fmt(pctAged, 1)}%)</ResultBox>
      </div>
    </div>
  );
}

function TrendTool() {
  const { t } = useLang();
  const [series, setSeries] = useState("120, 118, 124, 131, 128, 122, 115");
  const arr = series.split(/[,;\s]+/).map((x) => Number(x)).filter((x) => Number.isFinite(x));
  const avg = arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
  const first = arr[0] ?? 0, last = arr.at(-1) ?? 0;
  const delta = last - first;
  const dir = delta > 0 ? "↑" : delta < 0 ? "↓" : "→";
  const max = Math.max(1, ...arr);
  return (
    <div className="space-y-3">
      <Field label={t("Backlog semanal (separado por vírgulas)", "Weekly backlog (comma-separated)")}>
        <input value={series} onChange={(e) => setSeries(e.target.value)} className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono" />
      </Field>
      <div className="flex items-end gap-1 h-24">
        {arr.map((v, i) => (
          <div key={i} className="flex-1 bg-cyan-500/40 rounded-t" style={{ height: `${(v / max) * 100}%` }} title={`W${i + 1}: ${v}`} />
        ))}
      </div>
      <ResultBox>{t("Média", "Avg")}: <b>{fmt(avg, 1)}</b> · Δ: <b>{dir} {fmt(Math.abs(delta), 0)}</b> ({arr.length} {t("pontos", "points")})</ResultBox>
    </div>
  );
}

function ChangeTool() {
  const { t } = useLang();
  const [success, setSuccess] = useState("38");
  const [total, setTotal] = useState("42");
  const v = (num(success) / Math.max(1, num(total, 1))) * 100;
  const s = statusFor(v, 95, 85);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("RFCs com sucesso", "Successful RFCs")}><NumInput value={success} onChange={(e) => setSuccess(e.target.value)} /></Field>
      <Field label={t("Total de RFCs", "Total RFCs")}><NumInput value={total} onChange={(e) => setTotal(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>Change Success Rate: <b>{fmt(v, 2)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≥95%)", "(target ≥95%)")}</span></ResultBox>
      </div>
    </div>
  );
}

function ReopenTool() {
  const { t } = useLang();
  const [reopen, setReopen] = useState("8");
  const [closed, setClosed] = useState("210");
  const v = (num(reopen) / Math.max(1, num(closed, 1))) * 100;
  const s = statusFor(v, 3, 6, false);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Tickets reabertos", "Reopened tickets")}><NumInput value={reopen} onChange={(e) => setReopen(e.target.value)} /></Field>
      <Field label={t("Total fechados", "Total closed")}><NumInput value={closed} onChange={(e) => setClosed(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>Reopen Rate: <b>{fmt(v, 2)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(alvo ≤3%)", "(target ≤3%)")}</span></ResultBox>
      </div>
    </div>
  );
}

function CostTool() {
  const { t } = useLang();
  const [cost, setCost] = useState("18000");
  const [tickets, setTickets] = useState("1200");
  const v = num(cost) / Math.max(1, num(tickets, 1));
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Custo total mensal (€)", "Monthly total cost (€)")}><NumInput value={cost} onChange={(e) => setCost(e.target.value)} /></Field>
      <Field label={t("Tickets resolvidos", "Tickets resolved")}><NumInput value={tickets} onChange={(e) => setTickets(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>{t("Custo por ticket", "Cost per ticket")}: <b>€ {fmt(v, 2)}</b></ResultBox>
      </div>
    </div>
  );
}

function UtilTool() {
  const { t } = useLang();
  const [productive, setProductive] = useState("110");
  const [available, setAvailable] = useState("160");
  const v = (num(productive) / Math.max(1, num(available, 1))) * 100;
  const s = statusFor(v, 75, 60);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Horas produtivas", "Productive hours")}><NumInput value={productive} onChange={(e) => setProductive(e.target.value)} /></Field>
      <Field label={t("Horas disponíveis", "Available hours")}><NumInput value={available} onChange={(e) => setAvailable(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>{t("Utilização", "Utilization")}: <b>{fmt(v, 1)}%</b> · <b className={s.cls}>{s.label}</b> <span className="text-xs text-muted-foreground">{t("(óptimo 70–85%)", "(optimal 70–85%)")}</span></ResultBox>
      </div>
    </div>
  );
}

function ScoreboardTool() {
  const { t } = useLang();
  const [fcr, setFcr] = useState("78");
  const [csat, setCsat] = useState("88");
  const [sla, setSla] = useState("96");
  const [chg, setChg] = useState("94");
  const [reopen, setReopen] = useState("4");
  const items = useMemo(() => ([
    { k: "FCR",     v: num(fcr),    target: 75, hib: true,  set: setFcr,    val: fcr },
    { k: "CSAT",    v: num(csat),   target: 85, hib: true,  set: setCsat,   val: csat },
    { k: "SLA",     v: num(sla),    target: 95, hib: true,  set: setSla,    val: sla },
    { k: "Change",  v: num(chg),    target: 95, hib: true,  set: setChg,    val: chg },
    { k: "Reopen",  v: num(reopen), target: 3,  hib: false, set: setReopen, val: reopen },
  ]), [fcr, csat, sla, chg, reopen]);
  const score = items.reduce((acc, i) => acc + (i.hib ? (i.v >= i.target ? 1 : 0) : (i.v <= i.target ? 1 : 0)), 0);
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-5">
        {items.map((i) => (
          <Field key={i.k} label={`${i.k} (${i.hib ? "≥" : "≤"}${i.target})`}>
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
              <div className="text-2xl font-bold">{fmt(i.v, 0)}{i.k === "Reopen" ? "%" : "%"}</div>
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
  fcr: FcrTool, csat: CsatTool, nps: NpsTool, aging: AgingTool, trend: TrendTool,
  change: ChangeTool, reopen: ReopenTool, cost: CostTool, util: UtilTool, scoreboard: ScoreboardTool,
};

export default function ItsmKpiToolsPage() {
  const { t, pick } = useLang();
  const [tool, setTool] = useState<string>("fcr");
  const Active = RENDER[tool];

  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center · KPI</div>
        <h1 className="text-2xl md:text-3xl font-bold">{t("Ferramentas de KPI", "KPI Tools")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "10 calculadoras e mini-dashboards para os indicadores essenciais do Service Desk e Continual Improvement: FCR, CSAT, NPS, ageing, change success, reopen, custo e scoreboard.",
            "10 calculators and mini-dashboards for essential Service Desk and Continual Improvement indicators: FCR, CSAT, NPS, ageing, change success, reopen, cost and scoreboard.",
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
          "Conteúdo educativo. Alvos ilustrativos — calibra com o teu baseline e os objetivos do CSI/CIP (ITIL 5).",
          "Educational content. Illustrative targets — calibrate against your baseline and CSI/CIP objectives (ITIL 5).",
        )}
      </div>
    </ItsmShell>
  );
}
