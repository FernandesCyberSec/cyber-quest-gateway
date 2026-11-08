import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SuricataShell, SuricataPageHeader, SURICATA_NAV } from "./SuricataLayout";
import { COMPONENTS } from "./data/suricataLab";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "SIEM + EDR", en: "SIEM + EDR", descPt: "Suricata Security junta deteção em host (Suricata Defend) e análise de logs numa só stack.", descEn: "Suricata Security combines host detection (Suricata Defend) with log analytics in one stack." },
  { pt: "ECS", en: "ECS", descPt: "Suricata Common Schema: campos normalizados que permitem correlacionar fontes diferentes.", descEn: "Suricata Common Schema: normalised fields that let you correlate different sources." },
  { pt: "Detection Engine", en: "Detection Engine", descPt: "Regras query, threshold, EQL, indicator match e machine learning.", descEn: "Query, threshold, EQL, indicator match and machine learning rules." },
  { pt: "MITRE ATT&CK", en: "MITRE ATT&CK", descPt: "Cobertura por tática e técnica calculada a partir das regras ativas.", descEn: "Tactic and technique coverage computed from the enabled rules." },
  { pt: "Fleet", en: "Fleet", descPt: "Gestão central de agentes e integrações por política de zona do laboratório.", descEn: "Central agent and integration management, one policy per lab zone." },
  { pt: "Respostas & SOAR", en: "Responses & SOAR", descPt: "Isolar host, matar processo ou webhook para o motor SOAR na VLAN 98.", descEn: "Isolate host, kill process or webhook into the VLAN 98 SOAR engine." },
];

export default function SuricataIndexPage() {
  const { t, pick } = useLang();
  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata Center"
        titlePt="Suricata Stack — SIEM & EDR"
        titleEn="Suricata Stack — SIEM & EDR"
        descPt="Separador dedicado ao Suricatasearch, Kibana e Suricata Security: arquitetura, instalação, Fleet e agentes, dashboards, fluxo de alertas, regras de deteção, checklist de integração no laboratório (VLAN 10) e material de estudo com quiz e flashcards."
        descEn="Dedicated section for Suricatasearch, Kibana and Suricata Security: architecture, install, Fleet and agents, dashboards, alert flow, detection rules, lab integration checklist (VLAN 10) and study material with quiz and flashcards."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="text-sm font-semibold text-orange-300 mb-1">{pick(h.pt, h.en)}</div>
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
                <td className="px-3 py-2 font-mono text-[12px] text-orange-300 whitespace-nowrap">{c.name}</td>
                <td className="px-3 py-2 font-mono text-[12px] text-muted-foreground whitespace-nowrap">{c.port}</td>
                <td className="px-3 py-2 text-muted-foreground">{pick(c.pt, c.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Percurso recomendado", "Recommended path")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {SURICATA_NAV.filter((n) => n.to !== "/suricata").map((n) => {
          const I = n.icon;
          return (
            <Link key={n.to} to={n.to} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-orange-500/40 hover:bg-orange-500/5 transition-colors">
              <span className="rounded-lg bg-orange-500/15 p-2 ring-1 ring-orange-500/30"><I className="h-4 w-4 text-orange-400" /></span>
              <span className="flex-1 text-sm font-medium text-foreground">{pick(n.labelPt, n.labelEn)}</span>
              <ArrowRight className="h-4 w-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
        <a href="https://www.suricata.co/guide/en/security/current/index.html" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-orange-500/40 transition-colors">
          <span className="rounded-lg bg-orange-500/15 p-2 ring-1 ring-orange-500/30"><ExternalLink className="h-4 w-4 text-orange-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial Suricata Security", "Official Suricata Security documentation")}</span>
        </a>
      </div>
    </SuricataShell>
  );
}
