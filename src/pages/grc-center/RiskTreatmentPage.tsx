import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { Shield, ArrowRightLeft, CheckCircle2, XCircle } from "lucide-react";

const STRATEGIES = [
  {
    id: "mitigate",
    icon: Shield,
    pt: "Mitigar",
    en: "Mitigate",
    descPt: "Aplicar controlos para reduzir probabilidade ou impacto (ex.: MFA, backups, segmentação).",
    descEn: "Apply controls to reduce likelihood or impact (e.g. MFA, backups, segmentation).",
    color: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  },
  {
    id: "transfer",
    icon: ArrowRightLeft,
    pt: "Transferir",
    en: "Transfer",
    descPt: "Partilhar o risco com terceiros (seguro cibernético, contrato com fornecedor).",
    descEn: "Share the risk with a third party (cyber insurance, supplier contract).",
    color: "text-sky-300 border-sky-500/30 bg-sky-500/10",
  },
  {
    id: "accept",
    icon: CheckCircle2,
    pt: "Aceitar",
    en: "Accept",
    descPt: "Aceitar formalmente quando o custo do controlo excede o impacto residual.",
    descEn: "Formally accept when control cost exceeds residual impact.",
    color: "text-yellow-300 border-yellow-500/30 bg-yellow-500/10",
  },
  {
    id: "avoid",
    icon: XCircle,
    pt: "Evitar",
    en: "Avoid",
    descPt: "Eliminar a atividade que gera o risco (descontinuar serviço, mudar processo).",
    descEn: "Eliminate the activity producing the risk (discontinue service, change process).",
    color: "text-rose-300 border-rose-500/30 bg-rose-500/10",
  },
];

const PLANS = [
  { id: "R01", riskPt: "Acesso não autorizado a portal cliente", riskEn: "Unauthorized access to client portal", strat: "mitigate", ownerPt: "CISO", ownerEn: "CISO", due: "2026-Q3" },
  { id: "R02", riskPt: "Ransomware em estações", riskEn: "Workstation ransomware", strat: "mitigate", ownerPt: "Operações TI", ownerEn: "IT Operations", due: "2026-Q2" },
  { id: "R03", riskPt: "Falha de fornecedor crítico SaaS", riskEn: "Critical SaaS supplier failure", strat: "transfer", ownerPt: "Procurement", ownerEn: "Procurement", due: "2026-Q4" },
  { id: "R04", riskPt: "Falha de hardware legado", riskEn: "Legacy hardware failure", strat: "accept", ownerPt: "CTO", ownerEn: "CTO", due: "2027-Q1" },
];

export default function RiskTreatmentPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="risk-treatment"
        eyebrow="GRC · Risk Management"
        title={t("Tratamento de Riscos", "Risk Treatment")}
        description={t(
          "Quatro estratégias clássicas (ISO 27005 / NIST RMF) e plano de tratamento conceptual.",
          "Four classic strategies (ISO 27005 / NIST RMF) and conceptual treatment plan.",
        )}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STRATEGIES.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.id} className={`rounded-lg border p-4 ${s.color}`}>
              <Icon className="h-5 w-5 mb-2" />
              <div className="text-sm font-semibold">{lang === "pt" ? s.pt : s.en}</div>
              <p className="text-xs mt-1 opacity-90">{lang === "pt" ? s.descPt : s.descEn}</p>
            </div>
          );
        })}
      </div>
      <Panel title={t("Plano de tratamento (exemplo)", "Treatment plan (example)")} className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr className="border-b border-border/50">
                <th className="text-left py-2 px-2">ID</th>
                <th className="text-left py-2 px-2">{t("Risco", "Risk")}</th>
                <th className="text-left py-2 px-2">{t("Estratégia", "Strategy")}</th>
                <th className="text-left py-2 px-2">{t("Dono", "Owner")}</th>
                <th className="text-left py-2 px-2">{t("Prazo", "Due")}</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => {
                const s = STRATEGIES.find((x) => x.id === p.strat)!;
                return (
                  <tr key={p.id} className="border-b border-border/30">
                    <td className="py-2 px-2 font-mono text-xs">{p.id}</td>
                    <td className="py-2 px-2">{lang === "pt" ? p.riskPt : p.riskEn}</td>
                    <td className="py-2 px-2">
                      <span className={`px-2 py-0.5 text-xs rounded border ${s.color}`}>
                        {lang === "pt" ? s.pt : s.en}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-muted-foreground">{lang === "pt" ? p.ownerPt : p.ownerEn}</td>
                    <td className="py-2 px-2 text-muted-foreground font-mono text-xs">{p.due}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
