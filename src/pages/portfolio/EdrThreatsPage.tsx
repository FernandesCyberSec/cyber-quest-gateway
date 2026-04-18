import { ShieldAlert, Crosshair, Bug } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { useLang } from "@/contexts/LanguageContext";

const TECHNIQUES = [
  { id: "T1059.001", pt: "PowerShell ofuscado / encoded", en: "Obfuscated / encoded PowerShell", surface: "Endpoint" },
  { id: "T1003.001", pt: "Dump de memória LSASS", en: "LSASS memory dump", surface: "Endpoint" },
  { id: "T1071.001", pt: "C2 sobre HTTPS / beaconing", en: "C2 over HTTPS / beaconing", surface: "Network" },
  { id: "T1486",     pt: "Encriptação de ficheiros (ransomware)", en: "File encryption (ransomware)", surface: "Endpoint" },
  { id: "T1078",     pt: "Contas válidas — viagem impossível", en: "Valid accounts — impossible travel", surface: "Identity" },
  { id: "T1190",     pt: "Exploração de aplicação pública", en: "Exploit public-facing app", surface: "Network" },
];

export default function EdrThreatsPage() {
  const { lang, t } = useLang();
  return (
    <PortfolioShell>
      <PageHeader toolKey="edr-threats"
        eyebrow="EDR / XDR"
        title={t("Deteção de Ameaças", "Threat Detection")}
        description={t(
          "Cobertura de técnicas MITRE ATT&CK por superfície de ataque, com exemplos de regras de deteção.",
          "MITRE ATT&CK technique coverage by attack surface, with sample detection rules.",
        )}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={t("Cobertura ATT&CK", "ATT&CK Coverage")} icon={<Crosshair className="h-4 w-4" />}>
          <ul className="space-y-2">
            {TECHNIQUES.map(tk => (
              <li key={tk.id} className="flex items-center gap-3 rounded-lg border border-border/50 bg-card/30 p-3">
                <span className="font-mono text-[11px] text-accent w-20 shrink-0">{tk.id}</span>
                <span className="flex-1 text-sm text-foreground">{lang === "pt" ? tk.pt : tk.en}</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border/60 rounded px-1.5 py-0.5">
                  {tk.surface}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={t("Regras de Deteção (exemplos)", "Detection Rules (samples)")} icon={<Bug className="h-4 w-4" />} accent="accent">
          <div className="space-y-3">
            <Snippet
              title="Sigma — Encoded PowerShell"
              code={`title: Encoded PowerShell Payload
logsource:
  product: windows
  service: powershell
detection:
  selection:
    EventID: 4104
    ScriptBlockText|contains:
      - '-EncodedCommand'
      - 'FromBase64String'
  condition: selection
level: high`}
            />
            <Snippet
              title="KQL — LSASS access (Defender for Endpoint)"
              code={`DeviceProcessEvents
| where FileName in~ ("rundll32.exe","procdump.exe")
| where ProcessCommandLine has_any ("lsass","comsvcs.dll MiniDump")
| project Timestamp, DeviceName, AccountName, ProcessCommandLine`}
            />
            <Snippet
              title="Suricata — Beacon HTTPS"
              code={`alert tls $HOME_NET any -> $EXTERNAL_NET any (
  msg:"Possible C2 beacon - low jitter";
  flow:established,to_server;
  threshold: type both, track by_src, count 30, seconds 600;
  classtype:trojan-activity; sid:9000001; rev:1;)`}
            />
          </div>
        </Panel>

        <Panel title={t("Severidade — últimos 30 dias", "Severity — last 30 days")} icon={<ShieldAlert className="h-4 w-4" />} className="lg:col-span-2">
          <Sparkline />
        </Panel>
      </div>
    </PortfolioShell>
  );
}

function Snippet({ title, code }: { title: string; code: string }) {
  return (
    <figure className="rounded-lg border border-border/60 bg-background/60 overflow-hidden">
      <figcaption className="px-3 py-1.5 border-b border-border/50 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>{title}</span>
        <span className="text-primary">●</span>
      </figcaption>
      <pre className="p-3 text-[12px] leading-relaxed font-mono text-foreground/90 overflow-x-auto"><code>{code}</code></pre>
    </figure>
  );
}

function Sparkline() {
  const data = [12, 18, 9, 24, 30, 22, 41, 35, 28, 33, 47, 38, 52, 44, 60, 55, 49, 67, 58, 71, 63, 80, 72, 66, 84, 77, 91, 86, 78, 95];
  const max = Math.max(...data);
  return (
    <svg viewBox={`0 0 ${data.length * 12} 80`} className="w-full h-24" role="img" aria-label="severity trend">
      {data.map((v, i) => {
        const h = (v / max) * 70;
        const isPeak = v === max;
        return (
          <rect
            key={i}
            x={i * 12 + 1}
            y={78 - h}
            width="9"
            height={h}
            rx="1.5"
            className={isPeak ? "fill-destructive" : v > max * 0.6 ? "fill-warning" : "fill-primary/70"}
          />
        );
      })}
    </svg>
  );
}
