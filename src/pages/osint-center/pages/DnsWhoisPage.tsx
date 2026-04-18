import { Globe, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const RECORDS = [
  { type: "A",     host: "example.com",       value: "192.0.2.10",     ttl: 3600 },
  { type: "AAAA",  host: "example.com",       value: "2001:db8::10",   ttl: 3600 },
  { type: "MX",    host: "example.com",       value: "10 mail.example.com", ttl: 1800 },
  { type: "TXT",   host: "example.com",       value: "v=spf1 include:_spf.google.com ~all", ttl: 3600 },
  { type: "NS",    host: "example.com",       value: "ns1.example.com", ttl: 86400 },
  { type: "CNAME", host: "www.example.com",   value: "example.com",     ttl: 3600 },
];

const WHOIS = [
  ["Registrar", "GoDaddy.com, LLC"],
  ["Registered", "2018-04-22"],
  ["Expires", "2027-04-22"],
  ["Registrant Country", "PT"],
  ["DNSSEC", "unsigned"],
];

export default function DnsWhoisPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="dns-whois"
      eyebrow="OSINT · RECON"
      title={t("DNS & WHOIS", "DNS & WHOIS")}
      description={t(
        "Resolução DNS passiva e dados WHOIS públicos. Identifica infraestrutura, serviços de email e mudanças de registo.",
        "Passive DNS resolution and public WHOIS data. Identifies infrastructure, mail services and registration changes.",
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel title={t("Registos DNS", "DNS Records")} subtitle="example.com" icon={<Globe className="h-4 w-4" />} className="lg:col-span-2">
          <div className="flex justify-end mb-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => downloadCsv("dns-records.csv", RECORDS)}
              aria-label={t("Exportar registos DNS para CSV", "Export DNS records to CSV")}
            >
              <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
                <tr><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">Host</th><th className="py-2 pr-3">Value</th><th className="py-2">TTL</th></tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {RECORDS.map((r, i) => (
                  <tr key={i} className="hover:bg-secondary/30">
                    <td className="py-1.5 pr-3"><Pill text={r.type} level="info" /></td>
                    <td className="py-1.5 pr-3 font-mono text-foreground/90">{r.host}</td>
                    <td className="py-1.5 pr-3 font-mono text-muted-foreground break-all">{r.value}</td>
                    <td className="py-1.5 tabular-nums text-muted-foreground">{r.ttl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="WHOIS" subtitle="example.com" icon={<Globe className="h-4 w-4" />}>
          <dl className="space-y-2 text-xs">
            {WHOIS.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-border/30 pb-1.5">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-foreground font-mono text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </OsintSubPage>
  );
}
