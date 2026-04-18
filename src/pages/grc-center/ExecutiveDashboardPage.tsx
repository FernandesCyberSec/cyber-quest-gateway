import { Activity, FileText } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

export default function ExecutiveDashboardPage() {
  const { t } = useLang();
  const score = 72;
  // Simple semicircular gauge using SVG (CLS-safe, no external lib)
  const r = 70;
  const c = Math.PI * r;
  const offset = c - (score / 100) * c;
  return (
    <GrcShell>
      <LiveHeader centerName="Executive Dashboard" />
      <PageHeader toolKey="executive-dashboard" eyebrow="Executive" title={t("Executive Dashboard", "Executive Dashboard")} description={t("Visão sumária para gestão: score, tendências e top riscos.", "Management summary view: score, trends and top risks.")} />
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Score geral", "Overall score")} icon={<Activity className="h-4 w-4" />} accent="accent">
          <div className="flex flex-col items-center" style={{ minHeight: 180 }}>
            <svg width="180" height="100" viewBox="0 0 180 100" aria-label={`Score ${score}/100`}>
              <path d="M 20 90 A 70 70 0 0 1 160 90" stroke="hsl(var(--border))" strokeWidth="14" fill="none" strokeLinecap="round" />
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                stroke="hsl(265 60% 58%)"
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="font-mono text-3xl font-bold text-violet-300 tabular-nums -mt-3">{score}</div>
            <div className="font-mono text-[11px] text-muted-foreground">/ 100</div>
          </div>
        </Panel>
        <Panel title={t("Resumo", "Summary")} className="md:col-span-2" accent="accent">
          <ul className="font-mono text-[12px] space-y-1.5" style={{ minHeight: 180 }}>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>ISO 27001</span><span className="text-violet-300">67%</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>NIST CSF 2.0</span><span className="text-violet-300">3.2 / 5</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>RGPD</span><span className="text-violet-300">78%</span></li>
            <li className="flex justify-between border-b border-border/30 pb-1"><span>{t("Risco residual", "Residual risk")}</span><span className="text-warning">Médio</span></li>
            <li className="flex justify-between"><span>{t("Próxima auditoria", "Next audit")}</span><span className="text-muted-foreground">2026-06-15</span></li>
          </ul>
        </Panel>
        <Panel title={t("Top 3 riscos críticos", "Top 3 critical risks")} className="md:col-span-2" accent="accent">
          <ol className="font-mono text-[12px] space-y-1" style={{ minHeight: 120 }}>
            <li><span className="text-violet-300">R01</span> · {t("Acesso não autorizado", "Unauthorized access")}</li>
            <li><span className="text-violet-300">R02</span> · {t("Ransomware", "Ransomware")}</li>
            <li><span className="text-violet-300">R04</span> · {t("Perda de dados", "Data loss")}</li>
          </ol>
        </Panel>
        <Panel title={t("Ações", "Actions")} icon={<FileText className="h-4 w-4" />} accent="accent">
          <div style={{ minHeight: 120 }} className="flex flex-col gap-2">
            <Button size="sm" variant="outline" className="font-mono text-[11px] justify-start" onClick={() => window.print()}>
              {t("Exportar relatório (PDF via impressão)", "Export report (PDF via print)")}
            </Button>
            <p className="text-[10px] text-muted-foreground font-mono">
              {t("Ctrl/Cmd+P → Guardar como PDF", "Ctrl/Cmd+P → Save as PDF")}
            </p>
          </div>
        </Panel>
      </div>
      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
