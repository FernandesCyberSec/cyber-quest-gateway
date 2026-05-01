import { Scale } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const PRINCIPLES = [
  { pt: "Licitude e transparência",       en: "Lawfulness and transparency",     ok: true },
  { pt: "Limitação de finalidade",        en: "Purpose limitation",              ok: true },
  { pt: "Minimização de dados",           en: "Data minimization",               ok: true },
  { pt: "Exatidão dos dados",             en: "Accuracy",                        ok: null },
  { pt: "Limitação de conservação",       en: "Storage limitation",              ok: true },
  { pt: "Integridade e confidencialidade",en: "Integrity and confidentiality",   ok: true },
  { pt: "Responsabilidade (accountability)", en: "Accountability",               ok: false },
];

export default function GdprCenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="RGPD / GDPR" />
      <PageHeader toolKey="gdpr" eyebrow="RGPD UE 2016/679" title={t("RGPD — Conformidade", "GDPR — Compliance")} description={t("Princípios, RAT (Registo de Atividades de Tratamento) e plano CNPD.", "Principles, RoPA and CNPD action plan.")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={t("Princípios RGPD", "GDPR principles")} icon={<Scale className="h-4 w-4" />} accent="accent">
          <ul className="space-y-1 font-mono text-[12px]" style={{ minHeight: 220 }}>
            {PRINCIPLES.map((p) => (
              <li key={p.en} className="flex items-center justify-between border-b border-border/30 pb-1">
                <span>{lang === "pt" ? p.pt : p.en}</span>
                <span>{p.ok === true ? "✅" : p.ok === false ? "❌" : "⚠️"}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={t("RAT (Registo de Atividades)", "RoPA (Records of Processing)")} accent="accent">
          <div className="font-mono text-[11px] space-y-1.5" style={{ minHeight: 220 }}>
            <div className="grid grid-cols-3 gap-2 text-muted-foreground border-b border-border/40 pb-1">
              <span>{t("Processo", "Process")}</span>
              <span>{t("Base legal", "Legal basis")}</span>
              <span>{t("Estado", "Status", "Statut")}</span>
            </div>
            {[
              { p: "Recrutamento", b: "Art. 6(1)(b)", s: "✅" },
              { p: "Marketing",    b: "Art. 6(1)(a)", s: "✅" },
              { p: "RH",           b: "Art. 6(1)(c)", s: "⚠️" },
              { p: "Newsletter",   b: "Art. 6(1)(a)", s: "❌" },
              { p: "Logs",         b: "Art. 6(1)(f)", s: "✅" },
            ].map((r) => (
              <div key={r.p} className="grid grid-cols-3 gap-2 border-b border-border/20 pb-1">
                <span className="text-foreground/85">{r.p}</span>
                <span className="text-muted-foreground">{r.b}</span>
                <span>{r.s}</span>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">RGPD → {t("Remediar accountability", "Remediate accountability")}</Button>}
              toolName="RGPD · Accountability"
              actionPt="Implementar política de accountability documentada"
              actionEn="Implement documented accountability policy"
              command="gdpr-toolkit policy --principle accountability --owner DPO"
              simulatedOutput={["[+] gap: no documented policy", "[ok] template generated · review by DPO"]}
              references={["RGPD Art. 5(2)", "CNPD: cnpd.pt", "Prazo CNPD 72h para violações"]}
            />
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
