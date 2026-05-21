import { useState } from "react";
import { Field, ResultBox } from "./_shared";
import { useLang } from "@/contexts/LanguageContext";

export function Nis2Calculator() {
  const { t } = useLang();
  const [detected, setDetected] = useState(() => new Date(Date.now() - 6 * 3600 * 1000).toISOString().slice(0, 16));
  const start = new Date(detected).getTime();
  const now = Date.now();
  const earlyDue = start + 24 * 3600 * 1000;
  const notifDue = start + 72 * 3600 * 1000;
  const reportDue = start + 30 * 24 * 3600 * 1000;
  const fmtDate = (ms: number) => new Date(ms).toLocaleString();
  const left = (ms: number) => {
    const d = ms - now;
    if (d <= 0) return "❌ EXPIRADO";
    const h = Math.floor(d / 3600000);
    const m = Math.floor((d % 3600000) / 60000);
    return `⏱ ${h}h ${m}m`;
  };
  return (
    <div className="space-y-3">
      <Field label={t("Detetado em (data/hora local)", "Detected at (local datetime)")}>
        <input
          type="datetime-local"
          value={detected}
          onChange={(e) => setDetected(e.target.value)}
          className="rounded-md border border-border/60 bg-background/80 px-2.5 py-1.5 text-sm font-mono"
        />
      </Field>
      <div className="grid gap-2 md:grid-cols-3">
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Aviso prévio (24h)", "Early warning (24h)")}</div>
          <div className="text-sm">{fmtDate(earlyDue)}</div>
          <div className="text-amber-400">{left(earlyDue)}</div>
        </ResultBox>
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Notificação (72h)", "Incident notification (72h)")}</div>
          <div className="text-sm">{fmtDate(notifDue)}</div>
          <div className="text-amber-400">{left(notifDue)}</div>
        </ResultBox>
        <ResultBox>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t("Relatório final (1 mês)", "Final report (1 month)")}</div>
          <div className="text-sm">{fmtDate(reportDue)}</div>
          <div className="text-amber-400">{left(reportDue)}</div>
        </ResultBox>
      </div>
      <p className="text-xs text-muted-foreground">
        {t("Diretiva (UE) 2022/2555 · Lei 49/2024 · CNCS / CSIRT.PT.", "Directive (EU) 2022/2555 · Law 49/2024 · CNCS / CSIRT.PT.")}
      </p>
    </div>
  );
}
