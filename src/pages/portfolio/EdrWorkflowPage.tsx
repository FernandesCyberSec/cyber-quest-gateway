import { useMemo, useState } from "react";
import { Activity, AlertTriangle, ShieldCheck, Workflow, ChevronRight } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { useLang } from "@/contexts/LanguageContext";
import { PortfolioShell } from "./PortfolioLayout";

type Stage = "detect" | "triage" | "respond";

type Incident = {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  host: string;
  technique: string;
  signal: number;
};

const INCIDENTS: Incident[] = [
  { id: "INC-2041", title: "Suspicious LSASS access", severity: "critical", host: "WIN-FIN-07", technique: "T1003.001", signal: 96 },
  { id: "INC-2042", title: "Encoded PowerShell payload", severity: "high", host: "WIN-DEV-12", technique: "T1059.001", signal: 81 },
  { id: "INC-2043", title: "Outbound C2 beacon", severity: "high", host: "LIN-WEB-03", technique: "T1071.001", signal: 74 },
  { id: "INC-2044", title: "Unusual scheduled task", severity: "medium", host: "WIN-HR-22", technique: "T1053.005", signal: 58 },
  { id: "INC-2045", title: "Login from impossible travel", severity: "medium", host: "MAC-CEO-01", technique: "T1078", signal: 45 },
  { id: "INC-2046", title: "USB mass-storage mount", severity: "low", host: "WIN-OPS-09", technique: "T1052.001", signal: 22 },
];

const sevColor: Record<Incident["severity"], string> = {
  critical: "text-destructive",
  high: "text-warning",
  medium: "text-accent",
  low: "text-muted-foreground",
};
const sevBar: Record<Incident["severity"], string> = {
  critical: "bg-destructive",
  high: "bg-warning",
  medium: "bg-accent",
  low: "bg-muted-foreground",
};

export default function EdrWorkflowPage() {
  const { lang, t } = useLang();
  const [stage, setStage] = useState<Stage>("detect");
  const [selected, setSelected] = useState(INCIDENTS[0].id);

  const stages: { id: Stage; pt: string; en: string; icon: typeof Activity }[] = [
    { id: "detect", pt: "Deteção", en: "Detection", icon: Activity },
    { id: "triage", pt: "Triagem", en: "Triage", icon: AlertTriangle },
    { id: "respond", pt: "Resposta", en: "Response", icon: ShieldCheck },
  ];

  const counts = useMemo(() => ({
    critical: INCIDENTS.filter(i => i.severity === "critical").length,
    high: INCIDENTS.filter(i => i.severity === "high").length,
    medium: INCIDENTS.filter(i => i.severity === "medium").length,
    low: INCIDENTS.filter(i => i.severity === "low").length,
  }), []);

  // Detect = all; Triage = signal>=50; Respond = high+critical
  const visibleIncidents = useMemo(() => {
    if (stage === "triage") return INCIDENTS.filter(i => i.signal >= 50);
    if (stage === "respond") return INCIDENTS.filter(i => i.severity === "high" || i.severity === "critical");
    return INCIDENTS;
  }, [stage]);

  const current = visibleIncidents.find(i => i.id === selected) ?? visibleIncidents[0] ?? INCIDENTS[0];

  const stageActions: Record<Stage, string[]> = {
    detect: [
      t("Validar sinal contra baseline (Sigma/Yara)", "Validate signal against baseline (Sigma/Yara)"),
      t("Enriquecer com Threat Intel (MISP, VirusTotal)", "Enrich with Threat Intel (MISP, VirusTotal)"),
      t("Correlacionar com eventos adjacentes no SIEM", "Correlate with adjacent events in SIEM"),
      t("Classificar fase MITRE ATT&CK e gravidade", "Classify MITRE ATT&CK phase and severity"),
    ],
    triage: [
      t("Confirmar true-positive vs false-positive", "Confirm true-positive vs false-positive"),
      t("Recolher triage package: memória, prefetch, eventos", "Collect triage package: memory, prefetch, events"),
      t("Avaliar impacto: utilizador, dados, lateralização", "Assess impact: user, data, lateral movement"),
      t("Atribuir severidade final e abrir ticket SOAR", "Assign final severity and open SOAR ticket"),
    ],
    respond: [
      t("Isolar host na rede (network containment)", "Isolate host (network containment)"),
      t("Bloquear hash/IOC no firewall e proxy", "Block hash/IOC at firewall and proxy"),
      t("Forçar reset de credenciais comprometidas", "Force reset of compromised credentials"),
      t("Eradicar artefatos e validar com re-scan", "Eradicate artifacts and validate with re-scan"),
      t("Documentar post-mortem e lessons learned", "Document post-mortem and lessons learned"),
    ],
  };

  return (
    <PortfolioShell>
      <PageHeader toolKey="edr-workflow"
        eyebrow="EDR / XDR"
        title={t("Workflow de Resposta a Incidentes", "Incident Response Workflow")}
        description={t(
          "Pipeline visual de Deteção → Triagem → Resposta com sinal de severidade por incidente, alinhado com NIST SP 800-61.",
          "Visual pipeline of Detect → Triage → Respond with per-incident severity signal, aligned with NIST SP 800-61.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Panel title={t("Pipeline de Resposta", "Response Pipeline")} icon={<Workflow className="h-4 w-4" />}>
          <ol className="grid grid-cols-3 gap-2 mb-5" aria-label={t("Fases", "Phases")}>
            {stages.map((s, idx) => {
              const SI = s.icon;
              const active = stage === s.id;
              const reached = stages.findIndex(x => x.id === stage) >= idx;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStage(s.id)}
                    className={`group w-full text-left rounded-lg border p-3 transition ${
                      active
                        ? "border-primary/60 bg-primary/10"
                        : reached
                          ? "border-border/70 bg-secondary/40"
                          : "border-border/40 bg-card/30 opacity-70 hover:opacity-100"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    <div className="flex items-center gap-2">
                      <SI className={`h-4 w-4 ${active ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">0{idx + 1}</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-foreground">
                      {lang === "pt" ? s.pt : s.en}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="grid grid-cols-4 gap-2 mb-5">
            {(["critical", "high", "medium", "low"] as const).map(sev => (
              <div key={sev} className="rounded-lg border border-border/50 bg-card/40 p-3">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{sev}</div>
                <div className={`text-2xl font-bold ${sevColor[sev]}`}>{counts[sev]}</div>
                <div className="mt-2 h-1 rounded bg-secondary overflow-hidden">
                  <div className={`h-full ${sevBar[sev]}`} style={{ width: `${(counts[sev] / 6) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center justify-between">
              <span>{t("Fila de Incidentes", "Incident Queue")}</span>
              <span className="font-mono text-[10px] text-primary normal-case tracking-normal">
                {visibleIncidents.length}/{INCIDENTS.length} {stage}
              </span>
            </h4>
            {visibleIncidents.length === 0 ? (
              <div className="rounded-lg border border-border/50 bg-card/30 p-6 text-center text-xs text-muted-foreground">
                {t("Sem incidentes nesta fase.", "No incidents in this stage.")}
              </div>
            ) : (
              <ul className="divide-y divide-border/40 rounded-lg border border-border/50 bg-card/30 overflow-hidden">
                {visibleIncidents.map(inc => {
                  const sel = inc.id === current.id;
                  return (
                    <li key={inc.id}>
                      <button
                        type="button"
                        onClick={() => setSelected(inc.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm transition ${
                          sel ? "bg-primary/10" : "hover:bg-secondary/40"
                        }`}
                        aria-pressed={sel}
                      >
                        <span className={`h-2 w-2 rounded-full ${sevBar[inc.severity]} shrink-0`} aria-hidden="true" />
                        <span className="font-mono text-[11px] text-muted-foreground w-20 shrink-0">{inc.id}</span>
                        <span className="flex-1 truncate text-foreground">{inc.title}</span>
                        <span className="hidden md:inline font-mono text-[11px] text-muted-foreground">{inc.host}</span>
                        <span className="hidden md:inline font-mono text-[11px] text-accent">{inc.technique}</span>
                        <div className="hidden sm:flex items-center gap-1.5 w-24">
                          <div className="flex-1 h-1 rounded bg-secondary overflow-hidden">
                            <div className={`h-full ${sevBar[inc.severity]}`} style={{ width: `${inc.signal}%` }} />
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground w-7 text-right">{inc.signal}</span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Panel>

        <Panel
          title={current.id}
          subtitle={current.title}
          icon={<ShieldCheck className="h-4 w-4" />}
          accent="accent"
        >
          <dl className="grid grid-cols-2 gap-3 text-xs mb-4">
            <div>
              <dt className="text-muted-foreground uppercase tracking-wider text-[10px]">Host</dt>
              <dd className="font-mono text-foreground">{current.host}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground uppercase tracking-wider text-[10px]">MITRE</dt>
              <dd className="font-mono text-accent">{current.technique}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground uppercase tracking-wider text-[10px]">Severity</dt>
              <dd className={`font-semibold ${sevColor[current.severity]}`}>{current.severity}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground uppercase tracking-wider text-[10px]">Signal</dt>
              <dd className="font-mono text-foreground">{current.signal}/100</dd>
            </div>
          </dl>

          <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
            {t("Ações Recomendadas", "Recommended Actions")} — <span className="text-primary normal-case">{stage}</span>
          </h4>
          <ul className="space-y-2 text-sm">
            {stageActions[stage].map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-foreground/90">
                <span className="mt-0.5 inline-flex items-center justify-center h-5 w-5 rounded bg-primary/15 text-primary text-[10px] font-bold">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </PortfolioShell>
  );
}
