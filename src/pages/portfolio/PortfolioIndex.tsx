import { Activity, Network, Search, Wrench, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

type Card = {
  to: string;
  icon: typeof Activity;
  scope: "Host" | "Network" | "Cloud" | "OSINT";
  tools: string[];
  pt: { title: string; desc: string; outcome: string };
  en: { title: string; desc: string; outcome: string };
};

const CARDS: Card[] = [
  {
    to: "/portfolio/edr/workflow", icon: Activity, scope: "Host",
    tools: ["CrowdStrike", "Wazuh", "Sigma"],
    pt: { title: "Monitorização EDR/XDR", desc: "Pipeline Detect → Triage → Respond com severidade.", outcome: "Relatório de incidente gerado e contenção aplicada." },
    en: { title: "EDR/XDR Monitoring", desc: "Detect → Triage → Respond pipeline with severity.", outcome: "Incident report generated and containment applied." },
  },
  {
    to: "/portfolio/network/cli", icon: Network, scope: "Network",
    tools: ["Cisco IOS", "VLAN", "Port-Security"],
    pt: { title: "Segurança de Redes", desc: "Simulador Cisco IOS, VLANs, subnets e port-security.", outcome: "Hardening L2 validado em laboratório." },
    en: { title: "Network Security", desc: "Cisco IOS simulator, VLANs, subnets and port-security.", outcome: "L2 hardening validated in lab." },
  },
  {
    to: "/portfolio/osint/domains", icon: Search, scope: "OSINT",
    tools: ["DNS-over-HTTPS", "RDAP", "EXIF"],
    pt: { title: "Ferramentas OSINT", desc: "DNS/RDAP reais e parser EXIF local para metadados.", outcome: "Footprint de domínios e fugas de metadados identificadas." },
    en: { title: "OSINT Tools", desc: "Real DNS/RDAP and local EXIF metadata parser.", outcome: "Domain footprint and metadata leaks identified." },
  },
  {
    to: "/portfolio/arsenal/pentest", icon: Wrench, scope: "Host",
    tools: ["Nmap", "Suricata", "Metasploit"],
    pt: { title: "Arsenal de Ferramentas", desc: "Comandos PTES de pentest e visualizador de logs.", outcome: "Vulnerabilidades documentadas e mitigadas." },
    en: { title: "Tool Arsenal", desc: "PTES pentest commands and log viewer.", outcome: "Vulnerabilities documented and mitigated." },
  },
];

const SCOPE_COLOR: Record<Card["scope"], string> = {
  Host: "text-primary border-primary/30 bg-primary/5",
  Network: "text-accent border-accent/30 bg-accent/5",
  Cloud: "text-cyan-400 border-cyan-400/30 bg-cyan-400/5",
  OSINT: "text-amber-400 border-amber-400/30 bg-amber-400/5",
};

export default function PortfolioIndex() {
  const { lang, t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader
        eyebrow="SecOps Center"
        title={t("Security Operations Dashboard", "Security Operations Dashboard")}
        description={t(
          "Projetos práticos com escopo, ferramentas e resultados — todos executados em laboratórios self-hosted.",
          "Hands-on projects with scope, tools and outcomes — all executed in self-hosted labs.",
        )}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {CARDS.map(c => {
          const I = c.icon;
          const text = lang === "pt" ? c.pt : c.en;
          return (
            <Link key={c.to} to={c.to} className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
              <Panel title={text.title} icon={<I className="h-4 w-4" />}>
                <p className="text-sm text-muted-foreground">{text.desc}</p>

                <dl className="mt-4 grid grid-cols-1 gap-2 text-[12px] font-mono">
                  <div className="flex items-start gap-2">
                    <dt className="w-16 shrink-0 text-muted-foreground/70 uppercase tracking-wider text-[10px] pt-0.5">Scope</dt>
                    <dd>
                      <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] ${SCOPE_COLOR[c.scope]}`}>
                        <ShieldCheck className="h-2.5 w-2.5 mr-1" />{c.scope}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <dt className="w-16 shrink-0 text-muted-foreground/70 uppercase tracking-wider text-[10px] pt-0.5">Tools</dt>
                    <dd className="flex flex-wrap gap-1">
                      {c.tools.map(tool => (
                        <span key={tool} className="rounded border border-border/60 bg-secondary/40 px-1.5 py-0.5 text-[10px] text-foreground/80">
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

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                  {t("Abrir projeto", "Open project")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Panel>
            </Link>
          );
        })}
      </div>
    </PortfolioShell>
  );
}
