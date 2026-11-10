import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { KibanaShell, KibanaPageHeader, KIBANA_NAV } from "./KibanaLayout";
import { COMPONENTS } from "./data/kibanaData";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "Discover + KQL", en: "Discover + KQL", descPt: "Pesquisa em tempo real com Kibana Query Language, filtros e intervalo temporal.", descEn: "Real-time search with Kibana Query Language, filters and time range." },
  { pt: "Lens & Dashboards", en: "Lens & Dashboards", descPt: "Visualizações drag-and-drop agrupadas em dashboards partilháveis por equipa.", descEn: "Drag-and-drop visualisations grouped into shareable team dashboards." },
  { pt: "Data views", en: "Data views", descPt: "Definem os índices e o campo temporal que o Kibana consulta (logs-*, alertas).", descEn: "Define the indices and time field Kibana queries (logs-*, alerts)." },
  { pt: "Spaces + RBAC", en: "Spaces + RBAC", descPt: "Objetos separados por equipa (SOC, OT, Lab) com roles por feature.", descEn: "Objects separated per team (SOC, OT, Lab) with per-feature roles." },
  { pt: "Alerting", en: "Alerting", descPt: "Regras agendadas com ações via connectors: e-mail, webhook, SOAR.", descEn: "Scheduled rules with actions via connectors: email, webhook, SOAR." },
  { pt: "Saved Objects", en: "Saved Objects", descPt: "Exportação .ndjson de dashboards e regras para backup e partilha.", descEn: ".ndjson export of dashboards and rules for backup and sharing." },
];

export default function KibanaIndexPage() {
  const { t, pick } = useLang();
  return (
    <KibanaShell>
      <KibanaPageHeader
        kicker="Kibana Center"
        titlePt="Kibana — visualização e alertas"
        titleEn="Kibana — visualisation and alerting"
        descPt="Separador dedicado ao Kibana: instalação e hardening (TLS, chaves, sessões), data views, Discover e KQL, dashboards em Lens, Spaces com RBAC, regras de alerta com connectors, checklist do laboratório (VLAN 10) e material de estudo com quiz e flashcards."
        descEn="Dedicated Kibana section: install and hardening (TLS, keys, sessions), data views, Discover and KQL, Lens dashboards, Spaces with RBAC, alert rules with connectors, lab checklist (VLAN 10) and study material with quiz and flashcards."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="text-sm font-semibold text-violet-300 mb-1">{pick(h.pt, h.en)}</div>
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
                <td className="px-3 py-2 font-mono text-[12px] text-violet-300 whitespace-nowrap">{c.name}</td>
                <td className="px-3 py-2 font-mono text-[12px] text-muted-foreground whitespace-nowrap">{c.port}</td>
                <td className="px-3 py-2 text-muted-foreground">{pick(c.pt, c.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Percurso recomendado", "Recommended path")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {KIBANA_NAV.filter((n) => n.to !== "/kibana").map((n) => {
          const I = n.icon;
          return (
            <Link key={n.to} to={n.to} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-violet-500/40 hover:bg-violet-500/5 transition-colors">
              <span className="rounded-lg bg-violet-500/15 p-2 ring-1 ring-violet-500/30"><I className="h-4 w-4 text-violet-400" /></span>
              <span className="flex-1 text-sm font-medium text-foreground">{pick(n.labelPt, n.labelEn)}</span>
              <ArrowRight className="h-4 w-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
        <a href="https://www.kibana.co/guide/en/security/current/index.html" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-violet-500/40 transition-colors">
          <span className="rounded-lg bg-violet-500/15 p-2 ring-1 ring-violet-500/30"><ExternalLink className="h-4 w-4 text-violet-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial Kibana Security", "Official Kibana Security documentation")}</span>
        </a>
      </div>
    </KibanaShell>
  );
}
