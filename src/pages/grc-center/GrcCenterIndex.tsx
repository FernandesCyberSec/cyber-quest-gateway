import { lazy, memo, Suspense } from "react";
import { ShieldCheck, ClipboardCheck, FileBarChart, Scale, Building2, Users, BookOpen, ArrowRight, ShieldAlert, Mail, Network } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { CountUp } from "../portfolio/components/CountUp";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { GrcShell } from "./GrcLayout";
import { AnalyzeNowDialog } from "@/components/AnalyzeNowDialog";
import { LazyOnVisible } from "@/shared/components";
import { useLang } from "@/contexts/LanguageContext";

// Lazy charts
const IsoDonut = lazy(() => import("./charts/IsoDonut"));
const NistRadar = lazy(() => import("./charts/NistRadar"));
const RiskHeatmap = lazy(() => import("./charts/RiskHeatmap"));
const AwarenessLine = lazy(() => import("./charts/AwarenessLine"));
const BiaBars = lazy(() => import("./charts/BiaBars"));

type Card = {
  to: string;
  icon: typeof ShieldCheck;
  pt: { title: string; metrics: string; desc: string };
  en: { title: string; metrics: string; desc: string };
  tools: string[];
  chart: "iso" | "nist" | "risk" | "gdpr" | "bia" | "awareness" | "checker" | "stride" | "phishing" | "tprm";
};

const CARDS: Card[] = [
  {
    to: "/grc-center/iso27001", icon: ShieldCheck, chart: "iso",
    tools: ["ISO 27001:2022", "ISMS Toolkit"],
    pt: { title: "ISO 27001 Assessment", metrics: "93 controlos · 67% conformes · 8 NC · 3 críticas", desc: "Avaliação de maturidade por domínio com gap analysis." },
    en: { title: "ISO 27001 Assessment", metrics: "93 controls · 67% compliant · 8 NC · 3 critical",   desc: "Per-domain maturity assessment with gap analysis." },
  },
  {
    to: "/grc-center/nist", icon: ClipboardCheck, chart: "nist",
    tools: ["NIST CSF 2.0", "SP 800-53"],
    pt: { title: "NIST CSF 2.0", metrics: "6 funções · 23 categorias · Maturidade nível 3", desc: "Govern · Identify · Protect · Detect · Respond · Recover." },
    en: { title: "NIST CSF 2.0", metrics: "6 functions · 23 categories · Maturity level 3",  desc: "Govern · Identify · Protect · Detect · Respond · Recover." },
  },
  {
    to: "/grc-center/risk-register", icon: FileBarChart, chart: "risk",
    tools: ["ISO 31000", "NIST SP 800-30"],
    pt: { title: "Risk Register", metrics: "34 riscos · 4 críticos · 9 altos · 14 médios · 7 baixos", desc: "Heat map 5x5 com top riscos e plano de tratamento." },
    en: { title: "Risk Register", metrics: "34 risks · 4 critical · 9 high · 14 medium · 7 low",     desc: "5x5 heat map with top risks and treatment plan." },
  },
  {
    to: "/grc-center/gdpr", icon: Scale, chart: "gdpr",
    tools: ["RGPD UE 2016/679", "CNPD"],
    pt: { title: "RGPD Compliance", metrics: "23 processos · 18 conformes · 3 em revisão · 2 NC", desc: "Princípios RGPD, RAT e plano de remediação." },
    en: { title: "GDPR Compliance",  metrics: "23 processes · 18 compliant · 3 review · 2 NC",     desc: "GDPR principles, RoPA and remediation plan." },
  },
  {
    to: "/grc-center/bia", icon: Building2, chart: "bia",
    tools: ["ISO 22301", "BIA Framework"],
    pt: { title: "Business Impact Analysis", metrics: "12 processos críticos · RTO médio 4h · RPO médio 2h", desc: "Análise por processo com plano de continuidade." },
    en: { title: "Business Impact Analysis", metrics: "12 critical processes · avg RTO 4h · avg RPO 2h",     desc: "Per-process analysis with continuity plan." },
  },
  {
    to: "/grc-center/awareness", icon: Users, chart: "awareness",
    tools: ["Phishing Simulation", "KnowBe4"],
    pt: { title: "Security Awareness", metrics: "47 utilizadores · 89% formação · taxa phishing 12%", desc: "Evolução 6 meses e taxa de clique por departamento." },
    en: { title: "Security Awareness", metrics: "47 users · 89% trained · phishing rate 12%",          desc: "6-month evolution and click rate by department." },
  },
  {
    to: "/grc-center/checker", icon: BookOpen, chart: "checker",
    tools: ["ISO 27001", "NIST CSF", "RGPD"],
    pt: { title: "Compliance Checker", metrics: "Maturidade ISO 27001: 67%", desc: "Checklist de controlos com gap analysis automático." },
    en: { title: "Compliance Checker", metrics: "ISO 27001 maturity: 67%",   desc: "Controls checklist with automatic gap analysis." },
  },
  {
    to: "/grc-center/threat-modeling", icon: ShieldAlert, chart: "stride",
    tools: ["STRIDE", "PASTA", "MITRE ATT&CK"],
    pt: { title: "Threat Modeling (STRIDE)", metrics: "6 categorias · DFD · shift-left design", desc: "Modelação de ameaças por interação com mapeamento a TTPs." },
    en: { title: "Threat Modeling (STRIDE)", metrics: "6 categories · DFD · shift-left design", desc: "Per-interaction threat modeling mapped to TTPs." },
  },
  {
    to: "/grc-center/phishing", icon: Mail, chart: "phishing",
    tools: ["NIS2 21(2)(g)", "ISO 27001 A.6.3"],
    pt: { title: "Phishing Simulator", metrics: "Click <10% · Report >40% · Dwell <5min", desc: "Programa em 5 fases com just-in-time training e KPIs executivos." },
    en: { title: "Phishing Simulator", metrics: "Click <10% · Report >40% · Dwell <5min", desc: "5-phase program with just-in-time training and executive KPIs." },
  },
  {
    to: "/grc-center/tprm", icon: Network, chart: "tprm",
    tools: ["NIS2 21(2)(d)", "ISO 27001 A.5.19-A.5.22", "DORA Cap. V"],
    pt: { title: "TPRM Center (Vendor Risk)", metrics: "Tier 1-4 · Registry of information · 4-eyes offboarding", desc: "Ciclo de vida de fornecedores com tiering, due diligence e monitorização contínua." },
    en: { title: "TPRM Center (Vendor Risk)", metrics: "Tier 1-4 · Register of information · 4-eyes offboarding", desc: "Vendor lifecycle with tiering, due diligence and continuous monitoring." },
  },
  {
    to: "/grc-center/iec62443", icon: ShieldCheck, chart: "iso",
    tools: ["ISA/IEC 62443", "FR1–FR7", "SL 0–4"],
    pt: { title: "ISA/IEC 62443 (OT)", metrics: "7 FR · 5 SL · Zonas/Conduits · CSMS", desc: "Cibersegurança em IACS — Asset Owner, Integrador e Vendor com ZCR e Component Requirements." },
    en: { title: "ISA/IEC 62443 (OT)", metrics: "7 FR · 5 SL · Zones/Conduits · CSMS", desc: "IACS cybersecurity — Asset Owner, Integrator and Vendor with ZCR and Component Requirements." },
  },
];

const STATS = [
  { labelPt: "Controlos",     labelEn: "Controls",   value: 114 },
  { labelPt: "Riscos",        labelEn: "Risks",      value: 34 },
  { labelPt: "Conformidade",  labelEn: "Compliance", value: 78, suffix: "%" },
  { labelPt: "Auditorias",    labelEn: "Audits",     value: 6 },
];

const MiniChart = memo(function MiniChart({ kind }: { kind: Card["chart"] }) {
  const fallback = <div className="h-full w-full animate-pulse rounded-md bg-muted/30" />;
  return (
    <LazyOnVisible minHeight={100} fallback={fallback}>
      <div style={{ height: 100 }}>
        <Suspense fallback={fallback}>
          {kind === "iso" && <IsoDonut compact />}
          {kind === "nist" && <NistRadar compact />}
          {kind === "risk" && <RiskHeatmap compact />}
          {kind === "awareness" && <AwarenessLine compact />}
          {kind === "bia" && <BiaBars compact />}
          {kind === "gdpr" && (
            <div className="h-full flex items-center justify-center font-mono text-[11px] text-muted-foreground">
              ✅ 18 · ⚠️ 3 · ❌ 2
            </div>
          )}
          {kind === "checker" && (
            <div className="h-full flex flex-col items-center justify-center gap-1.5 px-3">
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-violet-500" style={{ width: "67%" }} />
              </div>
              <div className="font-mono text-[11px] text-muted-foreground">ISO 27001 · 67%</div>
            </div>
          )}
          {kind === "stride" && (
            <div className="h-full grid grid-cols-6 gap-1 px-2 items-center">
              {["S","T","R","I","D","E"].map((l) => (
                <div key={l} className="aspect-square rounded bg-violet-500/10 border border-violet-500/30 flex items-center justify-center font-mono text-[11px] text-violet-300">{l}</div>
              ))}
            </div>
          )}
          {kind === "phishing" && (
            <div className="h-full flex items-center justify-around font-mono text-[11px] text-muted-foreground px-3">
              <div className="text-center"><div className="text-emerald-400 text-base">&lt;10%</div>click</div>
              <div className="text-center"><div className="text-violet-400 text-base">&gt;40%</div>report</div>
              <div className="text-center"><div className="text-cyan-400 text-base">&lt;5m</div>dwell</div>
            </div>
          )}
          {kind === "tprm" && (
            <div className="h-full flex items-center justify-center gap-2 font-mono text-[11px]">
              {[{l:"T1",c:"bg-destructive/30 border-destructive/50"},{l:"T2",c:"bg-warning/30 border-warning/50"},{l:"T3",c:"bg-violet-500/20 border-violet-500/40"},{l:"T4",c:"bg-emerald-500/20 border-emerald-500/40"}].map((x) => (
                <div key={x.l} className={`h-10 w-10 rounded border ${x.c} flex items-center justify-center text-foreground/80`}>{x.l}</div>
              ))}
            </div>
          )}
        </Suspense>
      </div>
    </LazyOnVisible>
  );
});

export default function GrcCenterIndex() {
  const { t, lang, pick, pickAny } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <div className="flex items-start justify-between gap-3 mb-2">
        <PageHeader
          eyebrow="GRC Center"
          title={t("Governance · Risk · Compliance", "Governance · Risk · Compliance")}
          description={t(
            "Avaliação de maturidade ISO 27001, NIST CSF 2.0, RGPD, gestão de riscos e continuidade de negócio.",
            "ISO 27001, NIST CSF 2.0 maturity assessment, GDPR, risk management and business continuity.",
          )}
        />
        <div className="shrink-0 pt-1"><AnalyzeNowDialog accent="accent" /></div>
      </div>

      <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 92 }}>
        {STATS.map((s) => (
          <div key={s.labelEn} className="rounded-xl border border-border/60 bg-card/60 backdrop-blur px-4 py-3 flex flex-col justify-center" style={{ minHeight: 88 }}>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {pick(s.labelPt, s.labelEn)}
            </div>
            <div className="mt-1 text-2xl font-bold font-mono text-violet-400 tabular-nums">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CARDS.map((c) => {
          const I = c.icon;
          const text = pickAny(c.pt, c.en);
          return (
            <Link
              key={c.to}
              to={c.to}
              className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl block"
              style={{ minHeight: 320 }}
            >
              <Panel title={text.title} icon={<I className="h-4 w-4" />} className="h-full" accent="accent">
                <div className="rounded-md border border-violet-500/20 bg-violet-500/5 px-2.5 py-1.5 text-[11px] font-mono text-foreground/85" style={{ minHeight: 28 }}>
                  {text.metrics}
                </div>

                <div className="mt-3 rounded-md border border-border/40 bg-secondary/20 p-2" style={{ minHeight: 100 }}>
                  <MiniChart kind={c.chart} />
                </div>

                <p className="mt-3 text-sm text-muted-foreground">{text.desc}</p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {c.tools.map((tool) => (
                    <span key={tool} className="rounded border border-border/60 bg-secondary/40 px-1.5 text-[10px] text-foreground/80 inline-flex items-center font-mono" style={{ height: 18 }}>
                      {tool}
                    </span>
                  ))}
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-violet-300 group-hover:gap-2.5 transition-all">
                  {t("Abrir módulo", "Open module")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Panel>
            </Link>
          );
        })}
      </div>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
