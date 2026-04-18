import { Server, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const ASNS = [
  { asn: "AS3243", org: "MEO — Altice Portugal", country: "PT", prefixesV4: 412, prefixesV6: 88,  peers: 142 },
  { asn: "AS2860", org: "NOS Comunicações",      country: "PT", prefixesV4: 218, prefixesV6: 47,  peers: 96 },
  { asn: "AS12353", org: "Vodafone Portugal",    country: "PT", prefixesV4: 305, prefixesV6: 62,  peers: 113 },
  { asn: "AS15169", org: "Google LLC",           country: "US", prefixesV4: 998, prefixesV6: 312, peers: 8104 },
  { asn: "AS16509", org: "Amazon AWS",           country: "US", prefixesV4: 823, prefixesV6: 287, peers: 4220 },
];

const PREFIXES = [
  { prefix: "185.10.20.0/22",   asn: "AS3243",  rpki: "valid",   level: "ok"   },
  { prefix: "194.65.0.0/16",    asn: "AS2860",  rpki: "valid",   level: "ok"   },
  { prefix: "213.30.0.0/15",    asn: "AS12353", rpki: "unknown", level: "warn" },
  { prefix: "8.8.8.0/24",       asn: "AS15169", rpki: "valid",   level: "ok"   },
  { prefix: "203.0.113.0/24",   asn: "AS64512", rpki: "invalid", level: "crit" },
];

export default function AsnBgpPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="asn-bgp"
      eyebrow="OSINT · INFRA"
      title={t("ASN & BGP", "ASN & BGP")}
      description={t(
        "Mapeamento de Autonomous Systems e prefixos BGP via Team Cymru, BGPView e RIPEstat. Validação RPKI (Resource Public Key Infrastructure) para detetar route hijacks.",
        "Autonomous Systems and BGP prefix mapping via Team Cymru, BGPView and RIPEstat. RPKI validation to detect route hijacks.",
      )}
    >
      <Panel title="ASNs" subtitle={`${ASNS.length}`} icon={<Server className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("asns.csv", ASNS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">ASN</th>
                <th className="py-2 pr-3">Organization</th>
                <th className="py-2 pr-3">CC</th>
                <th className="py-2 pr-3">v4</th>
                <th className="py-2 pr-3">v6</th>
                <th className="py-2">Peers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {ASNS.map((a) => (
                <tr key={a.asn} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{a.asn}</td>
                  <td className="py-1.5 pr-3">{a.org}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{a.country}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{a.prefixesV4}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{a.prefixesV6}</td>
                  <td className="py-1.5 tabular-nums text-muted-foreground">{a.peers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={t("Prefixos BGP & RPKI", "BGP prefixes & RPKI")} subtitle={`${PREFIXES.length}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Prefix</th><th className="py-2 pr-3">Origin ASN</th><th className="py-2 pr-3">RPKI</th><th className="py-2">Risk</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {PREFIXES.map((p) => (
                <tr key={p.prefix} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{p.prefix}</td>
                  <td className="py-1.5 pr-3 font-mono text-muted-foreground">{p.asn}</td>
                  <td className="py-1.5 pr-3"><Pill text={p.rpki} level={p.level} /></td>
                  <td className="py-1.5"><Pill text={p.level === "crit" ? t("hijack", "hijack") : "ok"} level={p.level} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
