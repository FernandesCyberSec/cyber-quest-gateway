import { useState } from "react";
import { Field, NumInput, ResultBox, fmt } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";
import { parseNum, pct, patchStatus } from "./slaMath";

export function PatchSlaCalculator() {
  const { t } = useLang();
  const [crit, setCrit] = useState("42");
  const [critOk, setCritOk] = useState("38");
  const [high, setHigh] = useState("96");
  const [highOk, setHighOk] = useState("80");

  let error: string | null = null;
  let cP = 0, hP = 0, status: ReturnType<typeof patchStatus> = "POOR";
  try {
    cP = pct(parseNum(critOk), parseNum(crit));
    hP = pct(parseNum(highOk), parseNum(high));
    status = patchStatus(cP, hP);
  } catch (e) {
    error = (e as Error).message;
  }
  const cls = status === "GOOD" ? "text-emerald-400" : status === "WARN" ? "text-amber-400" : "text-red-400";

  return (
    <div className="grid gap-3 md:grid-cols-4">
      <Field label={t("Críticos (total)", "Critical (total)")}><NumInput min={0} value={crit} onChange={(e) => setCrit(e.target.value)} /></Field>
      <Field label={t("Críticos no SLA (≤7d)", "Critical within SLA (≤7d)")}><NumInput min={0} value={critOk} onChange={(e) => setCritOk(e.target.value)} /></Field>
      <Field label={t("Altos (total)", "High (total)")}><NumInput min={0} value={high} onChange={(e) => setHigh(e.target.value)} /></Field>
      <Field label={t("Altos no SLA (≤30d)", "High within SLA (≤30d)")}><NumInput min={0} value={highOk} onChange={(e) => setHighOk(e.target.value)} /></Field>
      <div className="md:col-span-4">
        <ResultBox>
          {error ? (
            <span className="text-red-400">⚠ {error}</span>
          ) : (
            <>
              {t("Críticos", "Critical")}: <b>{fmt(cP, 1)}%</b> · {t("Altos", "High")}: <b>{fmt(hP, 1)}%</b> · <b className={cls}>{status}</b>
              <div className="text-xs text-muted-foreground mt-1">{t("Alvo ≥95%. ENISA Patch Mgmt · CIS Control 7 · CISA BOD 22-01.", "Target ≥95%. ENISA Patch Mgmt · CIS Control 7 · CISA BOD 22-01.")}</div>
            </>
          )}
        </ResultBox>
      </div>
    </div>
  );
}
