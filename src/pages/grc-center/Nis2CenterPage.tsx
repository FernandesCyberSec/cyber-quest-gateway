import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { BookOpen, Clock, AlertTriangle, ShieldCheck } from "lucide-react";

const SECTORS = [
  { pt: "Energia", en: "Energy" },
  { pt: "Transportes", en: "Transport" },
  { pt: "Banca", en: "Banking" },
  { pt: "Saúde", en: "Health" },
  { pt: "Água", en: "Water" },
  { pt: "Infraestrutura digital", en: "Digital infrastructure" },
  { pt: "Administração pública", en: "Public administration" },
  { pt: "Espaço", en: "Space" },
];

const OBLIGATIONS = [
  { pt: "Gestão de risco e governance de cibersegurança", en: "Cybersecurity risk management & governance" },
  { pt: "Tratamento de incidentes e plano de continuidade", en: "Incident handling & continuity plan" },
  { pt: "Segurança da cadeia de fornecimento", en: "Supply chain security" },
  { pt: "MFA, criptografia e controlo de acesso", en: "MFA, cryptography and access control" },
  { pt: "Formação contínua de utilizadores", en: "Continuous user training" },
];

export default function Nis2CenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="nis2"
        eyebrow="GRC · Compliance"
        title="NIS2 · Directive (EU) 2022/2555"
        description={t(
          "Diretiva europeia que reforça obrigações mínimas de cibersegurança em entidades essenciais e importantes.",
          "EU directive raising minimum cybersecurity obligations for essential and important entities.",
        )}
      />
      <div className="grid lg:grid-cols-3 gap-3">
        <Panel title={t("Setores abrangidos", "Covered sectors")}>
          <div className="flex flex-wrap gap-2">
            {SECTORS.map((s) => (
              <span key={s.en} className="text-xs px-2 py-1 rounded border border-border/50 bg-secondary/40">
                {lang === "pt" ? s.pt : s.en}
              </span>
            ))}
          </div>
        </Panel>
        <Panel title={t("Prazos de notificação", "Notification deadlines")}>
          <ul className="text-sm space-y-3">
            <li className="flex gap-2">
              <Clock className="h-4 w-4 text-warning shrink-0 mt-0.5" />
              <span><b>24h</b> · {t("Aviso prévio (early warning)", "Early warning")}</span>
            </li>
            <li className="flex gap-2">
              <Clock className="h-4 w-4 text-warning shrink-0 mt-0.5" />
              <span><b>72h</b> · {t("Notificação detalhada", "Detailed notification")}</span>
            </li>
            <li className="flex gap-2">
              <Clock className="h-4 w-4 text-warning shrink-0 mt-0.5" />
              <span><b>1 {t("mês", "month")}</b> · {t("Relatório final ao CSIRT", "Final report to CSIRT")}</span>
            </li>
          </ul>
        </Panel>
        <Panel title={t("Coimas potenciais", "Potential fines")}>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li className="flex gap-2"><AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /><span>{t("Entidades essenciais: até €10M ou 2% do volume de negócios.", "Essential entities: up to €10M or 2% of turnover.")}</span></li>
            <li className="flex gap-2"><AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /><span>{t("Entidades importantes: até €7M ou 1,4% do volume de negócios.", "Important entities: up to €7M or 1.4% of turnover.")}</span></li>
          </ul>
        </Panel>
      </div>
      <Panel title={t("Obrigações principais (Art. 21)", "Core obligations (Art. 21)")} className="mt-4">
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          {OBLIGATIONS.map((o) => (
            <li key={o.en} className="flex gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{lang === "pt" ? o.pt : o.en}</span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title={t("Em Portugal", "In Portugal")} className="mt-4">
        <p className="text-sm text-muted-foreground flex gap-2">
          <BookOpen className="h-4 w-4 shrink-0 mt-0.5" />
          {t(
            "Transposição via Decreto-Lei nº 65/2021 (atualizado). Autoridade competente: CNCS — Centro Nacional de Cibersegurança.",
            "Transposed via Decree-Law 65/2021 (updated). Competent authority: CNCS — Portuguese National Cybersecurity Centre.",
          )}
        </p>
      </Panel>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
