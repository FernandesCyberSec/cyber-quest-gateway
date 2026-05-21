import { useState } from "react";
import { Field, NumInput, ResultBox, num } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";

export function VulnSlaCalculator() {
  const { t } = useLang();
  const [score, setScore] = useState("8.2");
  const s = Math.min(10, Math.max(0, num(score, 0)));
  const tier =
    s >= 9 ? { lbl: "Critical", days: 7, cls: "text-red-400" }
    : s >= 7 ? { lbl: "High", days: 30, cls: "text-amber-400" }
    : s >= 4 ? { lbl: "Medium", days: 90, cls: "text-yellow-400" }
    : { lbl: "Low", days: 180, cls: "text-emerald-400" };
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("CVSS v3.1 base", "CVSS v3.1 base")}>
        <NumInput value={score} step="0.1" min={0} max={10} onChange={(e) => setScore(e.target.value)} />
      </Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Severidade", "Severity")}: <b className={tier.cls}>{tier.lbl}</b> · SLA {t("máximo", "max")}: <b>{tier.days} {t("dias", "days")}</b>
          <div className="text-xs text-muted-foreground mt-1">
            {t("Alinhado com CISA BOD 22-01 (KEV ≤14 dias) e ENISA Vuln Disclosure.", "Aligned with CISA BOD 22-01 (KEV ≤14 days) and ENISA Vuln Disclosure.")}
          </div>
        </ResultBox>
      </div>
    </div>
  );
}
