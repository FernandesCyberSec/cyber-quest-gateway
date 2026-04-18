import { Database, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const FEEDS = [
  { name: "CIRCL OSINT Feed",        type: "MISP",  iocs: 12480, updated: "2026-04-18 09:00", tlp: "WHITE" },
  { name: "abuse.ch URLhaus",        type: "CSV",   iocs: 8230,  updated: "2026-04-18 08:30", tlp: "WHITE" },
  { name: "abuse.ch Feodo Tracker",  type: "JSON",  iocs: 1410,  updated: "2026-04-18 08:30", tlp: "WHITE" },
  { name: "AlienVault OTX",          type: "OTX",   iocs: 24890, updated: "2026-04-18 07:45", tlp: "GREEN" },
  { name: "ThreatFox (abuse.ch)",    type: "MISP",  iocs: 4720,  updated: "2026-04-18 09:10", tlp: "WHITE" },
  { name: "Spamhaus DROP",           type: "TXT",   iocs: 962,   updated: "2026-04-18 06:00", tlp: "WHITE" },
];

const EVENTS = [
  { id: "1023", info: "Emotet C2 wave Q2-2026",        attrs: 142, threat: "high", source: "CIRCL" },
  { id: "1019", info: "QakBot phishing kit hashes",    attrs: 87,  threat: "high", source: "abuse.ch" },
  { id: "1015", info: "RDP brute-force IPs (last 24h)",attrs: 318, threat: "medium", source: "OTX" },
  { id: "1011", info: "Cobalt Strike beacons",         attrs: 56,  threat: "high", source: "ThreatFox" },
];

export default function MispFeedsPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="misp-feeds"
      eyebrow="OSINT · TI"
      title={t("MISP Feeds", "MISP Feeds")}
      description={t(
        "Agregação de feeds de threat intelligence comunitários (CIRCL, abuse.ch, OTX, Spamhaus). Sincronização periódica via formato MISP.",
        "Aggregation of community threat intelligence feeds (CIRCL, abuse.ch, OTX, Spamhaus). Periodic sync via MISP format.",
      )}
    >
      <Panel title={t("Feeds ativos", "Active feeds")} subtitle={`${FEEDS.length}`} icon={<Database className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("misp-feeds.csv", FEEDS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Feed</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">IOCs</th><th className="py-2 pr-3">Updated</th><th className="py-2">TLP</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {FEEDS.map((f) => (
                <tr key={f.name} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{f.name}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{f.type}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{f.iocs.toLocaleString()}</td>
                  <td className="py-1.5 pr-3 tabular-nums text-muted-foreground">{f.updated}</td>
                  <td className="py-1.5"><Pill text={f.tlp} level={f.tlp === "WHITE" ? "ok" : "info"} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={t("Eventos MISP recentes", "Recent MISP events")}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">ID</th><th className="py-2 pr-3">Info</th><th className="py-2 pr-3">Attrs</th><th className="py-2 pr-3">Threat</th><th className="py-2">Source</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {EVENTS.map((e) => (
                <tr key={e.id} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-muted-foreground">#{e.id}</td>
                  <td className="py-1.5 pr-3">{e.info}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{e.attrs}</td>
                  <td className="py-1.5 pr-3"><Pill text={e.threat} level={e.threat === "high" ? "crit" : "warn"} /></td>
                  <td className="py-1.5 text-muted-foreground text-[11px]">{e.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
