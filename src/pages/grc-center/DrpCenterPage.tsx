import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { Recycle, Database, Cloud, ShieldAlert } from "lucide-react";

const PHASES = [
  { pt: "Ativação", en: "Activation", descPt: "Declaração formal do desastre e convocação da equipa.", descEn: "Formal disaster declaration and team mobilisation." },
  { pt: "Recuperação", en: "Recovery", descPt: "Restauro de sistemas críticos a partir de backups e site alternativo.", descEn: "Restore critical systems from backups and alternate site." },
  { pt: "Reconstituição", en: "Reconstitution", descPt: "Validação de integridade e regresso à operação normal.", descEn: "Integrity validation and return to normal operation." },
  { pt: "Lições aprendidas", en: "Lessons learned", descPt: "Revisão pós-incidente e atualização do plano.", descEn: "Post-incident review and plan update." },
];

const STRATEGIES = [
  { icon: Database, pt: "Backup 3-2-1", en: "3-2-1 Backup", descPt: "3 cópias, 2 suportes, 1 fora do site.", descEn: "3 copies, 2 media, 1 off-site." },
  { icon: Cloud, pt: "Site quente / frio", en: "Hot / cold site", descPt: "Réplica ativa ou infraestrutura em standby.", descEn: "Active replica or standby infrastructure." },
  { icon: Recycle, pt: "Failover regional", en: "Regional failover", descPt: "Distribuição multi-região com rotas DNS automáticas.", descEn: "Multi-region distribution with automatic DNS." },
  { icon: ShieldAlert, pt: "Imutabilidade", en: "Immutability", descPt: "Backups WORM resistentes a ransomware.", descEn: "WORM backups resistant to ransomware." },
];

export default function DrpCenterPage() {
  const { t, lang } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="GRC Center" />
      <PageHeader toolKey="drp"
        eyebrow="GRC · Business Continuity"
        title={t("DRP · Disaster Recovery Plan", "DRP · Disaster Recovery Plan")}
        description={t(
          "Plano técnico para restaurar TI após desastre — RTO/RPO, estratégias e fases conceptuais.",
          "Technical plan to restore IT after a disaster — RTO/RPO, strategies and conceptual phases.",
        )}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STRATEGIES.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.en} className="rounded-lg border border-border/60 bg-card/40 p-4">
              <Icon className="h-5 w-5 text-violet-400 mb-2" />
              <div className="text-sm font-semibold">{lang === "pt" ? s.pt : s.en}</div>
              <p className="text-xs text-muted-foreground mt-1">{lang === "pt" ? s.descPt : s.descEn}</p>
            </div>
          );
        })}
      </div>
      <Panel title={t("Fases do DRP", "DRP phases")} className="mt-4">
        <ol className="space-y-3">
          {PHASES.map((p, i) => (
            <li key={p.en} className="flex gap-3">
              <div className="h-7 w-7 shrink-0 rounded-full bg-violet-500/15 text-violet-300 flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <div>
                <div className="text-sm font-semibold">{lang === "pt" ? p.pt : p.en}</div>
                <p className="text-xs text-muted-foreground">{lang === "pt" ? p.descPt : p.descEn}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel title={t("Métricas-chave", "Key metrics")} className="mt-4">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">RTO</div>
            <div className="text-lg font-semibold">{t("Recovery Time Objective", "Recovery Time Objective")}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {t("Tempo máximo aceitável até o serviço voltar a operar.", "Maximum acceptable time until the service is operational again.")}
            </p>
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">RPO</div>
            <div className="text-lg font-semibold">{t("Recovery Point Objective", "Recovery Point Objective")}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {t("Quantidade máxima de dados que pode ser perdida (medida no tempo).", "Maximum amount of data that may be lost (measured in time).")}
            </p>
          </div>
        </div>
      </Panel>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
