import { useEffect, useMemo, useState } from "react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ShieldAlert, Bug, Mail, AlarmClock, Activity, Database,
  Eye, FileText, Layers, Gauge, ClipboardCheck, Network,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   ITSM Center — SLA Tools (cibersegurança)
   10 utilitários focados em SOC/IR/Vuln Mgmt — NIS2, NIST 800-61, ISO 27035.
   ========================================================================= */

type ToolMeta = { id: string; pt: string; en: string; icon: LucideIcon; tags: string[] };

const TOOLS: ToolMeta[] = [
  { id: "ir",        pt: "IR SLA por severidade",        en: "IR SLA by severity",        icon: ShieldAlert, tags: ["NIST 800-61", "ISO 27035"] },
  { id: "nis2",      pt: "NIS2 — janelas de notificação", en: "NIS2 notification windows", icon: AlarmClock,  tags: ["NIS2", "CNCS"] },
  { id: "vuln",      pt: "Remediação por CVSS",          en: "Vuln remediation (CVSS)",   icon: Bug,         tags: ["CVSS", "VM"] },
  { id: "soc",       pt: "Triagem SOC por prioridade",   en: "SOC triage SLA",            icon: Eye,         tags: ["SOC", "Triage"] },
  { id: "phish",     pt: "Takedown de phishing",         en: "Phishing takedown SLA",     icon: Mail,        tags: ["Anti-phish"] },
  { id: "patch",     pt: "Conformidade de patching",     en: "Patch SLA compliance",      icon: Layers,      tags: ["Patch Mgmt"] },
  { id: "mttx",      pt: "MTTD / MTTC / MTTR",           en: "MTTD / MTTC / MTTR",        icon: Activity,    tags: ["SOC metrics"] },
  { id: "rto",       pt: "RTO / RPO (ransomware)",       en: "RTO / RPO (ransomware)",    icon: Database,    tags: ["BCP", "DRP"] },
  { id: "intel",     pt: "Frescura de Threat Intel",     en: "Threat Intel freshness",    icon: Gauge,       tags: ["CTI"] },
  { id: "report",    pt: "Gerador de Relatório SLA SOC", en: "SOC SLA Report generator",  icon: FileText,    tags: ["Output"] },
  { id: "playbook",  pt: "Playbook & Evidências",        en: "Playbook & Evidence",       icon: ClipboardCheck, tags: ["Audit", "NIS2"] },
  { id: "matrix",    pt: "Matriz de Severidade",         en: "Severity Matrix",           icon: Network,     tags: ["CVSS", "ATT&CK"] },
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
function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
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

const IR_MATRIX = [
  { sev: "SEV1", pt: "Crítico (ransomware, data breach)", en: "Critical (ransomware, breach)", ackMin: 15,  contH: 1,  eradH: 8,  recH: 24 },
  { sev: "SEV2", pt: "Alto (intrusão confirmada)",        en: "High (confirmed intrusion)",     ackMin: 30,  contH: 4,  eradH: 24, recH: 72 },
  { sev: "SEV3", pt: "Médio (malware contido / phishing)", en: "Medium (contained malware)",    ackMin: 120, contH: 8,  eradH: 72, recH: 168 },
  { sev: "SEV4", pt: "Baixo (policy violation)",          en: "Low (policy violation)",          ackMin: 240, contH: 24, eradH: 168, recH: 336 },
];
function IrSlaTool() {
  const { t, pick } = useLang();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
            <th className="py-2 pr-3">Sev</th>
            <th className="py-2 pr-3">{t("Tipo", "Type")}</th>
            <th className="py-2 pr-3">{t("ACK (min)", "ACK (min)")}</th>
            <th className="py-2 pr-3">{t("Contenção (h)", "Containment (h)")}</th>
            <th className="py-2 pr-3">{t("Erradicação (h)", "Eradication (h)")}</th>
            <th className="py-2 pr-3">{t("Recuperação (h)", "Recovery (h)")}</th>
          </tr>
        </thead>
        <tbody>
          {IR_MATRIX.map((r) => (
            <tr key={r.sev} className="border-t border-border/40">
              <td className="py-2 pr-3"><Badge variant="outline">{r.sev}</Badge></td>
              <td className="py-2 pr-3">{pick(r.pt, r.en)}</td>
              <td className="py-2 pr-3 font-mono">{r.ackMin}</td>
              <td className="py-2 pr-3 font-mono">{r.contH}</td>
              <td className="py-2 pr-3 font-mono">{r.eradH}</td>
              <td className="py-2 pr-3 font-mono">{r.recH}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-2">
        {t("Matriz alinhada a NIST SP 800-61r2 e ISO/IEC 27035-1. Ajusta no playbook.", "Aligned to NIST SP 800-61r2 and ISO/IEC 27035-1. Tune in your playbook.")}
      </p>
    </div>
  );
}

function Nis2Tool() {
  const { t } = useLang();
  const [detected, setDetected] = useState(() => new Date(Date.now() - 6 * 3600 * 1000).toISOString().slice(0, 16));
  const start = new Date(detected).getTime();
  const now = Date.now();
  const earlyDue = start + 24 * 3600 * 1000;
  const notifDue = start + 72 * 3600 * 1000;
  const reportDue = start + 30 * 24 * 3600 * 1000;
  const fmtDate = (ms: number) => new Date(ms).toLocaleString();
  const left = (ms: number) => {
    const d = ms - now;
    if (d <= 0) return "❌ EXPIRADO";
    const h = Math.floor(d / 3600000);
    const m = Math.floor((d % 3600000) / 60000);
    return `⏱ ${h}h ${m}m`;
  };
  return (
    <div className="space-y-3">
      <Field label={t("Detetado em (data/hora local)", "Detected at (local datetime)")}>
        <input
          type="datetime-local"
          value={detected}
          onChange={(e) => setDetected(e.target.value)}
          className="rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono"
        />
      </Field>
      <div className="grid gap-2 md:grid-cols-3">
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Aviso prévio (24h)", "Early warning (24h)")}</div>
          <div className="text-sm">{fmtDate(earlyDue)}</div>
          <div className="text-amber-400">{left(earlyDue)}</div>
        </ResultBox>
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Notificação (72h)", "Incident notification (72h)")}</div>
          <div className="text-sm">{fmtDate(notifDue)}</div>
          <div className="text-amber-400">{left(notifDue)}</div>
        </ResultBox>
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Relatório final (1 mês)", "Final report (1 month)")}</div>
          <div className="text-sm">{fmtDate(reportDue)}</div>
          <div className="text-amber-400">{left(reportDue)}</div>
        </ResultBox>
      </div>
      <p className="text-xs text-muted-foreground">
        {t("Diretiva (UE) 2022/2555 · Lei 49/2024 · CNCS / CSIRT.PT.", "Directive (EU) 2022/2555 · Law 49/2024 · CNCS / CSIRT.PT.")}
      </p>
    </div>
  );
}

function VulnSlaTool() {
  const { t } = useLang();
  const [score, setScore] = useState("8.2");
  const s = Math.min(10, Math.max(0, num(score, 0)));
  const tier =
    s >= 9 ? { lbl: "Critical", days: 7,  cls: "text-red-400" }
    : s >= 7 ? { lbl: "High",   days: 30, cls: "text-amber-400" }
    : s >= 4 ? { lbl: "Medium", days: 90, cls: "text-yellow-400" }
    :          { lbl: "Low",    days: 180, cls: "text-emerald-400" };
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("CVSS v3.1 base", "CVSS v3.1 base")}>
        <NumInput value={score} step="0.1" min={0} max={10} onChange={(e) => setScore(e.target.value)} />
      </Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Severidade", "Severity")}: <b className={tier.cls}>{tier.lbl}</b> · SLA {t("máximo", "max")}: <b>{tier.days} {t("dias", "days")}</b>
          <div className="text-xs text-muted-foreground mt-1">
            {t("Alinhado com CISA BOD 22-01 (KEV ≤14 dias) e ENISA Vuln Disclosure.", "Aligned with CISA BOD 22-01 (KEV ≤14 days) and ENISA Vuln Disclosure.")}
          </div>
        </ResultBox>
      </div>
    </div>
  );
}

const SOC_PRIO = [
  { id: "P1", pt: "Crítico — IOC confirmado",  en: "Critical — confirmed IOC", triageMin: 10, contMin: 60 },
  { id: "P2", pt: "Alto — alerta correlacionado", en: "High — correlated alert", triageMin: 30, contMin: 240 },
  { id: "P3", pt: "Médio — alerta isolado",       en: "Medium — isolated alert", triageMin: 120, contMin: 480 },
  { id: "P4", pt: "Baixo — informativo",          en: "Low — informational",     triageMin: 240, contMin: 1440 },
];
function SocSlaTool() {
  const { t, pick } = useLang();
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
          <th className="py-2 pr-3">{t("Prioridade", "Priority")}</th>
          <th className="py-2 pr-3">{t("Cenário", "Scenario")}</th>
          <th className="py-2 pr-3">{t("Triagem (min)", "Triage (min)")}</th>
          <th className="py-2 pr-3">{t("Resposta inicial (min)", "Initial response (min)")}</th>
        </tr>
      </thead>
      <tbody>
        {SOC_PRIO.map((p) => (
          <tr key={p.id} className="border-t border-border/40">
            <td className="py-2 pr-3"><Badge variant="outline">{p.id}</Badge></td>
            <td className="py-2 pr-3">{pick(p.pt, p.en)}</td>
            <td className="py-2 pr-3 font-mono">{p.triageMin}</td>
            <td className="py-2 pr-3 font-mono">{p.contMin}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PhishTakedownTool() {
  const { t } = useLang();
  const [reported, setReported] = useState("18");
  const [taken, setTaken] = useState("14");
  const [avgH, setAvgH] = useState("9");
  const r = num(reported, 0), tk = num(taken, 0), a = num(avgH, 0);
  const ratio = r ? (tk / r) * 100 : 0;
  const status = a <= 4 ? "GOOD" : a <= 12 ? "WARN" : "POOR";
  const cls = status === "GOOD" ? "text-emerald-400" : status === "WARN" ? "text-amber-400" : "text-red-400";
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("URLs reportados", "URLs reported")}><NumInput value={reported} onChange={(e) => setReported(e.target.value)} /></Field>
      <Field label={t("URLs derrubados", "URLs taken down")}><NumInput value={taken} onChange={(e) => setTaken(e.target.value)} /></Field>
      <Field label={t("Tempo médio takedown (h)", "Avg takedown time (h)")}><NumInput value={avgH} onChange={(e) => setAvgH(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Taxa de takedown", "Takedown rate")}: <b>{fmt(ratio, 1)}%</b> · {t("Tempo médio", "Avg")}: <b>{a} h</b> · <b className={cls}>{status}</b>
          <div className="text-xs text-muted-foreground mt-1">{t("Alvo: ≥90% e ≤4h. Usa CERT.PT, APWG, Google Safe Browsing.", "Target: ≥90% and ≤4h. Use CERT.PT, APWG, Google Safe Browsing.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

function PatchSlaTool() {
  const { t } = useLang();
  const [crit, setCrit] = useState("42");
  const [critOk, setCritOk] = useState("38");
  const [high, setHigh] = useState("96");
  const [highOk, setHighOk] = useState("80");
  const cr = num(crit), cro = num(critOk), hi = num(high), hio = num(highOk);
  const cP = cr ? (cro / cr) * 100 : 0;
  const hP = hi ? (hio / hi) * 100 : 0;
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Críticos (total)", "Critical (total)")}><NumInput value={crit} onChange={(e) => setCrit(e.target.value)} /></Field>
      <Field label={t("Críticos no SLA (≤7d)", "Critical within SLA (≤7d)")}><NumInput value={critOk} onChange={(e) => setCritOk(e.target.value)} /></Field>
      <Field label={t("Altos (total)", "High (total)")}><NumInput value={high} onChange={(e) => setHigh(e.target.value)} /></Field>
      <Field label={t("Altos no SLA (≤30d)", "High within SLA (≤30d)")}><NumInput value={highOk} onChange={(e) => setHighOk(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          {t("Críticos", "Critical")}: <b>{fmt(cP, 1)}%</b> · {t("Altos", "High")}: <b>{fmt(hP, 1)}%</b>
          <div className="text-xs text-muted-foreground mt-1">{t("Alvo ≥95%. ENISA Patch Mgmt · CIS Control 7.", "Target ≥95%. ENISA Patch Mgmt · CIS Control 7.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

function MttxTool() {
  const { t } = useLang();
  const [detect, setDetect] = useState("420");
  const [contain, setContain] = useState("980");
  const [respond, setRespond] = useState("2400");
  const [n, setN] = useState("12");
  const inc = Math.max(1, num(n, 1));
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Tempo total deteção (min)", "Total detection (min)")}><NumInput value={detect} onChange={(e) => setDetect(e.target.value)} /></Field>
      <Field label={t("Tempo total contenção (min)", "Total containment (min)")}><NumInput value={contain} onChange={(e) => setContain(e.target.value)} /></Field>
      <Field label={t("Tempo total resposta (min)", "Total response (min)")}><NumInput value={respond} onChange={(e) => setRespond(e.target.value)} /></Field>
      <Field label={t("Nº incidentes", "Incidents")}><NumInput value={n} onChange={(e) => setN(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          MTTD: <b>{fmt(num(detect) / inc, 1)} min</b> · MTTC: <b>{fmt(num(contain) / inc, 1)} min</b> · MTTR: <b>{fmt(num(respond) / inc, 1)} min</b>
        </ResultBox>
      </div>
    </div>
  );
}

function RtoRpoTool() {
  const { t } = useLang();
  const [rto, setRto] = useState("4");
  const [rpo, setRpo] = useState("1");
  const [actR, setActR] = useState("6");
  const [actP, setActP] = useState("2");
  const okR = num(actR) <= num(rto);
  const okP = num(actP) <= num(rpo);
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("RTO alvo (h)", "Target RTO (h)")}><NumInput value={rto} onChange={(e) => setRto(e.target.value)} /></Field>
      <Field label={t("RPO alvo (h)", "Target RPO (h)")}><NumInput value={rpo} onChange={(e) => setRpo(e.target.value)} /></Field>
      <Field label={t("RTO real (h)", "Actual RTO (h)")}><NumInput value={actR} onChange={(e) => setActR(e.target.value)} /></Field>
      <Field label={t("RPO real (h)", "Actual RPO (h)")}><NumInput value={actP} onChange={(e) => setActP(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          RTO: <b className={okR ? "text-emerald-400" : "text-red-400"}>{okR ? "OK" : "BREACH"}</b> ({actR}h vs {rto}h) ·
          {" "}RPO: <b className={okP ? "text-emerald-400" : "text-red-400"}>{okP ? "OK" : "BREACH"}</b> ({actP}h vs {rpo}h)
          <div className="text-xs text-muted-foreground mt-1">{t("Cenário ransomware — ISO 22301 · NIST SP 800-34.", "Ransomware scenario — ISO 22301 · NIST SP 800-34.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

function IntelFreshTool() {
  const { t } = useLang();
  const [feeds, setFeeds] = useState("6");
  const [stale, setStale] = useState("2");
  const [maxAgeH, setMaxAgeH] = useState("24");
  const f = num(feeds, 1), s = num(stale, 0);
  const fresh = ((f - s) / Math.max(1, f)) * 100;
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Total de feeds CTI", "Total CTI feeds")}><NumInput value={feeds} onChange={(e) => setFeeds(e.target.value)} /></Field>
      <Field label={t("Feeds stale (>SLA)", "Stale feeds (>SLA)")}><NumInput value={stale} onChange={(e) => setStale(e.target.value)} /></Field>
      <Field label={t("SLA de frescura (h)", "Freshness SLA (h)")}><NumInput value={maxAgeH} onChange={(e) => setMaxAgeH(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Frescura", "Freshness")}: <b>{fmt(fresh, 1)}%</b> · {t("Alvo", "Target")}: <b>≥95%</b>
          <div className="text-xs text-muted-foreground mt-1">{t("MISP / OpenCTI / CISA KEV — confirma timestamp do último pull.", "MISP / OpenCTI / CISA KEV — verify last-pull timestamp.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}

function ReportGenTool() {
  const { t } = useLang();
  const [svc, setSvc] = useState("SOC L1/L2");
  const [period, setPeriod] = useState("2026-04");
  const [mttd, setMttd] = useState("38");
  const [mttr, setMttr] = useState("182");
  const [inc, setInc] = useState("47");
  const [breaches, setBreaches] = useState("3");
  const out = useMemo(() => (
`# SOC SLA Report — ${svc}
Period: ${period}
Incidents handled: ${inc}    SLA breaches: ${breaches}
MTTD: ${mttd} min   MTTR: ${mttr} min
Compliance: ${(((num(inc) - num(breaches)) / Math.max(1, num(inc))) * 100).toFixed(2)}%
References: NIST SP 800-61r2 · ISO/IEC 27035 · NIS2 (UE 2022/2555).`
  ), [svc, period, mttd, mttr, inc, breaches]);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("Serviço", "Service")}><TextInput value={svc} onChange={(e) => setSvc(e.target.value)} /></Field>
      <Field label={t("Período", "Period")}><TextInput value={period} onChange={(e) => setPeriod(e.target.value)} /></Field>
      <Field label={t("Nº incidentes", "Incidents")}><NumInput value={inc} onChange={(e) => setInc(e.target.value)} /></Field>
      <Field label={t("MTTD (min)", "MTTD (min)")}><NumInput value={mttd} onChange={(e) => setMttd(e.target.value)} /></Field>
      <Field label={t("MTTR (min)", "MTTR (min)")}><NumInput value={mttr} onChange={(e) => setMttr(e.target.value)} /></Field>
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

/* ---------------- Playbook & Evidências ---------------- */
type EvItem = { id: string; group: string; pt: string; en: string; ev: string; refs: string };
const PLAYBOOK: EvItem[] = [
  { id: "n24-1", group: "NIS2 24h", pt: "Aviso prévio submetido ao CSIRT.PT", en: "Early warning submitted to CSIRT.PT", ev: "PDF/XML do form CNCS, timestamp", refs: "Lei 49/2024 art. 30; Dir. (UE) 2022/2555 art. 23" },
  { id: "n24-2", group: "NIS2 24h", pt: "Avaliação inicial: suspeita de ato malicioso vs. erro", en: "Initial assessment: suspected malicious act vs. error", ev: "Memo SOC L2 + classificação inicial", refs: "ENISA Reporting Guidelines 2024" },
  { id: "n72-1", group: "NIS2 72h", pt: "Notificação de incidente significativo", en: "Significant incident notification", ev: "Submissão CNCS + comprovativo", refs: "Lei 49/2024 art. 30(4)(b)" },
  { id: "n72-2", group: "NIS2 72h", pt: "Avaliação de impacto, IOCs e medidas tomadas", en: "Impact assessment, IOCs and measures", ev: "Relatório IR L3 + artefactos forenses", refs: "ISO/IEC 27035-2" },
  { id: "n30-1", group: "NIS2 1 mês", pt: "Relatório final detalhado entregue", en: "Detailed final report delivered", ev: "Relatório PDF + lessons learned", refs: "Lei 49/2024 art. 30(4)(d)" },
  { id: "ir-p1", group: "IR P1/SEV1", pt: "Equipa convocada e war room aberto", en: "Team mobilised, war room opened", ev: "Convocatória Teams/Slack + acta", refs: "NIST 800-61r2 §3.2" },
  { id: "ir-p1-2", group: "IR P1/SEV1", pt: "Contenção em ≤1h e isolamento de hosts", en: "Containment ≤1h, host isolation", ev: "Logs EDR (isolate), tickets", refs: "NIST 800-61r2 §3.3" },
  { id: "ir-p2", group: "IR P2/SEV2", pt: "Triage com correlação de alertas em ≤30 min", en: "Triage with alert correlation ≤30 min", ev: "Caso SIEM/SOAR com TTP MITRE", refs: "ISO/IEC 27035-1" },
  { id: "cvss-c", group: "CVSS Critical", pt: "Patch ou compensating control aplicado em ≤7d", en: "Patch or compensating control ≤7d", ev: "Ticket CR + change record", refs: "CISA BOD 22-01" },
  { id: "cvss-h", group: "CVSS High", pt: "Mitigação implementada em ≤30d", en: "Mitigation implemented ≤30d", ev: "Scan pre/post + ticket fechado", refs: "FIRST CVSS v3.1" },
  { id: "patch-1", group: "Patching", pt: "Cobertura ≥95% endpoints críticos", en: "≥95% coverage on critical endpoints", ev: "Relatório WSUS/Intune/Tanium", refs: "CIS Control 7" },
  { id: "patch-2", group: "Patching", pt: "Exceções aprovadas com risco aceite por owner", en: "Approved exceptions with owner-accepted risk", ev: "Risk register + assinatura", refs: "ISO 27001 A.8.8" },
];
function PlaybookTool() {
  const { t, pick } = useLang();
  const KEY = "cps-sla-playbook-v1";
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setDone(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* noop */ }
  }, []);
  const toggle = (id: string) => {
    setDone((d) => {
      const next = { ...d, [id]: !d[id] };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ }
      return next;
    });
  };
  const total = PLAYBOOK.length;
  const okN = PLAYBOOK.filter((p) => done[p.id]).length;
  const groups = Array.from(new Set(PLAYBOOK.map((p) => p.group)));
  return (
    <div className="space-y-3">
      <ResultBox>
        {t("Progresso de evidências", "Evidence progress")}: <b>{okN}/{total}</b>
        <div className="mt-1 h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: `${(okN / total) * 100}%` }} />
        </div>
      </ResultBox>
      {groups.map((g) => (
        <div key={g} className="rounded-lg border border-border/60 bg-background/40 p-3">
          <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-mono mb-2">{g}</div>
          <ul className="space-y-1.5">
            {PLAYBOOK.filter((p) => p.group === g).map((p) => (
              <li key={p.id} className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={!!done[p.id]} onChange={() => toggle(p.id)} className="mt-1 accent-emerald-500" aria-label={p.en} />
                <div className="flex-1 min-w-0">
                  <div>{pick(p.pt, p.en)}</div>
                  <div className="text-xs text-muted-foreground">📎 {p.ev} · <span className="text-violet-300">{p.refs}</span></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button
        type="button"
        onClick={() => { localStorage.removeItem(KEY); setDone({}); }}
        className="rounded-md border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-mono hover:bg-secondary"
      >
        {t("Limpar progresso", "Reset progress")}
      </button>
    </div>
  );
}

/* ---------------- Severity Matrix ---------------- */
const INC_TYPES = [
  { id: "ransomware",   pt: "Ransomware / extorção",   en: "Ransomware / extortion",   weight: 4 },
  { id: "breach",       pt: "Data breach confirmada",  en: "Confirmed data breach",    weight: 4 },
  { id: "intrusion",    pt: "Intrusão ativa",          en: "Active intrusion",         weight: 3 },
  { id: "phishing",     pt: "Phishing direcionado",    en: "Targeted phishing",        weight: 2 },
  { id: "malware",      pt: "Malware contido",         en: "Contained malware",        weight: 2 },
  { id: "policy",       pt: "Violação de política",    en: "Policy violation",         weight: 1 },
];
function SeverityMatrixTool() {
  const { t, pick } = useLang();
  const [cvss, setCvss] = useState("8.4");
  const [type, setType] = useState("intrusion");
  const [att, setAtt] = useState("60"); // % ATT&CK techniques observed mapped
  const c = Math.min(10, Math.max(0, num(cvss, 0)));
  const ty = INC_TYPES.find((x) => x.id === type)!;
  const a = Math.min(100, Math.max(0, num(att, 0)));
  // Score 0-10
  const score = c * 0.5 + ty.weight * 1.0 + (a / 100) * 1.0;
  const sev =
    score >= 8 ? { id: "SEV1", ack: 15, contH: 1, eradH: 8, mttd: 30, mttr: 120, cls: "text-red-400" }
    : score >= 6 ? { id: "SEV2", ack: 30, contH: 4, eradH: 24, mttd: 60, mttr: 240, cls: "text-amber-400" }
    : score >= 4 ? { id: "SEV3", ack: 120, contH: 8, eradH: 72, mttd: 240, mttr: 720, cls: "text-yellow-400" }
    : { id: "SEV4", ack: 240, contH: 24, eradH: 168, mttd: 720, mttr: 1440, cls: "text-emerald-400" };
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-3">
        <Field label="CVSS v3.1 base"><NumInput value={cvss} step="0.1" min={0} max={10} onChange={(e) => setCvss(e.target.value)} /></Field>
        <Field label={t("Tipo de incidente", "Incident type")}>
          <SelectInput value={type} onChange={(e) => setType(e.target.value)}>
            {INC_TYPES.map((x) => <option key={x.id} value={x.id}>{pick(x.pt, x.en)}</option>)}
          </SelectInput>
        </Field>
        <Field label={t("Cobertura ATT&CK observada (%)", "ATT&CK coverage observed (%)")}><NumInput value={att} min={0} max={100} onChange={(e) => setAtt(e.target.value)} /></Field>
      </div>
      <ResultBox>
        {t("Score combinado", "Combined score")}: <b>{fmt(score, 2)}/10</b> ·
        {" "}{t("Severidade sugerida", "Suggested severity")}: <b className={sev.cls}>{sev.id}</b>
        <div className="mt-2 grid gap-2 md:grid-cols-2 text-xs">
          <div>SLA — ACK: <b>{sev.ack} min</b> · {t("Contenção", "Containment")}: <b>{sev.contH} h</b> · {t("Erradicação", "Eradication")}: <b>{sev.eradH} h</b></div>
          <div>KPI alvo — MTTD: <b>≤{sev.mttd} min</b> · MTTR: <b>≤{sev.mttr} min</b></div>
        </div>
        <div className="text-xs text-muted-foreground mt-2">{t("Pesos: CVSS×0.5 + tipo (1–4) + ATT&CK (0–1). Calibra no playbook.", "Weights: CVSS×0.5 + type (1–4) + ATT&CK (0–1). Calibrate in your playbook.")}</div>
      </ResultBox>
    </div>
  );
}

const RENDER: Record<string, () => JSX.Element> = {
  ir: IrSlaTool, nis2: Nis2Tool, vuln: VulnSlaTool, soc: SocSlaTool, phish: PhishTakedownTool,
  patch: PatchSlaTool, mttx: MttxTool, rto: RtoRpoTool, intel: IntelFreshTool, report: ReportGenTool,
  playbook: PlaybookTool, matrix: SeverityMatrixTool,
};

export default function ItsmSlaToolsPage() {
  const { t, pick } = useLang();
  const [tool, setTool] = useState<string>("ir");
  const Active = RENDER[tool];

  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center · SLA · Cyber</div>
        <h1 className="text-2xl md:text-3xl font-bold">{t("Ferramentas de SLA — Cibersegurança", "SLA Tools — Cybersecurity")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "10 utilitários alinhados a SOC, IR, Vulnerability Mgmt e NIS2 — janelas de notificação 24h/72h/1mês, IR por severidade, CVSS→prazo, MTTD/MTTC/MTTR, RTO/RPO ransomware e takedown de phishing.",
            "10 utilities aligned with SOC, IR, Vuln Mgmt and NIS2 — 24h/72h/1m notification windows, IR by severity, CVSS→deadline, MTTD/MTTC/MTTR, ransomware RTO/RPO and phishing takedown.",
          )}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { href: "/itsm-center/sla/ir", pt: "IR SLA", en: "IR SLA" },
            { href: "/itsm-center/sla/nis2", pt: "NIS2", en: "NIS2" },
            { href: "/itsm-center/sla/vuln", pt: "CVSS→prazo", en: "CVSS→deadline" },
            { href: "/itsm-center/sla/soc", pt: "Triagem SOC", en: "SOC triage" },
            { href: "/itsm-center/sla/phish", pt: "Phishing takedown", en: "Phishing takedown" },
            { href: "/itsm-center/sla/patch", pt: "Patch SLA", en: "Patch SLA" },
            { href: "/itsm-center/sla/study", pt: "📚 Estudar (Quizzes + Flashcards)", en: "📚 Study (Quizzes + Flashcards)" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition-colors">
              {pick(l.pt, l.en)} →
            </a>
          ))}
        </div>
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
          "Conteúdo educativo. Calibra os SLA com o teu playbook de IR, NIS2 (Lei 49/2024) e contratos com fornecedores.",
          "Educational content. Calibrate SLAs with your IR playbook, NIS2 (Law 49/2024) and supplier contracts.",
        )}
      </div>
    </ItsmShell>
  );
}
