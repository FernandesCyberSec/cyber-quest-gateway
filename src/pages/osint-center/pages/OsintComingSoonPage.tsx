import { useLang } from "@/contexts/LanguageContext";
import { Construction } from "lucide-react";
import { OsintSubPage } from "../components/OsintSubPage";
import { Panel } from "@/pages/portfolio/components/Panel";

/**
 * Generic placeholder for OSINT sub-routes still under construction.
 * Keeps visual identity and avoids 404s while the rest of the modules ship.
 */
export default function OsintComingSoonPage({
  eyebrow = "OSINT",
  titlePt,
  titleEn,
}: { eyebrow?: string; titlePt: string; titleEn: string }) {
  const { t } = useLang();
  return (
    <OsintSubPage
      eyebrow={eyebrow}
      title={t(titlePt, titleEn)}
      description={t(
        "Módulo em construção — a chegar na próxima fase. Os dados serão totalmente simulados em ambiente de laboratório.",
        "Module under construction — shipping in the next phase. Data will be fully simulated in a lab environment.",
      )}
    >
      <Panel title={t("Em desenvolvimento", "Under development")} icon={<Construction className="h-4 w-4" />}>
        <p className="text-sm text-muted-foreground">
          {t(
            "Esta secção partilhará a mesma identidade visual e padrão dos restantes módulos OSINT.",
            "This section will share the same visual identity and pattern as the other OSINT modules.",
          )}
        </p>
      </Panel>
    </OsintSubPage>
  );
}
