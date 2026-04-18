import { Activity, Network, Search, Wrench, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

const CARDS = [
  {
    to: "/portfolio/edr/workflow", icon: Activity,
    pt: { title: "Monitorização EDR/XDR", desc: "Pipeline Detect → Triage → Respond com severidade." },
    en: { title: "EDR/XDR Monitoring", desc: "Detect → Triage → Respond pipeline with severity." },
  },
  {
    to: "/portfolio/network/cli", icon: Network,
    pt: { title: "Segurança de Redes", desc: "Simulador Cisco IOS, VLANs, subnets e port-security." },
    en: { title: "Network Security", desc: "Cisco IOS simulator, VLANs, subnets and port-security." },
  },
  {
    to: "/portfolio/osint/domains", icon: Search,
    pt: { title: "Ferramentas OSINT", desc: "DNS/RDAP reais e parser EXIF local para metadados." },
    en: { title: "OSINT Tools", desc: "Real DNS/RDAP and local EXIF metadata parser." },
  },
  {
    to: "/portfolio/arsenal/pentest", icon: Wrench,
    pt: { title: "Arsenal de Ferramentas", desc: "Comandos PTES de pentest e visualizador de logs." },
    en: { title: "Tool Arsenal", desc: "PTES pentest commands and log viewer." },
  },
];

export default function PortfolioIndex() {
  const { lang, t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader
        eyebrow="Portfolio"
        title={t("Security Operations Dashboard", "Security Operations Dashboard")}
        description={t(
          "Coleção de páginas profissionais com exemplos práticos: EDR/XDR, redes, OSINT e arsenal ofensivo.",
          "Collection of professional pages with hands-on examples: EDR/XDR, networking, OSINT and offensive arsenal.",
        )}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {CARDS.map(c => {
          const I = c.icon;
          const text = lang === "pt" ? c.pt : c.en;
          return (
            <Link key={c.to} to={c.to} className="group focus:outline-none">
              <Panel title={text.title} icon={<I className="h-4 w-4" />}>
                <p className="text-sm text-muted-foreground">{text.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                  {t("Abrir", "Open")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Panel>
            </Link>
          );
        })}
      </div>
    </PortfolioShell>
  );
}
