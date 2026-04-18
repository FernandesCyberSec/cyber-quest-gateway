import { Radar, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const IOCS = [
  { ind: "185.220.101.42",  type: "IP",   ctx: "Tor Exit",      verdict: "malicious" },
  { ind: "9f86d081884c7d65...", type: "Hash", ctx: "Trojan downloader", verdict: "malicious" },
  { ind: "evil.example.com",      type: "URL",  ctx: "C2 Server",      verdict: "blocked" },
  { ind: "phish.example.net",     type: "URL",  ctx: "Phishing",       verdict: "blocked" },
  { ind: "203.0.113.7",      type: "IP",   ctx: "Scanner",        verdict: "warn" },
  { ind: "documento.pdf.exe",     type: "File", ctx: "Suspicious dual ext", verdict: "warn" },
];

const MITRE = ["T1566 Phishing", "T1190 Exploit Public-Facing App", "T1078 Valid Accounts", "T1071 Application Layer Protocol", "T1059 Command and Scripting"];

export default function IocPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="ioc"
      eyebrow="OSINT · TI"
      title={t("Análise de IOC", "IOC Analysis")}
      description={t(
        "Indicators of Compromise validados em VirusTotal, AbuseIPDB e MISP. Mapeamento para MITRE ATT&CK techniques relevantes.",
        "Indicators of Compromise validated against VirusTotal, AbuseIPDB and MISP. Mapped to relevant MITRE ATT&CK techniques.",
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel title="IOCs" subtitle={`${IOCS.length}`} icon={<Radar className="h-4 w-4" />} className="lg:col-span-2">
          <div className="flex justify-end mb-2">
            <Button size="sm" variant="outline" onClick={() => downloadCsv("iocs.csv", IOCS)}>
              <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                <tr><th className="py-2 pr-3">Indicator</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">Context</th><th className="py-2">Verdict</th></tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {IOCS.map((io, i) => (
                  <tr key={i} className="hover:bg-secondary/30">
                    <td className="py-1.5 pr-3 font-mono text-foreground/90 break-all">{io.ind}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{io.type}</td>
                    <td className="py-1.5 pr-3 text-foreground/80">{io.ctx}</td>
                    <td className="py-1.5"><Pill text={io.verdict} level={io.verdict} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="MITRE ATT&CK" subtitle={t("técnicas relacionadas", "related techniques")} icon={<Radar className="h-4 w-4" />}>
          <ul className="space-y-1.5 text-xs">
            {MITRE.map((m) => (
              <li key={m} className="flex items-center gap-2 border-b border-border/30 pb-1.5">
                <Pill text="ATT&CK" level="info" />
                <span className="font-mono text-foreground/85">{m}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </OsintSubPage>
  );
}
