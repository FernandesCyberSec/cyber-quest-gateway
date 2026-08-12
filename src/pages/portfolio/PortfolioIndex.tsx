import { Activity, ServerCog, Network, Wrench, ArrowRight, ShieldCheck, Database, Bug, Clock, Search, GitCompareArrows } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { CountUp } from "./components/CountUp";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { AnalyzeNowDialog } from "@/components/AnalyzeNowDialog";
import { useLang } from "@/contexts/LanguageContext";

type Card = {
  to: string;
  icon: typeof Activity;
  scope: "Host" | "Network" | "Cloud" | "OSINT" | "Organization";
  tools: string[];
  pt: { title: string; desc: string; outcome: string; metrics: string };
  en: { title: string; desc: string; outcome: string; metrics: string };
};

const CARDS: Card[] = [
  {
    to: "/portfolio/homelab", icon: ServerCog, scope: "Network",
    tools: ["MikroTik", "Wazuh", "Security Onion", "SOAR"],
    pt: { title: "O Meu Laboratório", desc: "Laboratório real: 9 VLANs no MikroTik RB5009, Wazuh, Security Onion, honeypot OT e motor SOAR.", outcome: "Segmentação, deteção e resposta documentadas de ponta a ponta.", metrics: "9 VLANs · 6 equipamentos · SOAR com tiers de autonomia" },
    en: { title: "My Lab", desc: "Real lab: 9 VLANs on MikroTik RB5009, Wazuh, Security Onion, OT honeypot and SOAR engine.", outcome: "Segmentation, detection and response documented end to end.", metrics: "9 VLANs · 6 devices · SOAR with autonomy tiers" },
  },
  {
    to: "/portfolio/edr/workflow", icon: Activity, scope: "Host",
    tools: ["CrowdStrike", "Wazuh", "Sigma"],
    pt: { title: "Monitorização EDR/XDR", desc: "Pipeline Detect → Triage → Respond com severidade e MITRE ATT&CK.", outcome: "Relatório de incidente gerado e contenção aplicada.", metrics: "127 alertas · 3 incidentes contidos · MTTD 4 min" },
    en: { title: "EDR/XDR Monitoring",  desc: "Detect → Triage → Respond pipeline with severity and MITRE ATT&CK.",   outcome: "Incident report generated and containment applied.",   metrics: "127 alerts · 3 incidents contained · MTTD 4 min" },
  },
  {
    to: "/portfolio/network/cli", icon: Network, scope: "Network",
    tools: ["Cisco IOS", "VLAN", "Port-Security"],
    pt: { title: "Segurança de Redes", desc: "Simulador Cisco IOS, VLANs, subnets e port-security em laboratório.", outcome: "Hardening L2 validado em laboratório.", metrics: "12 VLANs · port-security 48 portas · 0 violações" },
    en: { title: "Network Security",   desc: "Cisco IOS simulator, VLANs, subnets and port-security in lab.",      outcome: "L2 hardening validated in lab.",       metrics: "12 VLANs · port-security 48 ports · 0 violations" },
  },
  {
    to: "/portfolio/arsenal/pentest", icon: Wrench, scope: "Host",
    tools: ["Nmap", "Suricata", "Metasploit"],
    pt: { title: "Arsenal de Ferramentas", desc: "Comandos PTES de pentest e visualizador de logs SIEM-style.", outcome: "Vulnerabilidades documentadas e mitigadas.", metrics: "15 CVEs testados · 8 vulnerabilidades documentadas" },
    en: { title: "Tool Arsenal",           desc: "PTES pentest commands and SIEM-style log viewer.",            outcome: "Vulnerabilities documented and mitigated.",  metrics: "15 CVEs tested · 8 vulnerabilities documented" },
  },
  {
    to: "/portfolio/blueteam/threat-hunting", icon: Search, scope: "Host",
    tools: ["Sigma", "Wazuh", "Sysmon"],
    pt: { title: "Threat Hunting", desc: "Caça proativa baseada em hipóteses MITRE ATT&CK e queries Sigma/KQL/SPL.", outcome: "Hipóteses validadas e regras Sigma versionadas.", metrics: "12 TTPs · regras Sigma open-source" },
    en: { title: "Threat Hunting", desc: "Proactive hunting using MITRE ATT&CK hypotheses and Sigma/KQL/SPL queries.", outcome: "Validated hypotheses and versioned Sigma rules.", metrics: "12 TTPs · open-source Sigma rules" },
  },
  {
    to: "/portfolio/blueteam/purple-teaming", icon: GitCompareArrows, scope: "Organization",
    tools: ["Atomic RT", "Caldera", "VECTR"],
    pt: { title: "Purple Teaming", desc: "Validação de deteções via Atomic Red Team / Caldera + ATT&CK Navigator.", outcome: "Coverage MITRE medida e gaps documentados.", metrics: "Atomic RT · Caldera · 100% open-source" },
    en: { title: "Purple Teaming", desc: "Detection validation via Atomic Red Team / Caldera + ATT&CK Navigator.", outcome: "MITRE coverage measured and gaps documented.", metrics: "Atomic RT · Caldera · 100% open-source" },
  },
  {
    to: "/portfolio/siem/dashboard", icon: Database, scope: "Network",
    tools: ["Elastic SIEM", "Wazuh", "Splunk"],
    pt: { title: "SIEM Dashboard", desc: "Centralização de eventos via Elastic, Wazuh e Splunk com correlação em tempo real.", outcome: "Detection rules e dashboards operacionais.", metrics: "847 eventos/min · 3 críticos · 12 médios" },
    en: { title: "SIEM Dashboard", desc: "Event centralization via Elastic, Wazuh and Splunk with real-time correlation.",   outcome: "Operational detection rules and dashboards.", metrics: "847 events/min · 3 critical · 12 medium" },
  },
  {
    to: "/portfolio/vulnmgmt", icon: Bug, scope: "Host",
    tools: ["OpenVAS", "Nessus", "Nikto"],
    pt: { title: "Gestão de Vulnerabilidades", desc: "Pipeline de scanning autenticado, triage por CVSS e plano de patching.", outcome: "Vulnerabilidades críticas mitigadas em 72h.", metrics: "127 hosts · 23 CVEs · 4 críticos" },
    en: { title: "Vulnerability Management",   desc: "Authenticated scanning, CVSS triage and patching plan.",                outcome: "Critical vulnerabilities mitigated in 72h.",  metrics: "127 hosts · 23 CVEs · 4 critical" },
  },
  {
    to: "/portfolio/ir/timeline", icon: Clock, scope: "Host",
    tools: ["Suricata", "CrowdStrike", "Velociraptor"],
    pt: { title: "Incident Response Timeline", desc: "Cronologia minuto-a-minuto de um incidente em laboratório isolado.", outcome: "MTTD 2 min · MTTR 90 min · post-mortem documentado.", metrics: "1 host isolado · 6 etapas · severidade High" },
    en: { title: "Incident Response Timeline", desc: "Minute-by-minute timeline of a lab incident.",                       outcome: "MTTD 2 min · MTTR 90 min · post-mortem documented.",  metrics: "1 host isolated · 6 steps · severity High" },
  },
];

const SCOPE_COLOR: Record<Card["scope"], string> = {
  Host: "text-primary border-primary/30 bg-primary/5",
  Network: "text-accent border-accent/30 bg-accent/5",
  Cloud: "text-cyan-400 border-cyan-400/30 bg-cyan-400/5",
  OSINT: "text-amber-400 border-amber-400/30 bg-amber-400/5",
  Organization: "text-violet-400 border-violet-400/30 bg-violet-400/5",
};

type Stat = { labelPt: string; labelEn: string; value: number; suffix?: string; decimals?: number };
const STATS: Stat[] = [
  { labelPt: "Projetos Ativos", labelEn: "Active Projects", value: 9 },
  { labelPt: "Ferramentas",     labelEn: "Tools",           value: 24 },
  { labelPt: "CVEs Testados",   labelEn: "CVEs Tested",     value: 23 },
  { labelPt: "Uptime",          labelEn: "Uptime",          value: 99.9, suffix: "%", decimals: 1 },
];

export default function PortfolioIndex() {
  const { lang, t, pick, pickAny } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="SecOps Center" />
      <div className="flex items-start justify-between gap-3 mb-2">
        <PageHeader
          eyebrow="SecOps Center"
          title={t("Security Operations Dashboard", "Security Operations Dashboard")}
          description={t(
            "Projetos práticos com escopo, ferramentas e resultados — todos executados em laboratórios self-hosted.",
            "Hands-on projects with scope, tools and outcomes — all executed in self-hosted labs.",
          )}
        />
        <div className="shrink-0 pt-1"><AnalyzeNowDialog accent="primary" /></div>
      </div>

      {/* Global stats — fixed height to reserve space (CLS-safe) */}
      <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 92 }}>
        {STATS.map((s) => (
          <div key={s.labelEn} className="rounded-xl border border-border/60 bg-card/60 backdrop-blur px-4 py-3 flex flex-col justify-center" style={{ minHeight: 88 }}>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {pick(s.labelPt, s.labelEn)}
            </div>
            <div className="mt-1 text-2xl font-bold font-mono text-primary tabular-nums">
              <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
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
              style={{ minHeight: 280 }}
            >
              <Panel title={text.title} icon={<I className="h-4 w-4" />} className="h-full">
                <p className="text-sm text-muted-foreground">{text.desc}</p>

                <div
                  className="mt-3 rounded-md border border-border/40 bg-secondary/30 px-2.5 py-1.5 text-[11px] font-mono text-foreground/80"
                  style={{ minHeight: 28 }}
                >
                  {text.metrics}
                </div>

                <dl className="mt-3 grid grid-cols-1 gap-1.5 text-[12px] font-mono">
                  <div className="flex items-start gap-2">
                    <dt className="w-16 shrink-0 text-muted-foreground/70 uppercase tracking-wider text-[10px] pt-0.5">Scope</dt>
                    <dd>
                      <span
                        className={`inline-flex items-center rounded border px-1.5 text-[10px] ${SCOPE_COLOR[c.scope]}`}
                        style={{ minWidth: 64, height: 18, lineHeight: "16px" }}
                      >
                        <ShieldCheck className="h-2.5 w-2.5 mr-1" />{c.scope}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <dt className="w-16 shrink-0 text-muted-foreground/70 uppercase tracking-wider text-[10px] pt-0.5">Tools</dt>
                    <dd className="flex flex-wrap gap-1">
                      {c.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-border/60 bg-secondary/40 px-1.5 text-[10px] text-foreground/80 inline-flex items-center"
                          style={{ height: 18 }}
                        >
                          {tool}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <dt className="w-16 shrink-0 text-muted-foreground/70 uppercase tracking-wider text-[10px] pt-0.5">Outcome</dt>
                    <dd className="text-foreground/80 normal-case">{text.outcome}</dd>
                  </div>
                </dl>

                <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                  {t("Abrir projeto", "Open project")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Panel>
            </Link>
          );
        })}
      </div>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
