import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SuricataShell, SuricataPageHeader, SURICATA_NAV } from "./SuricataLayout";
import { COMPONENTS } from "./data/suricataLab";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "IDS / IPS / NSM", en: "IDS / IPS / NSM", descPt: "Um só motor para deteção passiva (mirror/TAP), prevenção inline e registo completo de protocolos.", descEn: "One engine for passive detection (mirror/TAP), inline prevention and full protocol logging." },
  { pt: "EVE JSON", en: "EVE JSON", descPt: "Saída unificada: alertas, flows, DNS, HTTP, TLS e ficheiros, um objeto por linha, pronta para o SIEM.", descEn: "Unified output: alerts, flows, DNS, HTTP, TLS and files, one object per line, SIEM-ready." },
  { pt: "Regras ET / custom", en: "ET / custom rules", descPt: "Fontes ET Open/Pro mais regras próprias com suricata-update, thresholds e suppressions.", descEn: "ET Open/Pro feeds plus your own rules with suricata-update, thresholds and suppressions." },
  { pt: "MITRE ATT&CK", en: "MITRE ATT&CK", descPt: "Mapear assinaturas a táticas e técnicas para medir a cobertura de deteção.", descEn: "Map signatures to tactics and techniques to measure detection coverage." },
  { pt: "Multi-thread", en: "Multi-thread", descPt: "Runmodes workers com AF_PACKET: escala por núcleo e perda mínima em ligações rápidas.", descEn: "Worker runmodes with AF_PACKET: per-core scaling and minimal loss on fast links." },
  { pt: "Integração SIEM", en: "SIEM integration", descPt: "Filebeat envia o eve.json para o Elasticsearch/Kibana ou Wazuh para correlação.", descEn: "Filebeat ships eve.json to Elasticsearch/Kibana or Wazuh for correlation." },
];

export default function SuricataIndexPage() {
  const { t, pick } = useLang();
  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata Center"
        titlePt="Suricata — IDS/IPS de rede"
        titleEn="Suricata — network IDS/IPS"
        descPt="Separador dedicado ao Suricata: modos IDS/IPS/NSM, instalação do sensor com porta mirror no MikroTik, EVE JSON, gestão de regras com suricata-update, thresholds, checklist de integração no laboratório e material de estudo com quiz e flashcards."
        descEn="Dedicated Suricata section: IDS/IPS/NSM modes, sensor install with a MikroTik mirror port, EVE JSON, rule management with suricata-update, thresholds, lab integration checklist and study material with quiz and flashcards."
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
        <a href="https://docs.suricata.io/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-orange-500/40 transition-colors">
          <span className="rounded-lg bg-orange-500/15 p-2 ring-1 ring-orange-500/30"><ExternalLink className="h-4 w-4 text-orange-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial do Suricata", "Official Suricata documentation")}</span>
        </a>
      </div>
    </SuricataShell>
  );
}
