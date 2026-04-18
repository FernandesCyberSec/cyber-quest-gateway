import { BookOpen } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const CONTROLS = [
  { id: "ISO A.5",  pt: "Políticas de segurança",       ok: "ok" },
  { id: "ISO A.9",  pt: "Controlo de acessos (MFA)",     ok: "warn" },
  { id: "NIST PR.AC", pt: "Identidade e autenticação",   ok: "ok" },
  { id: "NIST DE.CM", pt: "Monitorização contínua",      ok: "warn" },
  { id: "RGPD Art.32", pt: "Medidas técnicas e organizativas", ok: "ok" },
  { id: "ISO A.17", pt: "Continuidade de negócio",       ok: "fail" },
];

const ICON: Record<string, string> = { ok: "✅", warn: "⚠️", fail: "❌" };

export default function CheckerCenterPage() {
  const { t } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="Compliance Checker" />
      <PageHeader toolKey="checker" eyebrow="Multi-framework" title={t("Compliance Checker", "Compliance Checker")} description={t("Checklist combinado ISO 27001 + NIST CSF + RGPD com gap analysis automático.", "Combined ISO 27001 + NIST CSF + GDPR checklist with automatic gap analysis.")} />
      <div className="grid gap-4">
        <Panel title={t("Maturidade geral", "Overall maturity")} icon={<BookOpen className="h-4 w-4" />} accent="accent">
          <div className="font-mono text-[12px] mb-2 flex items-center justify-between">
            <span>{t("ISO 27001", "ISO 27001")}</span>
            <span className="text-violet-300">67%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-violet-500" style={{ width: "67%" }} />
          </div>
        </Panel>
        <Panel title={t("Controlos", "Controls")} accent="accent">
          <ul className="space-y-1 font-mono text-[12px]" style={{ minHeight: 220 }}>
            {CONTROLS.map((c) => (
              <li key={c.id} className="flex items-center justify-between border-b border-border/30 pb-1">
                <span><span className="text-violet-300">{c.id}</span> · {c.pt}</span>
                <span>{ICON[c.ok]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Gerar gap analysis", "Generate gap analysis")}</Button>}
              toolName="Compliance Checker"
              actionPt="Gerar relatório de gap analysis multi-framework"
              actionEn="Generate multi-framework gap analysis report"
              command="checker analyze --frameworks iso27001,nist,gdpr --output gap.pdf"
              simulatedOutput={["[+] scanning 114 controls...", "[+] 4 critical gaps · 8 medium · 12 low", "[ok] report: gap_analysis_2026-04-18.pdf"]}
              references={["ISO 27001", "NIST CSF 2.0", "RGPD"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
