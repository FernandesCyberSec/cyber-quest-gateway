import { useCallback, useEffect, useMemo, useState } from "react";
import { Briefcase, Siren, Calculator, Radar, MailWarning, ShieldAlert, Award, Target, RefreshCw, ExternalLink } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LegalNotice } from "./components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

/* =========================================================================
   Junior Edge — Recruiter-Grade Toolkit
   Curated by Kordelio "as the toughest recruiter at Axians/Siemens/Inetum/BNP".
   Five interactive tools that show a CET-5 cybersecurity intern is operations-ready.
   100% client-side, no backend dependencies, no PII.
   ========================================================================= */

/* ---------- 1) SOC Triage Simulator ------------------------------------- */
type Alert = {
  id: string;
  src: string;
  ptTitle: string; enTitle: string;
  ptDetail: string; enDetail: string;
  mitre: string;
  truth: { severity: "low" | "medium" | "high" | "critical"; action: "close-fp" | "monitor" | "escalate" | "contain" };
};
const ALERTS: Alert[] = [
  { id: "a1", src: "Wazuh • SSH",
    ptTitle: "120 falhas SSH em 30s contra bastion público",
    enTitle: "120 SSH failures in 30s against public bastion",
    ptDetail: "Origem 185.220.101.42 (Tor exit). Sem sucesso registado. Conta visada: root.",
    enDetail: "Source 185.220.101.42 (Tor exit). No success. Targeted account: root.",
    mitre: "T1110.001 Brute Force: Password Guessing",
    truth: { severity: "high", action: "contain" } },
  { id: "a2", src: "Defender • EDR",
    ptTitle: "powershell.exe -enc <base64> em estação contabilidade",
    enTitle: "powershell.exe -enc <base64> on accounting workstation",
    ptDetail: "Processo pai: outlook.exe. Conexão a 45.77.x.x:443 imediatamente após.",
    enDetail: "Parent: outlook.exe. Connection to 45.77.x.x:443 right after.",
    mitre: "T1059.001 PowerShell + T1566 Phishing",
    truth: { severity: "critical", action: "contain" } },
  { id: "a3", src: "Suricata • IDS",
    ptTitle: "Beacon de 60s para domínio DGA recém-registado",
    enTitle: "60s beacon to freshly-registered DGA domain",
    ptDetail: "JA3 raro, padrão regular (jitter <2%). 14 hosts envolvidos.",
    enDetail: "Rare JA3, regular pattern (<2% jitter). 14 hosts involved.",
    mitre: "T1071.001 + T1568.002 DGA",
    truth: { severity: "critical", action: "escalate" } },
  { id: "a4", src: "Splunk • Auth",
    ptTitle: "Login bem-sucedido fora de horário (CEO, 03:14)",
    enTitle: "After-hours successful login (CEO, 03:14)",
    ptDetail: "IP corresponde a VPN corporativa, MFA OK, geo Lisboa. Sem outros sinais.",
    enDetail: "IP matches corporate VPN, MFA OK, geo Lisbon. No other signals.",
    mitre: "—",
    truth: { severity: "low", action: "close-fp" } },
  { id: "a5", src: "Wazuh • FIM",
    ptTitle: "Alteração em /etc/shadow num servidor de produção",
    enTitle: "Modification to /etc/shadow on a production server",
    ptDetail: "Operação fora de janela de mudança aprovada. Utilizador: root via su.",
    enDetail: "Outside approved change window. User: root via su.",
    mitre: "T1098 Account Manipulation",
    truth: { severity: "high", action: "escalate" } },
  { id: "a6", src: "EDR • DLP",
    ptTitle: "Upload de 8 GB para drive pessoal a partir de portátil RH",
    enTitle: "8 GB upload to personal drive from HR laptop",
    ptDetail: "Ficheiros .csv com padrão de dados pessoais. Utilizador em período de pré-aviso.",
    enDetail: "CSV files matching PII patterns. User serving notice period.",
    mitre: "T1567.002 Exfiltration to Cloud Storage",
    truth: { severity: "critical", action: "contain" } },
];
const SEV_BADGE: Record<string, string> = {
  low: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  medium: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  high: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  critical: "border-destructive/50 bg-destructive/10 text-destructive",
};
function TriageSimulator() {
  const { t, pick } = useLang();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<{ severity?: string; action?: string }>({});
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(0);
  const a = ALERTS[idx];
  const submit = () => {
    if (!picked.severity || !picked.action) return;
    let s = 0;
    if (picked.severity === a.truth.severity) s += 1;
    if (picked.action === a.truth.action) s += 1;
    setScore((v) => v + s);
    setDone((v) => v + 1);
    setTimeout(() => {
      setPicked({});
      setIdx((i) => (i + 1) % ALERTS.length);
    }, 1800);
  };
  const reveal = picked.severity && picked.action;
  const sevs = ["low", "medium", "high", "critical"] as const;
  const acts = [
    { id: "close-fp", pt: "Fechar (FP)", en: "Close (FP)" },
    { id: "monitor", pt: "Monitorizar", en: "Monitor" },
    { id: "escalate", pt: "Escalar L2", en: "Escalate L2" },
    { id: "contain", pt: "Conter (host)", en: "Contain (host)" },
  ] as const;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{t("Alerta", "Alert")} {done + 1}</span>
        <span>{t("Pontuação", "Score")}: <strong className="text-foreground">{score}</strong> / {done * 2}</span>
      </div>
      <div className="rounded-xl border border-border/60 bg-card/60 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="font-mono text-[10px]">{a.src}</Badge>
        </div>
        <h3 className="font-semibold mb-1">{pick(a.ptTitle, a.enTitle)}</h3>
        <p className="text-sm text-muted-foreground">{pick(a.ptDetail, a.enDetail)}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">{t("Severidade", "Severity")}</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {sevs.map((s) => (
              <button key={s} onClick={() => setPicked((p) => ({ ...p, severity: s }))}
                className={`rounded border px-2 py-1 text-xs capitalize ${picked.severity === s ? SEV_BADGE[s] : "border-border/60 hover:border-primary/40"}`}>{s}</button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">{t("Ação", "Action")}</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {acts.map((act) => (
              <button key={act.id} onClick={() => setPicked((p) => ({ ...p, action: act.id }))}
                className={`rounded border px-2 py-1 text-xs ${picked.action === act.id ? "border-primary/60 bg-primary/10 text-primary" : "border-border/60 hover:border-primary/40"}`}>
                {pick(act.pt, act.en)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Button size="sm" onClick={submit} disabled={!reveal}>{t("Submeter triagem", "Submit triage")}</Button>
        <span className="text-[11px] font-mono text-muted-foreground">MITRE: {a.mitre}</span>
      </div>
      {reveal && (
        <div className="rounded-lg border border-border/60 bg-muted/30 p-3 text-xs">
          <div className="font-semibold mb-1">{t("Resposta de referência", "Reference answer")}</div>
          <div>{t("Severidade correta", "Correct severity")}: <span className="font-mono uppercase">{a.truth.severity}</span></div>
          <div>{t("Ação correta", "Correct action")}: <span className="font-mono">{a.truth.action}</span></div>
        </div>
      )}
    </div>
  );
}

/* ---------- 2) CVSS 3.1 Calculator -------------------------------------- */
const CVSS_W = {
  AV: { N: 0.85, A: 0.62, L: 0.55, P: 0.2 },
  AC: { L: 0.77, H: 0.44 },
  PR_U: { N: 0.85, L: 0.62, H: 0.27 },
  PR_C: { N: 0.85, L: 0.68, H: 0.5 },
  UI: { N: 0.85, R: 0.62 },
  CIA: { H: 0.56, L: 0.22, N: 0 },
} as const;
function cvssBase(v: { AV: keyof typeof CVSS_W.AV; AC: keyof typeof CVSS_W.AC; PR: keyof typeof CVSS_W.PR_U; UI: keyof typeof CVSS_W.UI; S: "U" | "C"; C: keyof typeof CVSS_W.CIA; I: keyof typeof CVSS_W.CIA; A: keyof typeof CVSS_W.CIA }) {
  const iss = 1 - (1 - CVSS_W.CIA[v.C]) * (1 - CVSS_W.CIA[v.I]) * (1 - CVSS_W.CIA[v.A]);
  const impact = v.S === "U" ? 6.42 * iss : 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
  const pr = v.S === "U" ? CVSS_W.PR_U[v.PR] : CVSS_W.PR_C[v.PR];
  const exploit = 8.22 * CVSS_W.AV[v.AV] * CVSS_W.AC[v.AC] * pr * CVSS_W.UI[v.UI];
  if (impact <= 0) return { score: 0, exploit: +exploit.toFixed(2), impact: 0 };
  const raw = v.S === "U" ? Math.min(impact + exploit, 10) : Math.min(1.08 * (impact + exploit), 10);
  const score = Math.ceil(raw * 10) / 10;
  return { score, exploit: +exploit.toFixed(2), impact: +impact.toFixed(2) };
}
function severityOf(s: number) {
  if (s === 0) return { label: "None", cls: "text-muted-foreground", sla: "—" };
  if (s < 4) return { label: "Low", cls: "text-emerald-400", sla: "30d" };
  if (s < 7) return { label: "Medium", cls: "text-amber-400", sla: "14d" };
  if (s < 9) return { label: "High", cls: "text-orange-400", sla: "72h" };
  return { label: "Critical", cls: "text-destructive", sla: "24h" };
}
function CvssCalc() {
  const { t } = useLang();
  type CvssV = { AV: keyof typeof CVSS_W.AV; AC: keyof typeof CVSS_W.AC; PR: keyof typeof CVSS_W.PR_U; UI: keyof typeof CVSS_W.UI; S: "U" | "C"; C: keyof typeof CVSS_W.CIA; I: keyof typeof CVSS_W.CIA; A: keyof typeof CVSS_W.CIA };
  const [v, setV] = useState<CvssV>({ AV: "N", AC: "L", PR: "N", UI: "N", S: "U", C: "H", I: "H", A: "H" });
  const out = useMemo(() => cvssBase(v), [v]);
  const sev = severityOf(out.score);
  const vector = `CVSS:3.1/AV:${v.AV}/AC:${v.AC}/PR:${v.PR}/UI:${v.UI}/S:${v.S}/C:${v.C}/I:${v.I}/A:${v.A}`;
  const Row = <K extends keyof typeof v>({ k, opts, label }: { k: K; opts: { id: typeof v[K]; lbl: string }[]; label: string }) => (
    <div>
      <Label className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="mt-1 flex flex-wrap gap-1">
        {opts.map((o) => (
          <button key={String(o.id)} onClick={() => setV((s) => ({ ...s, [k]: o.id }))}
            className={`rounded border px-2 py-1 text-[11px] ${v[k] === o.id ? "border-primary/60 bg-primary/10 text-primary" : "border-border/60 hover:border-primary/40"}`}>
            {o.lbl}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <div className="grid lg:grid-cols-[1fr_280px] gap-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <Row k="AV" label="Attack Vector" opts={[{ id: "N", lbl: "Network" }, { id: "A", lbl: "Adjacent" }, { id: "L", lbl: "Local" }, { id: "P", lbl: "Physical" }]} />
        <Row k="AC" label="Attack Complexity" opts={[{ id: "L", lbl: "Low" }, { id: "H", lbl: "High" }]} />
        <Row k="PR" label="Privileges Required" opts={[{ id: "N", lbl: "None" }, { id: "L", lbl: "Low" }, { id: "H", lbl: "High" }]} />
        <Row k="UI" label="User Interaction" opts={[{ id: "N", lbl: "None" }, { id: "R", lbl: "Required" }]} />
        <Row k="S" label="Scope" opts={[{ id: "U", lbl: "Unchanged" }, { id: "C", lbl: "Changed" }]} />
        <Row k="C" label="Confidentiality" opts={[{ id: "H", lbl: "High" }, { id: "L", lbl: "Low" }, { id: "N", lbl: "None" }]} />
        <Row k="I" label="Integrity" opts={[{ id: "H", lbl: "High" }, { id: "L", lbl: "Low" }, { id: "N", lbl: "None" }]} />
        <Row k="A" label="Availability" opts={[{ id: "H", lbl: "High" }, { id: "L", lbl: "Low" }, { id: "N", lbl: "None" }]} />
      </div>
      <aside className="rounded-xl border-2 border-primary/30 bg-card/60 p-4 text-center">
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Base Score</div>
        <div className={`text-5xl font-bold tabular-nums ${sev.cls}`}>{out.score.toFixed(1)}</div>
        <div className={`text-sm font-semibold ${sev.cls}`}>{sev.label}</div>
        <div className="mt-2 text-[10px] text-muted-foreground">SLA: <span className="font-mono">{sev.sla}</span></div>
        <div className="mt-3 grid grid-cols-2 gap-1 text-[10px] text-muted-foreground">
          <div>Impact: <span className="font-mono text-foreground">{out.impact.toFixed(1)}</span></div>
          <div>Exploit: <span className="font-mono text-foreground">{out.exploit.toFixed(1)}</span></div>
        </div>
        <pre className="mt-3 break-all text-[10px] font-mono text-muted-foreground">{vector}</pre>
        <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => navigator.clipboard.writeText(vector)}>
          {t("Copiar vetor", "Copy vector")}
        </Button>
      </aside>
    </div>
  );
}

/* ---------- 3) NIST CSF 2.0 Maturity Self-Assessment -------------------- */
const CSF = [
  { id: "GV", pt: "Govern", en: "Govern" },
  { id: "ID", pt: "Identify", en: "Identify" },
  { id: "PR", pt: "Protect", en: "Protect" },
  { id: "DE", pt: "Detect", en: "Detect" },
  { id: "RS", pt: "Respond", en: "Respond" },
  { id: "RC", pt: "Recover", en: "Recover" },
] as const;
const TIERS = ["Partial (1)", "Risk Informed (2)", "Repeatable (3)", "Adaptive (4)"];
function CsfMaturity() {
  const { t } = useLang();
  const [tiers, setTiers] = useState<Record<string, number>>({ GV: 1, ID: 1, PR: 1, DE: 1, RS: 1, RC: 1 });
  const avg = useMemo(() => {
    const v = Object.values(tiers);
    return +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2);
  }, [tiers]);
  // Polygon points for a hexagonal radar
  const cx = 130, cy = 130, R = 100;
  const pts = CSF.map((f, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
    const r = (tiers[f.id] / 4) * R;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)] as const;
  });
  const axis = CSF.map((_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)] as const;
  });
  const recommendation = avg < 2
    ? t("Foco em fundações: política, inventário de ativos e MFA.", "Focus on foundations: policy, asset inventory and MFA.")
    : avg < 3
    ? t("Maturar deteção (SIEM/EDR) e plano de resposta com RTO/RPO.", "Mature detection (SIEM/EDR) and IR plan with RTO/RPO.")
    : t("Investir em automação SOAR, threat hunting e exercícios DR.", "Invest in SOAR automation, threat hunting and DR drills.");
  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-6 items-start">
      <svg viewBox="0 0 260 260" className="w-full max-w-[260px] mx-auto">
        {[0.25, 0.5, 0.75, 1].map((k) => (
          <polygon key={k} points={axis.map(([x, y]) => `${cx + (x - cx) * k},${cy + (y - cy) * k}`).join(" ")}
            fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" />
        ))}
        {axis.map(([x, y], i) => (<line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="hsl(var(--border))" strokeWidth="0.5" />))}
        <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="hsl(var(--primary) / 0.25)" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        {CSF.map((f, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
          const x = cx + (R + 14) * Math.cos(ang); const y = cy + (R + 14) * Math.sin(ang);
          return <text key={f.id} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-foreground" style={{ fontSize: 11, fontWeight: 600 }}>{f.id}</text>;
        })}
      </svg>
      <div className="space-y-3">
        {CSF.map((f) => (
          <div key={f.id}>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">{f.id} — {t(f.pt, f.en)}</span>
              <span className="font-mono text-muted-foreground">{TIERS[tiers[f.id] - 1]}</span>
            </div>
            <Slider value={[tiers[f.id]]} min={1} max={4} step={1} onValueChange={([v]) => setTiers((s) => ({ ...s, [f.id]: v }))} className="mt-1" />
          </div>
        ))}
        <div className="mt-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold">{t("Tier médio", "Average Tier")}</span>
            <span className="font-mono text-primary">{avg}</span>
          </div>
          <p className="text-muted-foreground">{recommendation}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4) Phishing Header Analyzer --------------------------------- */
function HeaderAnalyzer() {
  const { t } = useLang();
  const [raw, setRaw] = useState(`Received: from mail.spf-fail.example by mx.corp.pt; Mon, 11 May 2026 09:14:22 +0000
Authentication-Results: mx.corp.pt; spf=fail smtp.mailfrom=ceo@corp.pt;
 dkim=none; dmarc=fail action=quarantine header.from=corp.pt
From: "CEO Corp" <ceo@corp.pt>
Reply-To: ceo.corp@gmail.com
Subject: Urgent wire transfer
Return-Path: <bounce@spf-fail.example>`);
  const findings = useMemo(() => {
    const out: { ok: boolean; pt: string; en: string }[] = [];
    const get = (re: RegExp) => raw.match(re)?.[1]?.trim();
    const spf = get(/spf=(\w+)/i);
    const dkim = get(/dkim=(\w+)/i);
    const dmarc = get(/dmarc=(\w+)/i);
    const from = get(/^From:\s*.*<([^>]+)>/im);
    const reply = get(/^Reply-To:\s*.*?([\w.+-]+@[\w.-]+)/im);
    const ret = get(/^Return-Path:\s*<?([^>\s]+)>?/im);
    out.push({ ok: spf === "pass", pt: `SPF: ${spf || "ausente"}`, en: `SPF: ${spf || "missing"}` });
    out.push({ ok: dkim === "pass", pt: `DKIM: ${dkim || "ausente"}`, en: `DKIM: ${dkim || "missing"}` });
    out.push({ ok: dmarc === "pass", pt: `DMARC: ${dmarc || "ausente"}`, en: `DMARC: ${dmarc || "missing"}` });
    if (from && reply) {
      const dF = from.split("@")[1]; const dR = reply.split("@")[1];
      out.push({ ok: dF === dR, pt: `From vs Reply-To: ${dF} ↔ ${dR}`, en: `From vs Reply-To: ${dF} ↔ ${dR}` });
    }
    if (from && ret) {
      const dF = from.split("@")[1]; const dR = ret.split("@")[1];
      out.push({ ok: dF === dR, pt: `From vs Return-Path: ${dF} ↔ ${dR}`, en: `From vs Return-Path: ${dF} ↔ ${dR}` });
    }
    const hops = (raw.match(/^Received:/gim) || []).length;
    out.push({ ok: hops > 0 && hops < 8, pt: `Hops Received: ${hops}`, en: `Received hops: ${hops}` });
    return out;
  }, [raw]);
  const fails = findings.filter((f) => !f.ok).length;
  const verdict = fails === 0 ? { label: t("Provavelmente legítimo", "Likely legitimate"), cls: "text-emerald-400" }
    : fails <= 2 ? { label: t("Suspeito — investigar", "Suspicious — investigate"), cls: "text-amber-400" }
    : { label: t("Phishing provável — bloquear", "Likely phishing — block"), cls: "text-destructive" };
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div>
        <Label className="text-xs uppercase tracking-wider text-muted-foreground">{t("Cabeçalhos brutos", "Raw headers")}</Label>
        <Textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="mt-1 h-72 font-mono text-[11px]" />
      </div>
      <div>
        <div className={`rounded-xl border-2 p-4 mb-3 ${fails === 0 ? "border-emerald-500/40 bg-emerald-500/5" : fails <= 2 ? "border-amber-500/40 bg-amber-500/5" : "border-destructive/50 bg-destructive/5"}`}>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("Veredicto", "Verdict")}</div>
          <div className={`text-lg font-bold ${verdict.cls}`}>{verdict.label}</div>
        </div>
        <ul className="space-y-2">
          {findings.map((f, i) => (
            <li key={i} className={`rounded border px-3 py-2 text-xs flex items-center gap-2 ${f.ok ? "border-emerald-500/30 bg-emerald-500/5" : "border-destructive/40 bg-destructive/5"}`}>
              <span className={`h-2 w-2 rounded-full ${f.ok ? "bg-emerald-400" : "bg-destructive"}`} />
              <span className="font-mono">{t(f.pt, f.en)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 5) CISA KEV Watch ------------------------------------------- */
type Kev = { cveID: string; vendorProject: string; product: string; vulnerabilityName: string; dateAdded: string; dueDate: string; knownRansomwareCampaignUse?: string };
const KEV_FALLBACK: Kev[] = [
  { cveID: "CVE-2024-3400", vendorProject: "Palo Alto", product: "PAN-OS GlobalProtect", vulnerabilityName: "Command Injection", dateAdded: "2024-04-12", dueDate: "2024-04-19", knownRansomwareCampaignUse: "Unknown" },
  { cveID: "CVE-2023-46805", vendorProject: "Ivanti", product: "Connect Secure", vulnerabilityName: "Auth Bypass", dateAdded: "2024-01-10", dueDate: "2024-01-22", knownRansomwareCampaignUse: "Known" },
  { cveID: "CVE-2023-23397", vendorProject: "Microsoft", product: "Outlook", vulnerabilityName: "Privilege Escalation", dateAdded: "2023-03-14", dueDate: "2023-04-04", knownRansomwareCampaignUse: "Known" },
  { cveID: "CVE-2021-44228", vendorProject: "Apache", product: "Log4j2", vulnerabilityName: "Log4Shell RCE", dateAdded: "2021-12-10", dueDate: "2021-12-24", knownRansomwareCampaignUse: "Known" },
  { cveID: "CVE-2017-0144", vendorProject: "Microsoft", product: "SMBv1", vulnerabilityName: "EternalBlue RCE", dateAdded: "2022-03-25", dueDate: "2022-04-15", knownRansomwareCampaignUse: "Known" },
];
function KevWatch() {
  const { t } = useLang();
  const [data, setData] = useState<Kev[]>(KEV_FALLBACK);
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    try {
      const r = await fetch("https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json", { cache: "no-store" });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      const list: Kev[] = (j.vulnerabilities || []).slice(0, 15);
      setData(list); setLive(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
      setLive(false);
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          {live ? t("Dados em direto", "Live data") : t("Modo offline (amostra)", "Offline mode (sample)")}
          {err && <span className="ml-2 text-destructive">· {err}</span>}
        </div>
        <Button size="sm" variant="outline" onClick={load} disabled={loading}>
          <RefreshCw className={`h-3.5 w-3.5 mr-1 ${loading ? "animate-spin" : ""}`} />
          {t("Atualizar", "Refresh")}
        </Button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border/60">
        <table className="w-full text-xs">
          <thead className="bg-muted/40 text-left">
            <tr>
              <th className="px-3 py-2">CVE</th>
              <th className="px-3 py-2">{t("Produto", "Product")}</th>
              <th className="px-3 py-2">{t("Vulnerabilidade", "Vulnerability")}</th>
              <th className="px-3 py-2">{t("Adicionada", "Added")}</th>
              <th className="px-3 py-2">{t("Prazo", "Due")}</th>
              <th className="px-3 py-2">Ransomware</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 15).map((k) => (
              <tr key={k.cveID} className="border-t border-border/50">
                <td className="px-3 py-2 font-mono">
                  <a href={`https://nvd.nist.gov/vuln/detail/${k.cveID}`} target="_blank" rel="noopener noreferrer" className="text-primary inline-flex items-center gap-1 hover:underline">
                    {k.cveID}<ExternalLink className="h-3 w-3" />
                  </a>
                </td>
                <td className="px-3 py-2">{k.vendorProject} <span className="text-muted-foreground">/ {k.product}</span></td>
                <td className="px-3 py-2">{k.vulnerabilityName}</td>
                <td className="px-3 py-2 font-mono">{k.dateAdded}</td>
                <td className="px-3 py-2 font-mono">{k.dueDate}</td>
                <td className="px-3 py-2">
                  {k.knownRansomwareCampaignUse === "Known" && <Badge className="bg-destructive/15 text-destructive border-destructive/40">Known</Badge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-muted-foreground">{t("Fonte: CISA Known Exploited Vulnerabilities Catalog (KEV).", "Source: CISA Known Exploited Vulnerabilities Catalog (KEV).")}</p>
    </div>
  );
}

/* ---------- Page shell --------------------------------------------------- */
export default function JuniorEdgePage() {
  const { t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader
        eyebrow="Junior Edge"
        title={t("Toolkit do Estagiário — Recruiter-Grade", "Intern Toolkit — Recruiter-Grade")}
        description={t(
          "Cinco ferramentas operacionais escolhidas como se fosse um recrutador exigente da Axians, Siemens, Inetum ou BNP a avaliar um candidato a estágio CET-5: cada uma demonstra uma competência diferente — triagem SOC, scoring CVSS, maturidade NIST CSF 2.0, análise de cabeçalhos de phishing e vigilância CISA KEV.",
          "Five operational tools picked as a tough recruiter at Axians, Siemens, Inetum or BNP would for a CET-5 intern candidate: each shows a distinct skill — SOC triage, CVSS scoring, NIST CSF 2.0 maturity, phishing header analysis and CISA KEV watch.",
        )}
      />

      <Tabs defaultValue="triage" className="w-full">
        <TabsList className="grid grid-cols-2 sm:grid-cols-5 gap-1 h-auto">
          <TabsTrigger value="triage" className="text-xs gap-1"><Siren className="h-3.5 w-3.5" />SOC Triage</TabsTrigger>
          <TabsTrigger value="cvss" className="text-xs gap-1"><Calculator className="h-3.5 w-3.5" />CVSS 3.1</TabsTrigger>
          <TabsTrigger value="csf" className="text-xs gap-1"><Radar className="h-3.5 w-3.5" />NIST CSF</TabsTrigger>
          <TabsTrigger value="headers" className="text-xs gap-1"><MailWarning className="h-3.5 w-3.5" />Headers</TabsTrigger>
          <TabsTrigger value="kev" className="text-xs gap-1"><ShieldAlert className="h-3.5 w-3.5" />KEV Watch</TabsTrigger>
        </TabsList>

        <TabsContent value="triage" className="mt-4">
          <Panel title={t("Simulador de Triagem SOC", "SOC Triage Simulator")} icon={<Target className="h-4 w-4" />} accent="primary">
            <p className="text-xs text-muted-foreground mb-3">
              {t("Recebes alertas reais de SIEM/EDR. Classifica severidade e ação. O recrutador avalia raciocínio, não memorização.",
                 "You receive realistic SIEM/EDR alerts. Classify severity and action. Recruiters score reasoning, not memorization.")}
            </p>
            <TriageSimulator />
          </Panel>
        </TabsContent>

        <TabsContent value="cvss" className="mt-4">
          <Panel title={t("Calculadora CVSS 3.1 + SLA", "CVSS 3.1 Calculator + SLA")} icon={<Calculator className="h-4 w-4" />} accent="accent">
            <p className="text-xs text-muted-foreground mb-3">
              {t("Implementa a fórmula oficial FIRST.org. Mostra Base Score, severidade e SLA de tratamento sugerido.",
                 "Implements the official FIRST.org formula. Shows Base Score, severity and suggested treatment SLA.")}
            </p>
            <CvssCalc />
          </Panel>
        </TabsContent>

        <TabsContent value="csf" className="mt-4">
          <Panel title={t("Auto-avaliação NIST CSF 2.0", "NIST CSF 2.0 Self-Assessment")} icon={<Radar className="h-4 w-4" />} accent="primary">
            <p className="text-xs text-muted-foreground mb-3">
              {t("Posiciona a organização nos 6 funções (Govern adicionada na v2.0) por Implementation Tier 1–4.",
                 "Position the organization across the 6 functions (Govern added in v2.0) by Implementation Tier 1–4.")}
            </p>
            <CsfMaturity />
          </Panel>
        </TabsContent>

        <TabsContent value="headers" className="mt-4">
          <Panel title={t("Analisador de Cabeçalhos de Phishing", "Phishing Header Analyzer")} icon={<MailWarning className="h-4 w-4" />} accent="accent">
            <p className="text-xs text-muted-foreground mb-3">
              {t("Cola cabeçalhos brutos. Verifica SPF/DKIM/DMARC, divergência From↔Reply-To↔Return-Path e nº de hops.",
                 "Paste raw headers. Checks SPF/DKIM/DMARC, From↔Reply-To↔Return-Path mismatch and hop count.")}
            </p>
            <HeaderAnalyzer />
          </Panel>
        </TabsContent>

        <TabsContent value="kev" className="mt-4">
          <Panel title={t("CISA KEV Watch", "CISA KEV Watch")} icon={<ShieldAlert className="h-4 w-4" />} accent="primary">
            <p className="text-xs text-muted-foreground mb-3">
              {t("Vulnerabilidades exploradas conhecidas (KEV) com prazo BOD 22-01 da CISA — o que tem de ser corrigido já.",
                 "Known Exploited Vulnerabilities (KEV) with CISA BOD 22-01 deadlines — what must be patched now.")}
            </p>
            <KevWatch />
          </Panel>
        </TabsContent>
      </Tabs>

      <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-500/5 p-4 flex items-start gap-3">
        <Award className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
        <div className="text-xs text-foreground/90">
          <div className="font-semibold mb-1 flex items-center gap-2"><Briefcase className="h-3.5 w-3.5" /> {t("Como apresentar isto numa entrevista", "How to pitch this in an interview")}</div>
          <p>
            {t(
              "“Construí estas 5 ferramentas de raiz como projeto de curso CET-5. Cada uma cobre uma competência exigida pela equipa: triagem L1, CVSS, maturidade NIST CSF 2.0, análise de phishing e gestão de vulnerabilidades exploradas. Tudo client-side, sem dados sensíveis, alinhado com ISO 27001, NIS2 e RGPD.”",
              "“I built these 5 tools from scratch as my CET-5 capstone. Each covers a skill the team needs: L1 triage, CVSS, NIST CSF 2.0 maturity, phishing analysis and exploited-vulnerability management. All client-side, no sensitive data, aligned with ISO 27001, NIS2 and GDPR.”",
            )}
          </p>
        </div>
      </div>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
