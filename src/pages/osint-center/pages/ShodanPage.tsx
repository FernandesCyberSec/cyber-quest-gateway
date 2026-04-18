import { Server, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const HOSTS = [
  { ip: "192.0.2.10",  kind: "Router",    issue: "Telnet (port 23) open",          level: "crit" },
  { ip: "192.0.2.42",  kind: "IP Camera", issue: "No authentication",              level: "crit" },
  { ip: "192.0.2.55",  kind: "NAS",       issue: "SMB exposed to internet",        level: "warn" },
  { ip: "192.0.2.71",  kind: "Server",    issue: "SSH default credentials",        level: "crit" },
  { ip: "192.0.2.80",  kind: "Webcam",    issue: "RTSP stream public",             level: "warn" },
  { ip: "192.0.2.91",  kind: "Database",  issue: "MongoDB without auth",           level: "crit" },
];

export default function ShodanPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="shodan"
      eyebrow="OSINT · INFRA"
      title={t("Inteligência Shodan", "Shodan Intelligence")}
      description={t(
        "Dispositivos e serviços expostos identificados via fingerprinting passivo. Foco em portos perigosos e serviços sem autenticação.",
        "Devices and services exposed via passive fingerprinting. Focus on dangerous ports and unauthenticated services.",
      )}
    >
      <Panel title={t("Hosts expostos", "Exposed Hosts")} subtitle={`${HOSTS.length} ${t("encontrados", "found")}`} icon={<Server className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("shodan-hosts.csv", HOSTS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">IP</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">Issue</th><th className="py-2">Severity</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {HOSTS.map((h) => (
                <tr key={h.ip} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{h.ip}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{h.kind}</td>
                  <td className="py-1.5 pr-3 text-foreground/80">{h.issue}</td>
                  <td className="py-1.5"><Pill text={h.level} level={h.level} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
