import { useMemo, useState } from "react";
import { Network, Download, Search } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const SUBS = [
  { name: "mail.example.com",     ip: "192.0.2.11",  status: "active",  ports: "25,465,993" },
  { name: "vpn.example.com",      ip: "192.0.2.12",  status: "active",  ports: "443,1194" },
  { name: "dev.example.com",      ip: "192.0.2.13",  status: "exposed", ports: "22,80,3000" },
  { name: "staging.example.com",  ip: "192.0.2.14",  status: "exposed", ports: "22,8080" },
  { name: "api.example.com",      ip: "192.0.2.15",  status: "active",  ports: "443" },
  { name: "git.example.com",      ip: "192.0.2.16",  status: "exposed", ports: "22,80,443" },
  { name: "old-cms.example.com",  ip: "192.0.2.17",  status: "exposed", ports: "80" },
  { name: "cdn.example.com",      ip: "192.0.2.18",  status: "active",  ports: "443" },
];

export default function SubdomainsPage() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => SUBS.filter((s) => !q || s.name.toLowerCase().includes(q.toLowerCase()) || s.ip.includes(q)),
    [q],
  );

  return (
    <OsintSubPage toolKey="subdomains"
      eyebrow="OSINT · RECON"
      title={t("Mapeamento de Subdomínios", "Subdomain Mapping")}
      description={t(
        "Enumeração passiva via Certificate Transparency e DNS. Subdomínios marcados como 'exposed' merecem revisão.",
        "Passive enumeration via Certificate Transparency and DNS. Subdomains flagged as 'exposed' require review.",
      )}
    >
      <Panel title={t("Subdomínios descobertos", "Discovered Subdomains")} subtitle={`${filtered.length}/${SUBS.length}`} icon={<Network className="h-4 w-4" />}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("Filtrar por nome ou IP…", "Filter by name or IP…")}
              className="pl-7 h-8 text-xs"
              aria-label={t("Filtrar subdomínios", "Filter subdomains")}
            />
          </div>
          <Button size="sm" variant="outline" onClick={() => downloadCsv("subdomains.csv", filtered)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Subdomain</th><th className="py-2 pr-3">IP</th><th className="py-2 pr-3">Status</th><th className="py-2">Ports</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filtered.map((s) => (
                <tr key={s.name} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{s.name}</td>
                  <td className="py-1.5 pr-3 font-mono text-muted-foreground">{s.ip}</td>
                  <td className="py-1.5 pr-3"><Pill text={s.status} level={s.status === "exposed" ? "crit" : "ok"} /></td>
                  <td className="py-1.5 font-mono text-muted-foreground">{s.ports}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="py-6 text-center text-muted-foreground">{t("Sem resultados", "No results")}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
