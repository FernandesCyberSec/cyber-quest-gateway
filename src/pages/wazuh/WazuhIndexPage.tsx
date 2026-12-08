import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { WazuhShell, WazuhPageHeader, WAZUH_NAV } from "./WazuhLayout";
import { COMPONENTS } from "./data/wazuhLab";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "HIDS + FIM", en: "HIDS + FIM", descPt: "Deteção em host e integridade de ficheiros em tempo real (syscheck).", descEn: "Host-based detection and realtime file integrity (syscheck)." },
  { pt: "SCA / CIS", en: "SCA / CIS", descPt: "Avaliação contínua de configuração contra CIS Benchmarks.", descEn: "Continuous configuration assessment against CIS Benchmarks." },
  { pt: "Vulnerabilidades", en: "Vulnerabilities", descPt: "Correlação do inventário de pacotes com feeds CVE/NVD.", descEn: "Package inventory correlated with CVE/NVD feeds." },
  { pt: "MITRE ATT&CK", en: "MITRE ATT&CK", descPt: "Alertas mapeados a táticas e técnicas para medir cobertura.", descEn: "Alerts mapped to tactics and techniques to measure coverage." },
  { pt: "Active Response", en: "Active Response", descPt: "Resposta automática (firewall-drop) e integração com o motor SOAR.", descEn: "Automated response (firewall-drop) and SOAR engine integration." },
  { pt: "Conformidade", en: "Compliance", descPt: "Vistas PCI DSS, GDPR, NIST 800-53 — evidência para NIS2 Art. 21.", descEn: "PCI DSS, GDPR, NIST 800-53 views — evidence for NIS2 Art. 21." },
];

export default function WazuhIndexPage() {
  const { t, pick } = useLang();
  return (
    <WazuhShell>
      <WazuhPageHeader
        kicker="Wazuh Center"
        titlePt="Wazuh — XDR & SIEM open-source"
        titleEn="Wazuh — open-source XDR & SIEM"
        descPt="Separador dedicado ao Wazuh: arquitetura, instalação, agentes, dashboards, fluxo de alertas, escrita de regras, checklist de integração no laboratório (VLAN 10) e material de estudo com quiz e flashcards."
        descEn="Dedicated Wazuh section: architecture, install, agents, dashboards, alert flow, rule authoring, lab integration checklist (VLAN 10) and study material with quiz and flashcards."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="text-sm font-semibold text-cyan-300 mb-1">{pick(h.pt, h.en)}</div>
            <p className="text-sm text-muted-foreground leading-relaxed">{pick(h.descPt, h.descEn)}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Componentes da stack", "Stack components")}</h2>
      <div className="mb-6 overflow-x-auto rounded-xl border border-border/60">
        <table className="w-full text-sm">
          <thead className="bg-secondary/40 text-left">
            <tr>
              <th className="px-3 py-2 font-semibold">{t("Componente", "Component")}</th>
              <th className="px-3 py-2 font-semibold">{t("Portas", "Ports")}</th>
              <th className="px-3 py-2 font-semibold">{t("Função", "Role")}</th>
            </tr>
          </thead>
          <tbody>
            {COMPONENTS.map((c) => (
              <tr key={c.name} className="border-t border-border/50">
                <td className="px-3 py-2 font-mono text-[12px] text-cyan-300 whitespace-nowrap">{c.name}</td>
                <td className="px-3 py-2 font-mono text-[12px] text-muted-foreground whitespace-nowrap">{c.port}</td>
                <td className="px-3 py-2 text-muted-foreground">{pick(c.pt, c.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Percurso recomendado", "Recommended path")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {WAZUH_NAV.filter((n) => n.to !== "/wazuh").map((n) => {
          const I = n.icon;
          return (
            <Link key={n.to} to={n.to} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-colors">
              <span className="rounded-lg bg-cyan-500/15 p-2 ring-1 ring-cyan-500/30"><I className="h-4 w-4 text-cyan-400" /></span>
              <span className="flex-1 text-sm font-medium text-foreground">{pick(n.labelPt, n.labelEn)}</span>
              <ArrowRight className="h-4 w-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
        <Link to="/projetos/cybershield-dfir" className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary"><ArrowRight className="h-4 w-4 text-primary" /><span className="text-sm font-medium">CyberShield DFIR — integração Sigma e triagem</span></Link>
        <a href="https://documentation.wazuh.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-cyan-500/40 transition-colors">
          <span className="rounded-lg bg-cyan-500/15 p-2 ring-1 ring-cyan-500/30"><ExternalLink className="h-4 w-4 text-cyan-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial Wazuh", "Official Wazuh documentation")}</span>
        </a>
      </div>
    </WazuhShell>
  );
}
