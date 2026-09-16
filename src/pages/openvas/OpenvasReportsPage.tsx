import { OpenvasShell, OpenvasPageHeader } from "./OpenvasLayout";
import { DASHBOARDS, ALERT_FLOW } from "./data/openvasLab";
import { useLang } from "@/contexts/LanguageContext";

export default function OpenvasReportsPage() {
  const { t, pick } = useLang();
  return (
    <OpenvasShell>
      <OpenvasPageHeader
        kicker="OpenVAS · Relatórios"
        titlePt="Relatórios, Severidade & Fluxo do Scan"
        titleEn="Reports, Severity & Scan Flow"
        descPt="Que vistas nativas do GSA existem, o que ler em cada uma, e o caminho completo de um scan — da definição do alvo ao achado com CVSS e QoD, relatório, overrides e remediação validada por Delta report."
        descEn="Which native GSA views exist, what to read in each, and the full path of a scan — from target definition to a finding with CVSS and QoD, report, overrides and remediation validated by a Delta report."
      />

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Vistas e relatórios nativos", "Native views and reports")}</h2>
      <div className="mb-8 grid gap-3 md:grid-cols-2">
        {DASHBOARDS.map((d) => (
          <article key={d.name} className="rounded-xl border border-border/60 bg-card/50 p-4">
            <h3 className="text-sm font-semibold text-emerald-300">{d.name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{pick(d.pt, d.en)}</p>
            <div className="mt-3 rounded-md border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-[12px] text-foreground/85">
              <span className="font-mono uppercase tracking-wider text-[10px] text-emerald-400 mr-1.5">{t("Como interpretar", "How to read it")}</span>
              {pick(d.readPt, d.readEn)}
            </div>
          </article>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-3">{t("Fluxo de um scan, ponta a ponta", "End-to-end scan flow")}</h2>
      <ol className="relative space-y-3 border-l border-emerald-500/30 pl-5">
        {ALERT_FLOW.map((s) => (
          <li key={s.step} className="rounded-lg border border-border/60 bg-card/40 p-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-emerald-400">{s.step}</div>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{pick(s.pt, s.en)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground leading-relaxed">
        {t(
          "Regra prática: lê sempre severidade e QoD em conjunto. Filtra por qod>=70 antes de reportar, prioriza Critical/High com QoD ≥ 97% e verifica a data do feed — um relatório com feed antigo não serve como evidência de auditoria.",
          "Rule of thumb: always read severity and QoD together. Filter by qod>=70 before reporting, prioritise Critical/High with QoD ≥ 97% and check the feed date — a report built on a stale feed is not valid audit evidence.",
        )}
      </div>
    </OpenvasShell>
  );
}
