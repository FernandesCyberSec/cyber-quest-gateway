import { ProjectDetail } from "../components/ProjectDetail";
import { useLang } from "@/contexts/LanguageContext";

export default function NistPage() {
  const { t } = useLang();
  return (
    <ProjectDetail
      eyebrow="GRC"
      title={t("NIST Cybersecurity Framework 2.0", "NIST Cybersecurity Framework 2.0")}
      description={t(
        "Auto-avaliação contra as 6 funções do NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover) com cálculo de tier de implementação.",
        "Self-assessment against the 6 NIST CSF 2.0 functions (Govern, Identify, Protect, Detect, Respond, Recover) with implementation tier calculation.",
      )}
      scope="Organization"
      tools={[
        { name: "NIST CSF 2.0", url: "https://www.nist.gov/cyberframework" },
        { name: "NIST 800-53", url: "https://csrc.nist.gov/projects/risk-management/sp800-53-controls" },
        { name: "OSCAL", url: "https://pages.nist.gov/OSCAL/" },
      ]}
      methodology={[
        t("Mapeamento das categorias e subcategorias do CSF 2.0.", "Mapping of CSF 2.0 categories and subcategories."),
        t("Avaliação por subcategoria (Partial → Adaptive — Tiers 1 a 4).", "Per-subcategory assessment (Partial → Adaptive — Tiers 1 to 4)."),
        t("Cross-mapping com ISO 27001:2022 e CIS Controls v8.", "Cross-mapping with ISO 27001:2022 and CIS Controls v8."),
        t("Definição do perfil-alvo e gap analysis face ao perfil atual.", "Target profile definition and gap analysis against current profile."),
        t("Roadmap de 12 meses por função, com KPIs de evolução.", "12-month roadmap per function, with progression KPIs."),
      ]}
      metrics={[
        { label: t("Funções Avaliadas", "Functions Assessed"), value: "6 / 6" },
        { label: t("Tier Atual", "Current Tier"), value: "2 — Risk Informed" },
        { label: t("Tier Alvo (12m)", "Target Tier (12m)"), value: "3 — Repeatable" },
        { label: t("Gaps", "Gaps"), value: "11" },
      ]}
      lessons={[
        t("A função 'Govern' (nova no CSF 2.0) é frequentemente o gap mais negligenciado.", "The 'Govern' function (new in CSF 2.0) is often the most neglected gap."),
        t("Subir um Tier requer evidência sustentada, não apenas política escrita.", "Moving up a Tier requires sustained evidence, not just written policy."),
        t("O cross-mapping com ISO 27001 evita duplicar trabalho de auditoria.", "Cross-mapping with ISO 27001 avoids duplicating audit work."),
      ]}
    />
  );
}
