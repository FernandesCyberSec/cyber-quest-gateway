import { ProjectDetail } from "../components/ProjectDetail";
import { useLang } from "@/contexts/LanguageContext";

export default function Iso27001Page() {
  const { t } = useLang();
  return (
    <ProjectDetail
      eyebrow="GRC"
      title={t("ISO 27001 — Avaliação de Maturidade", "ISO 27001 — Maturity Assessment")}
      description={t(
        "Gap analysis baseado no Anexo A da ISO/IEC 27001:2022, com classificação de maturidade (níveis 1-5) e plano de tratamento priorizado por risco.",
        "Gap analysis based on ISO/IEC 27001:2022 Annex A, with maturity scoring (levels 1-5) and risk-prioritized treatment plan.",
      )}
      scope="Organization"
      tools={[
        { name: "ISO 27001:2022", url: "https://www.iso.org/standard/27001" },
        { name: "Eramba (GRC)", url: "https://www.eramba.org/" },
        { name: "OpenRMF", url: "https://www.openrmf.io/" },
      ]}
      methodology={[
        t("Inventário de ativos e definição do escopo do SGSI.", "Asset inventory and ISMS scope definition."),
        t("Mapeamento dos 93 controlos do Anexo A face à realidade atual.", "Mapping of the 93 Annex A controls against current state."),
        t("Atribuição de nível de maturidade (1-5) por controlo.", "Maturity level (1-5) assigned per control."),
        t("Identificação de gaps críticos (maturidade < 3 em controlos obrigatórios).", "Identification of critical gaps (maturity < 3 in mandatory controls)."),
        t("Plano de tratamento com responsável, prazo e KPI por gap.", "Treatment plan with owner, deadline and KPI per gap."),
      ]}
      metrics={[
        { label: t("Controlos Avaliados", "Controls Assessed"), value: "23 / 93" },
        { label: t("Gaps Críticos", "Critical Gaps"), value: "4" },
        { label: t("Maturidade Média", "Avg Maturity"), value: "Level 3" },
        { label: t("Cobertura Anexo A", "Annex A Coverage"), value: "25%" },
      ]}
      lessons={[
        t("Sem ownership claro por controlo o plano de tratamento estagna.", "Without clear ownership per control, the treatment plan stalls."),
        t("Maturidade nível 3 (definido + documentado) é o mínimo para auditoria credível.", "Maturity level 3 (defined + documented) is the minimum for a credible audit."),
        t("RGPD partilha 60% dos controlos com a ISO 27001 — auditoria conjunta poupa esforço.", "GDPR shares 60% of controls with ISO 27001 — joint audit saves effort."),
      ]}
    />
  );
}
