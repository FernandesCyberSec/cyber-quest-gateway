import { ZapShell, ZapPageHeader } from "./ZapLayout";
import { DASHBOARDS, ALERT_FLOW } from "./data/zapLab";
import { useLang } from "@/contexts/LanguageContext";

export default function ZapReportsPage() {
  const { t, pick } = useLang();
  return (
    <ZapShell>
      <ZapPageHeader
        kicker="ZAP · Relatórios"
        titlePt="Alertas, Relatórios & Fluxo do Scan"
        titleEn="Alerts, Reports & Scan Flow"
        descPt="As vistas principais do ZAP, o que ler em cada uma e o caminho completo de um teste — do contexto ao alerta validado, relatório, ticket com SLA e reteste."
        descEn="ZAP's main views, what to read in each, and the full path of a test — from context to validated alert, report, SLA ticket and retest."
      />

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Vistas e relatórios", "Views and reports")}</h2>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {DASHBOARDS.map((d) => (
          <article key={d.name} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <h3 className="text-sm font-semibold text-amber-300">{d.name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{pick(d.pt, d.en)}</p>
            <div className="mt-3 rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-[12px] text-foreground/85">
              <span className="font-mono uppercase tracking-wider text-[10px] text-amber-400 mr-1.5">{t("Como interpretar", "How to read it")}</span>
              {pick(d.readPt, d.readEn)}
            </div>
          </article>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Fluxo de um scan, ponta a ponta", "End-to-end scan flow")}</h2>
      <ol className="relative space-y-3 border-l border-amber-500/30 pl-5">
        {ALERT_FLOW.map((s) => (
          <li key={s.step} className="rounded-lg border border-border/60 bg-card/40 p-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-amber-400">{s.step}</div>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{pick(s.pt, s.en)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Regra prática: lê sempre risco e confiança em conjunto. Valida manualmente cada High antes de reportar e corre scans ativos apenas em ambientes com autorização escrita.",
          "Rule of thumb: always read risk and confidence together. Manually validate every High before reporting and run active scans only in environments with written authorisation.",
        )}
      </div>
    </ZapShell>
  );
}
