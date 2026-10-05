import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ZapShell, ZapPageHeader, ZAP_NAV } from "./ZapLayout";
import { COMPONENTS } from "./data/zapLab";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "DAST", en: "DAST", descPt: "Testa aplicações web em execução, de fora para dentro, como um atacante.", descEn: "Tests running web apps from the outside in, like an attacker." },
  { pt: "Proxy intercetor", en: "Intercepting proxy", descPt: "Regista e permite editar cada pedido HTTP entre o browser e a aplicação.", descEn: "Records and lets you edit every HTTP request between browser and app." },
  { pt: "Passivo vs Ativo", en: "Passive vs Active", descPt: "Baseline passivo seguro para produção; scan ativo apenas em staging autorizado.", descEn: "Passive baseline safe for production; active scan only on authorised staging." },
  { pt: "Contextos & Auth", en: "Contexts & Auth", descPt: "Âmbito, exclusões e login automático para testar áreas autenticadas.", descEn: "Scope, exclusions and automatic login to test authenticated areas." },
  { pt: "Automação & CI/CD", en: "Automation & CI/CD", descPt: "Docker, Automation Framework YAML e API para pipelines e SIEM.", descEn: "Docker, YAML Automation Framework and API for pipelines and SIEM." },
  { pt: "OWASP Top 10 & SLA", en: "OWASP Top 10 & SLA", descPt: "Alertas mapeados para OWASP/CWE e prazos de correção ligados ao módulo SLA.", descEn: "Alerts mapped to OWASP/CWE with fix deadlines tied to the SLA module." },
];

export default function ZapIndexPage() {
  const { t, pick } = useLang();
  return (
    <ZapShell>
      <ZapPageHeader
        kicker="ZAP Center"
        titlePt="OWASP ZAP — Segurança de Aplicações Web"
        titleEn="OWASP ZAP — Web Application Security"
        descPt="Separador dedicado ao OWASP ZAP: arquitetura e componentes, instalação e API, contextos e autenticação, alertas e relatórios, scan policies e scripts, checklist de integração no laboratório (VLAN 90 → DMZ) e material de estudo com quiz e flashcards."
        descEn="Dedicated section for OWASP ZAP: architecture and components, install and API, contexts and authentication, alerts and reports, scan policies and scripts, lab integration checklist (VLAN 90 → DMZ) and study material with quiz and flashcards."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="text-sm font-semibold text-amber-300 mb-1">{pick(h.pt, h.en)}</div>
            <p className="text-sm text-muted-foreground leading-relaxed">{pick(h.descPt, h.descEn)}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Componentes da solução", "Solution components")}</h2>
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
                <td className="px-3 py-2 font-mono text-[12px] text-amber-300">{c.name}</td>
                <td className="px-3 py-2 font-mono text-[12px] text-muted-foreground whitespace-nowrap">{c.port}</td>
                <td className="px-3 py-2 text-muted-foreground">{pick(c.pt, c.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Percurso recomendado", "Recommended path")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {ZAP_NAV.filter((n) => n.to !== "/zap").map((n) => {
          const I = n.icon;
          return (
            <Link key={n.to} to={n.to} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors">
              <span className="rounded-lg bg-amber-500/15 p-2 ring-1 ring-amber-500/30"><I className="h-4 w-4 text-amber-400" /></span>
              <span className="flex-1 text-sm font-medium text-foreground">{pick(n.labelPt, n.labelEn)}</span>
              <ArrowRight className="h-4 w-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
        <a href="https://www.zaproxy.org/docs/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-amber-500/40 transition-colors">
          <span className="rounded-lg bg-amber-500/15 p-2 ring-1 ring-amber-500/30"><ExternalLink className="h-4 w-4 text-amber-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial do ZAP", "Official ZAP documentation")}</span>
        </a>
      </div>
    </ZapShell>
  );
}
