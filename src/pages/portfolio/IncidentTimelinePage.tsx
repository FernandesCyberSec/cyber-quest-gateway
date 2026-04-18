import { Clock, ShieldAlert, CheckCircle2 } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

type Step = { time: string; tool: string; pt: string; en: string; severity: "info" | "warn" | "ok" };
const TIMELINE: Step[] = [
  { time: "09:15", tool: "Suricata",    pt: "Alerta detetado: ET TROJAN beacon C2",         en: "Alert detected: ET TROJAN C2 beacon",          severity: "warn" },
  { time: "09:17", tool: "SOC L1",      pt: "Triagem iniciada — IoC validado em VirusTotal", en: "Triage started — IoC validated on VirusTotal", severity: "info" },
  { time: "09:22", tool: "CrowdStrike", pt: "Host WIN-FIN-07 isolado da rede",                en: "Host WIN-FIN-07 isolated from network",        severity: "warn" },
  { time: "09:45", tool: "Velociraptor",pt: "Análise forense iniciada (memory + disk)",       en: "Forensic analysis started (memory + disk)",    severity: "info" },
  { time: "10:30", tool: "Sysadmin",    pt: "Remediação aplicada — patch + reset de credenciais", en: "Remediation applied — patch + credential reset", severity: "info" },
  { time: "10:45", tool: "SOC L2",      pt: "Encerrado | MTTD: 2 min | MTTR: 90 min",         en: "Closed | MTTD: 2 min | MTTR: 90 min",          severity: "ok" },
];

const sevDot: Record<Step["severity"], string> = {
  info: "bg-primary",
  warn: "bg-warning",
  ok: "bg-accent",
};

export default function IncidentTimelinePage() {
  const { t, lang } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="Incident Response Timeline" />
      <PageHeader toolKey="ir-timeline"
        eyebrow="IR"
        title={t("Cronologia de Resposta a Incidente", "Incident Response Timeline")}
        description={t(
          "Reconstituição minuto-a-minuto de um incidente em laboratório isolado — Detect → Contain → Eradicate → Recover.",
          "Minute-by-minute reconstruction of a lab incident — Detect → Contain → Eradicate → Recover.",
        )}
      />

      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 88 }}>
        <KPI labelPt="MTTD" labelEn="MTTD" value="2 min" color="text-primary" />
        <KPI labelPt="MTTR" labelEn="MTTR" value="90 min" color="text-warning" />
        <KPI labelPt="Hosts isolados" labelEn="Hosts isolated" value="1" color="text-accent" />
        <KPI labelPt="Severidade" labelEn="Severity" value="High" color="text-warning" />
      </div>

      <div className="inline-flex items-center gap-2 mb-3 text-[11px] font-mono rounded border border-warning/30 bg-warning/5 text-warning px-2 py-1" style={{ minHeight: 24 }}>
        <ShieldAlert className="h-3 w-3" />
        {t("Simulação de Laboratório", "Lab Simulation")}
      </div>

      <Panel title={t("Cronologia", "Timeline")} icon={<Clock className="h-4 w-4" />}>
        <ol className="relative ml-3 border-l border-border/50 space-y-4" style={{ minHeight: 320 }}>
          {TIMELINE.map((s, i) => (
            <li key={i} className="pl-5 relative">
              <span className={`absolute -left-[5px] top-1.5 inline-block h-2.5 w-2.5 rounded-full ${sevDot[s.severity]}`} aria-hidden="true" />
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-primary tabular-nums text-sm">{s.time}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{s.tool}</span>
                {i === TIMELINE.length - 1 && <CheckCircle2 className="h-3.5 w-3.5 text-accent" />}
              </div>
              <p className="mt-0.5 text-sm text-foreground/85">{lang === "pt" ? s.pt : s.en}</p>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-wrap gap-2">
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">CrowdStrike → {t("Isolar host", "Isolate host")}</Button>}
            toolName="CrowdStrike Falcon"
            actionPt="Isolar host automaticamente da rede"
            actionEn="Automatically isolate host from network"
            command="crowdstrike-cli isolate --host WIN-FIN-07 --reason 'C2 beacon detected'"
            simulatedOutput={[
              '{ "device_id": "abc...07", "status": "containment_pending" }',
              '{ "device_id": "abc...07", "status": "contained" }',
              "[ok] host isolated — only console + Falcon comms allowed",
            ]}
            references={["Falcon Real Time Response"]}
          />
          <RemediationDialog
            trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">Suricata → {t("Bloquear IP", "Block IP")}</Button>}
            toolName="Suricata"
            actionPt="Adicionar regra para bloquear IP malicioso"
            actionEn="Add rule to block malicious IP"
            command='echo "drop ip 185.220.101.45 any -> any any (msg:\\"Block C2\\"; sid:9000001;)" >> custom.rules && suricatasc -c reload-rules'
            simulatedOutput={[
              "[+] rule appended (sid:9000001)",
              '{"return": "OK", "message": "done"}',
              "[ok] 1 rule reloaded",
            ]}
            references={["Suricata 7.x"]}
          />
        </div>
      </Panel>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}

function KPI({ labelPt, labelEn, value, color }: { labelPt: string; labelEn: string; value: string; color: string }) {
  const { lang } = useLang();
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 px-4 py-3 flex flex-col justify-center" style={{ minHeight: 84 }}>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
        {lang === "pt" ? labelPt : labelEn}
      </div>
      <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${color}`}>{value}</div>
    </div>
  );
}
