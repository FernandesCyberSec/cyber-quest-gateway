import { forwardRef } from "react";
import { AlertTriangle } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Variant = "secops" | "grc";

/** Reserved-height legal banner for SecOps/GRC dashboards. CLS-safe. */
export const LegalNotice = forwardRef<HTMLDivElement, { variant: Variant }>(function LegalNotice(
  { variant },
  ref,
) {
  const { t } = useLang();
  const isSec = variant === "secops";
  return (
    <div
      ref={ref}
      role="note"
      className="mt-8 rounded-md border border-warning/30 bg-warning/5 px-3 py-2.5 text-[11px] text-foreground/85"
      style={{ minHeight: 64 }}
    >
      <div className="flex items-start gap-2">
        <AlertTriangle className="h-4 w-4 text-warning mt-0.5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5">
          {isSec ? (
            <>
              <p className="font-semibold text-warning">
                {t("Ambiente de Laboratório — Uso Educativo", "Lab Environment — Educational Use")}
              </p>
              <p>
                {t(
                  "Todos os projetos foram executados em ambientes isolados com autorização explícita. Lei do Cibercrime (Lei 109/2009) e RGPD aplicáveis.",
                  "All projects were executed in isolated environments with explicit authorization. Cybercrime Law (109/2009) and GDPR apply.",
                )}
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-warning">
                {t("Ambiente Educativo — Dados Simulados", "Educational Environment — Simulated Data")}
              </p>
              <p>
                {t(
                  "Avaliações para fins de aprendizagem. Não representam avaliações reais de organizações.",
                  "Assessments for learning purposes only. Do not represent real organization evaluations.",
                )}
              </p>
              <p className="text-muted-foreground">RGPD (UE 2016/679) · cnpd.pt · iso.org · nist.gov · enisa.europa.eu</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
});
