import { useState } from "react";
import { Field, NumInput, ResultBox } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";
import { cvssTier, parseNum } from "./slaMath";

export function VulnSlaCalculator() {
  const { t } = useLang();
  const [score, setScore] = useState("8.2");
  const [kev, setKev] = useState(false);
  const s = parseNum(score);
  let result: { lbl: string; days: number; cls: string } | null = null;
  let error: string | null = null;
  try {
    const tier = cvssTier(s, { kev });
    const cls =
      tier.severity === "Critical" ? "text-red-400"
      : tier.severity === "High" ? "text-amber-400"
      : tier.severity === "Medium" ? "text-yellow-400"
      : "text-emerald-400";
    result = { lbl: tier.severity, days: tier.days, cls };
  } catch (e) {
    error = (e as Error).message;
  }

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("CVSS v3.1 base", "CVSS v3.1 base")}>
        <NumInput value={score} step="0.1" min={0} max={10} onChange={(e) => setScore(e.target.value)} />
      </Field>
      <Field label={t("CISA KEV (Known Exploited)", "CISA KEV (Known Exploited)")}>
        <label className="inline-flex items-center gap-2 h-9 text-sm">
          <input
            type="checkbox"
            checked={kev}
            onChange={(e) => setKev(e.target.checked)}
            className="h-4 w-4 accent-cyan-500"
          />
          <span className="text-muted-foreground">{t("Aplicar BOD 22-01 (≤14d)", "Apply BOD 22-01 (≤14d)")}</span>
        </label>
      </Field>
      <div className="md:col-span-3">
        {error ? (
          <ResultBox>
            <span className="text-red-400">⚠ {error}</span>
          </ResultBox>
        ) : result ? (
          <ResultBox>
            {t("Severidade", "Severity")}: <b className={result.cls}>{result.lbl}</b> · SLA {t("máximo", "max")}: <b>{result.days} {t("dias", "days")}</b>
            {kev && (result.lbl === "Critical" || result.lbl === "High") && (
              <span className="ml-2 text-[11px] text-amber-400">· KEV override</span>
            )}
            <div className="text-xs text-muted-foreground mt-1">
              {t("Alinhado com CISA BOD 22-01 (KEV ≤14 dias) e ENISA Vuln Disclosure.", "Aligned with CISA BOD 22-01 (KEV ≤14 days) and ENISA Vuln Disclosure.")}
            </div>
          </ResultBox>
        ) : null}
      </div>
    </div>
  );
}
