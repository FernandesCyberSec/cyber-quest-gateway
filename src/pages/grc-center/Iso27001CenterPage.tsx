import { lazy, Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const IsoDonut = lazy(() => import("./charts/IsoDonut"));

const DOMAINS = [
  { code: "A.5",  pt: "Políticas",                en: "Policies",                  status: "ok" },
  { code: "A.6",  pt: "Organização",              en: "Organization",              status: "warn" },
  { code: "A.7",  pt: "Recursos Humanos",         en: "Human Resources",           status: "ok" },
  { code: "A.8",  pt: "Gestão de Ativos",         en: "Asset Management",          status: "fail" },
  { code: "A.9",  pt: "Controlo de Acessos",      en: "Access Control",            status: "warn" },
  { code: "A.10", pt: "Criptografia",             en: "Cryptography",              status: "ok" },
  { code: "A.11", pt: "Segurança Física",         en: "Physical Security",         status: "ok" },
  { code: "A.12", pt: "Segurança Operacional",    en: "Operations Security",       status: "warn" },
  { code: "A.13", pt: "Comunicações",             en: "Communications",            status: "ok" },
  { code: "A.14", pt: "Aquisição de Sistemas",    en: "System Acquisition",        status: "fail" },
  { code: "A.15", pt: "Fornecedores",             en: "Suppliers",                 status: "warn" },
  { code: "A.16", pt: "Gestão de Incidentes",     en: "Incident Management",       status: "ok" },
  { code: "A.17", pt: "Continuidade",             en: "Continuity",                status: "fail" },
  { code: "A.18", pt: "Conformidade",             en: "Compliance",                status: "warn" },
];

const ICON: Record<string, string> = { ok: "✅", warn: "⚠️", fail: "❌" };

export default function Iso27001CenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="ISO 27001 Assessment" />
      <PageHeader toolKey="iso27001"
        eyebrow="ISO 27001:2022"
        title={t("ISO 27001 — Avaliação de Maturidade", "ISO 27001 — Maturity Assessment")}
        description={t("Mapeamento dos 14 domínios Anexo A com gap analysis.", "Mapping of all 14 Annex A domains with gap analysis.")}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Conformidade global", "Overall compliance")} className="md:col-span-1" accent="accent">
          <div style={{ height: 200 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <IsoDonut />
            </Suspense>
          </div>
        </Panel>
        <Panel title={t("Controlos por domínio", "Controls per domain")} icon={<ShieldCheck className="h-4 w-4" />} className="md:col-span-2" accent="accent">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[12px]" style={{ minHeight: 240 }}>
            {DOMAINS.map((d) => (
              <li key={d.code} className="flex items-center justify-between border-b border-border/30 pb-1">
                <span><span className="text-violet-300">{d.code}</span> · {lang === "pt" ? d.pt : d.en}</span>
                <span>{ICON[d.status]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">A.8 → {t("Remediar", "Remediate")}</Button>}
              toolName="ISO 27001 · A.8"
              actionPt="Implementar inventário de ativos com classificação CIA"
              actionEn="Implement asset inventory with CIA classification"
              command="iso-toolkit assess --domain A.8 --plan 30d"
              simulatedOutput={["[+] gap: inventory missing classification", "[ok] action plan: 30 days · owner: IT Manager"]}
              references={["ISO 27001:2022 A.8", "Prazo 30/60/90 dias"]}
            />
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">A.17 → {t("Remediar", "Remediate")}</Button>}
              toolName="ISO 27001 · A.17"
              actionPt="Documentar plano de continuidade de negócio (BCP)"
              actionEn="Document business continuity plan (BCP)"
              command="iso-toolkit assess --domain A.17 --plan 90d"
              simulatedOutput={["[+] gap: BCP not documented", "[ok] action plan: 90 days · owner: CISO"]}
              references={["ISO 27001:2022 A.17", "Prazo 90 dias"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
