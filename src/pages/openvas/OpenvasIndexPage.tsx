import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { OpenvasShell, OpenvasPageHeader, OPENVAS_NAV } from "./OpenvasLayout";
import { COMPONENTS } from "./data/openvasLab";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
  { pt: "Scanner de vulnerabilidades", en: "Vulnerability scanner", descPt: "Greenbone Community Edition com mais de 100 000 testes (NVTs) atualizados diariamente pelo feed.", descEn: "Greenbone Community Edition with over 100,000 tests (NVTs) refreshed daily by the feed." },
  { pt: "QoD", en: "QoD", descPt: "Quality of Detection: mede a confiança da deteção e separa achados reais de ruído.", descEn: "Quality of Detection: measures detection confidence and separates real findings from noise." },
  { pt: "Scan autenticado", en: "Authenticated scanning", descPt: "SSH em Linux e SMB/WinRM em Windows para enumerar pacotes e patches em falta.", descEn: "SSH on Linux and SMB/WinRM on Windows to enumerate packages and missing patches." },
  { pt: "Overrides & Notes", en: "Overrides & Notes", descPt: "Falsos positivos e riscos aceites documentados com justificação, evidência e validade.", descEn: "False positives and accepted risks documented with justification, evidence and expiry." },
  { pt: "GMP / gvm-tools", en: "GMP / gvm-tools", descPt: "Automação de scans e exportação de relatórios para o SIEM e para o dossiê de auditoria.", descEn: "Scan automation and report export into the SIEM and the audit dossier." },
  { pt: "SLA & KEV", en: "SLA & KEV", descPt: "Prazos por severidade com override da lista KEV da CISA, ligados ao módulo de SLA.", descEn: "Severity-based deadlines with CISA KEV override, wired into the SLA module." },
];

export default function OpenvasIndexPage() {
  const { t, pick } = useLang();
  return (
    <OpenvasShell>
      <OpenvasPageHeader
        kicker="OpenVAS Center"
        titlePt="OpenVAS / Greenbone — Gestão de Vulnerabilidades"
        titleEn="OpenVAS / Greenbone — Vulnerability Management"
        descPt="Separador dedicado ao Greenbone Community Edition: arquitetura e componentes, instalação e feeds, alvos e credenciais, relatórios e severidade (CVSS + QoD), configurações de scan e NVTs, checklist de integração no laboratório (VLAN 90) e material de estudo com quiz e flashcards."
        descEn="Dedicated section for Greenbone Community Edition: architecture and components, install and feeds, targets and credentials, reports and severity (CVSS + QoD), scan configs and NVTs, lab integration checklist (VLAN 90) and study material with quiz and flashcards."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.en} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <div className="text-sm font-semibold text-emerald-300 mb-1">{pick(h.pt, h.en)}</div>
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
                <td className="px-3 py-2 font-mono text-[12px] text-emerald-300">{c.name}</td>
                <td className="px-3 py-2 font-mono text-[12px] text-muted-foreground whitespace-nowrap">{c.port}</td>
                <td className="px-3 py-2 text-muted-foreground">{pick(c.pt, c.en)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Percurso recomendado", "Recommended path")}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {OPENVAS_NAV.filter((n) => n.to !== "/openvas").map((n) => {
          const I = n.icon;
          return (
            <Link key={n.to} to={n.to} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-colors">
              <span className="rounded-lg bg-emerald-500/15 p-2 ring-1 ring-emerald-500/30"><I className="h-4 w-4 text-emerald-400" /></span>
              <span className="flex-1 text-sm font-medium text-foreground">{pick(n.labelPt, n.labelEn)}</span>
              <ArrowRight className="h-4 w-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
        <a href="https://docs.greenbone.net/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 hover:border-emerald-500/40 transition-colors">
          <span className="rounded-lg bg-emerald-500/15 p-2 ring-1 ring-emerald-500/30"><ExternalLink className="h-4 w-4 text-emerald-400" /></span>
          <span className="flex-1 text-sm font-medium text-foreground">{t("Documentação oficial Greenbone", "Official Greenbone documentation")}</span>
        </a>
      </div>
    </OpenvasShell>
  );
}
