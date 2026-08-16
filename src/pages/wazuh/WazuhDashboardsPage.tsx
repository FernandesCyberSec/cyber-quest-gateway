import { WazuhShell, WazuhPageHeader } from "./WazuhLayout";
import { DASHBOARDS, ALERT_FLOW } from "./data/wazuhLab";
import { useLang } from "@/contexts/LanguageContext";

export default function WazuhDashboardsPage() {
  const { t, pick } = useLang();
  return (
    <WazuhShell>
      <WazuhPageHeader
        kicker="Wazuh · Observabilidade"
        titlePt="Dashboards & Fluxo de Alertas"
        titleEn="Dashboards & Alert Flow"
        descPt="Que dashboards nativos existem, o que ler em cada um, e o caminho completo de um evento — da recolha no agente à indexação, Active Response e triagem pelo analista."
        descEn="Which native dashboards exist, what to read in each, and the full path of an event — from agent collection through indexing, Active Response and analyst triage."
      />

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Dashboards nativos", "Native dashboards")}</h2>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {DASHBOARDS.map((d) => (
          <article key={d.name} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <h3 className="text-sm font-semibold text-cyan-300">{d.name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{pick(d.pt, d.en)}</p>
            <div className="mt-3 rounded-md border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-[12px] text-foreground/85">
              <span className="font-mono uppercase tracking-wider text-[10px] text-cyan-400 mr-1.5">{t("Como interpretar", "How to read it")}</span>
              {pick(d.readPt, d.readEn)}
            </div>
          </article>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Fluxo de um alerta, ponta a ponta", "End-to-end alert flow")}</h2>
      <ol className="relative space-y-3 border-l border-cyan-500/30 pl-5">
        {ALERT_FLOW.map((s) => (
          <li key={s.step} className="rounded-lg border border-border/60 bg-card/40 p-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-cyan-400">{s.step}</div>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{pick(s.pt, s.en)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Regra prática de triagem: filtra rule.level >= 10, agrupa por rule.description e agent.name. Um pico num único agente é normalmente ruído de configuração; o mesmo padrão em vários agentes é campanha real.",
          "Triage rule of thumb: filter rule.level >= 10, group by rule.description and agent.name. A spike on a single agent is usually configuration noise; the same pattern across agents is a real campaign.",
        )}
      </div>
    </WazuhShell>
  );
}
