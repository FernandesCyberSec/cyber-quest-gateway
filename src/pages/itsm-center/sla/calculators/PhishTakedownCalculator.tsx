import { useState } from "react";
import { Field, NumInput, ResultBox, num, fmt } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";

export function PhishTakedownCalculator() {
  const { t } = useLang();
  const [reported, setReported] = useState("18");
  const [taken, setTaken] = useState("14");
  const [avgH, setAvgH] = useState("9");
  const r = num(reported, 0), tk = num(taken, 0), a = num(avgH, 0);
  const ratio = r ? (tk / r) * 100 : 0;
  const status = a <= 4 ? "GOOD" : a <= 12 ? "WARN" : "POOR";
  const cls = status === "GOOD" ? "text-emerald-400" : status === "WARN" ? "text-amber-400" : "text-red-400";
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Field label={t("URLs reportados", "URLs reported")}><NumInput value={reported} onChange={(e) => setReported(e.target.value)} /></Field>
      <Field label={t("URLs derrubados", "URLs taken down")}><NumInput value={taken} onChange={(e) => setTaken(e.target.value)} /></Field>
      <Field label={t("Tempo médio takedown (h)", "Avg takedown time (h)")}><NumInput value={avgH} onChange={(e) => setAvgH(e.target.value)} /></Field>
      <div className="md:col-span-3">
        <ResultBox>
          {t("Taxa de takedown", "Takedown rate")}: <b>{fmt(ratio, 1)}%</b> · {t("Tempo médio", "Avg")}: <b>{a} h</b> · <b className={cls}>{status}</b>
          <div className="text-xs text-muted-foreground mt-1">{t("Alvo: ≥90% e ≤4h. Usa CERT.PT, APWG, Google Safe Browsing.", "Target: ≥90% and ≤4h. Use CERT.PT, APWG, Google Safe Browsing.")}</div>
        </ResultBox>
      </div>
    </div>
  );
}
