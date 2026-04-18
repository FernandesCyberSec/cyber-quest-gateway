import { ShieldAlert, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const TACTICS = [
  { id: "TA0001", name: "Initial Access",   techniques: 9,  observed: 3 },
  { id: "TA0002", name: "Execution",        techniques: 14, observed: 5 },
  { id: "TA0003", name: "Persistence",      techniques: 19, observed: 4 },
  { id: "TA0004", name: "Privilege Escalation", techniques: 13, observed: 2 },
  { id: "TA0005", name: "Defense Evasion",  techniques: 42, observed: 6 },
  { id: "TA0006", name: "Credential Access",techniques: 17, observed: 3 },
  { id: "TA0007", name: "Discovery",        techniques: 31, observed: 4 },
  { id: "TA0008", name: "Lateral Movement", techniques: 9,  observed: 2 },
  { id: "TA0010", name: "Exfiltration",     techniques: 9,  observed: 1 },
  { id: "TA0011", name: "Command & Control",techniques: 16, observed: 4 },
];

const TECHNIQUES = [
  { id: "T1566", name: "Phishing",                   tactic: "Initial Access",  level: "crit", desc: "Spear-phishing attachment" },
  { id: "T1190", name: "Exploit Public-Facing App",  tactic: "Initial Access",  level: "crit", desc: "Outdated CMS plugin" },
  { id: "T1078", name: "Valid Accounts",             tactic: "Initial Access",  level: "warn", desc: "Reused leaked credentials" },
  { id: "T1059", name: "Command & Scripting Int.",   tactic: "Execution",       level: "warn", desc: "PowerShell base64 payload" },
  { id: "T1053", name: "Scheduled Task/Job",         tactic: "Persistence",     level: "warn", desc: "Daily Cron persistence" },
  { id: "T1071", name: "Application Layer Protocol", tactic: "C2",              level: "crit", desc: "HTTPS C2 to known malicious domain" },
  { id: "T1486", name: "Data Encrypted for Impact",  tactic: "Impact",          level: "crit", desc: "Ransomware deployment" },
];

export default function MitreAttackPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="mitre-attack"
      eyebrow="OSINT · TI"
      title={t("MITRE ATT&CK", "MITRE ATT&CK")}
      description={t(
        "Mapeamento de TTPs observadas contra a matriz MITRE ATT&CK Enterprise v15. Permite priorizar deteção e resposta com base em comportamento adversário real.",
        "Mapping of observed TTPs against the MITRE ATT&CK Enterprise v15 matrix. Helps prioritize detection and response based on real adversary behavior.",
      )}
    >
      <Panel title={t("Cobertura por tática", "Tactic coverage")} subtitle={`${TACTICS.length}`} icon={<ShieldAlert className="h-4 w-4" />}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {TACTICS.map((t2) => {
            const pct = Math.round((t2.observed / t2.techniques) * 100);
            return (
              <div key={t2.id} className="rounded-md border border-border/50 bg-secondary/20 px-3 py-2">
                <div className="text-[10px] font-mono text-muted-foreground">{t2.id}</div>
                <div className="text-xs font-medium text-foreground/90">{t2.name}</div>
                <div className="mt-1 flex items-center justify-between text-[11px]">
                  <span className="tabular-nums text-muted-foreground">{t2.observed}/{t2.techniques}</span>
                  <span className="tabular-nums text-amber-300">{pct}%</span>
                </div>
                <div className="mt-1 h-1 rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-amber-400/60" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel title={t("Técnicas observadas", "Observed techniques")} subtitle={`${TECHNIQUES.length}`}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("mitre-techniques.csv", TECHNIQUES)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">ID</th><th className="py-2 pr-3">Technique</th><th className="py-2 pr-3">Tactic</th><th className="py-2 pr-3">Severity</th><th className="py-2">Notes</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {TECHNIQUES.map((tk) => (
                <tr key={tk.id} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{tk.id}</td>
                  <td className="py-1.5 pr-3">{tk.name}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{tk.tactic}</td>
                  <td className="py-1.5 pr-3"><Pill text={tk.level === "crit" ? t("crítico", "critical") : t("alto", "high")} level={tk.level} /></td>
                  <td className="py-1.5 text-muted-foreground text-[11px]">{tk.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="https://attack.mitre.org/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[11px] text-primary underline underline-offset-2 hover:text-primary/80">
          attack.mitre.org →
        </a>
      </Panel>
    </OsintSubPage>
  );
}
