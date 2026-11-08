import { SuricataShell, SuricataPageHeader } from "./SuricataLayout";
import { DASHBOARDS, ALERT_FLOW } from "./data/suricataLab";
import { useLang } from "@/contexts/LanguageContext";

export default function SuricataDashboardsPage() {
  const { t, pick } = useLang();
  return (
    <SuricataShell>
      <SuricataPageHeader
        kicker="Suricata · Observabilidade"
        titlePt="Dashboards & Fluxo de Alertas"
        titleEn="Dashboards & Alert Flow"
        descPt="Que vistas nativas do Kibana Security existem, o que ler em cada uma, e o caminho completo de um evento — da recolha no Suricata Agent até ao alerta, ações de resposta e triagem pelo analista."
        descEn="Which native Kibana Security views exist, what to read in each, and the full path of an event — from Suricata Agent collection to the alert, response actions and analyst triage."
      />

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Vistas e dashboards nativos", "Native views and dashboards")}</h2>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {DASHBOARDS.map((d) => (
          <article key={d.name} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <h3 className="text-sm font-semibold text-orange-300">{d.name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{pick(d.pt, d.en)}</p>
            <div className="mt-3 rounded-md border border-orange-500/20 bg-orange-500/5 px-3 py-2 text-[12px] text-foreground/85">
              <span className="font-mono uppercase tracking-wider text-[10px] text-orange-400 mr-1.5">{t("Como interpretar", "How to read it")}</span>
              {pick(d.readPt, d.readEn)}
            </div>
          </article>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Fluxo de um alerta, ponta a ponta", "End-to-end alert flow")}</h2>
      <ol className="relative space-y-3 border-l border-orange-500/30 pl-5">
        {ALERT_FLOW.map((s) => (
          <li key={s.step} className="rounded-lg border border-border/60 bg-card/40 p-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-orange-400">{s.step}</div>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{pick(s.pt, s.en)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Regra prática de triagem: em Security → Alerts agrupa por kibana.alert.rule.name e host.name. Um pico num único host é normalmente ruído de configuração; o mesmo padrão em vários hosts é campanha real. Confirma sempre em Discover se a fonte de dados não parou.",
          "Triage rule of thumb: in Security → Alerts group by kibana.alert.rule.name and host.name. A spike on a single host is usually configuration noise; the same pattern across hosts is a real campaign. Always confirm in Discover that the data source has not stopped.",
        )}
      </div>
    </SuricataShell>
  );
}
