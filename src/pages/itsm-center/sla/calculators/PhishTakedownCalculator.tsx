import { useState } from "react";
import { Field, NumInput, ResultBox, fmt } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";
import { parseNum, pct, phishStatus } from "./slaMath";

export function PhishTakedownCalculator() {
  const { t } = useLang();
  const [reported, setReported] = useState("18");
  const [taken, setTaken] = useState("14");
  const [avgH, setAvgH] = useState("9");

  let error: string | null = null;
  let ratio = 0;
  let status: ReturnType<typeof phishStatus> = "POOR";
  const a = parseNum(avgH);
  try {
    ratio = pct(parseNum(taken), parseNum(reported));
    status = phishStatus(a);
  } catch (e) {
    error = (e as Error).message;
  }
  const cls = status === "GOOD" ? "text-emerald-400" : status === "WARN" ? "text-amber-400" : "text-red-400";

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("URLs reportados", "URLs reported")}><NumInput min={0} value={reported} onChange={(e) => setReported(e.target.value)} /></Field>
      <Field label={t("URLs derrubados", "URLs taken down")}><NumInput min={0} value={taken} onChange={(e) => setTaken(e.target.value)} /></Field>
      <Field label={t("Tempo médio takedown (h)", "Avg takedown time (h)")}><NumInput min={0} step="0.1" value={avgH} onChange={(e) => setAvgH(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {error ? (
            <span className="text-red-400">⚠ {error}</span>
          ) : (
            <>
              {t("Taxa de takedown", "Takedown rate")}: <b>{fmt(ratio, 1)}%</b> · {t("Tempo médio", "Avg")}: <b>{fmt(a, 1)} h</b> · <b className={cls}>{status}</b>
              <div className="text-xs text-muted-foreground mt-1">{t("Alvo: ≥90% e ≤4h. Usa CERT.PT, APWG, Google Safe Browsing.", "Target: ≥90% and ≤4h. Use CERT.PT, APWG, Google Safe Browsing.")}</div>
            </>
          )}
        </ResultBox>
      </div>
    </div>
  );
}
