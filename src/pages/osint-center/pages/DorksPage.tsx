import { Search, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const DORKS = [
  { q: 'site:example.com filetype:pdf',          desc: "Public documents",        risk: "info" },
  { q: 'intitle:"index of" "backup"',            desc: "Exposed backups",         risk: "crit" },
  { q: 'inurl:admin login site:example.com',     desc: "Admin panels",            risk: "crit" },
  { q: '"password" filetype:txt site:exemplo',   desc: "Plaintext passwords",     risk: "crit" },
  { q: 'site:example.com ext:sql',               desc: "SQL dumps",               risk: "crit" },
  { q: 'site:example.com inurl:wp-content',      desc: "WordPress assets",        risk: "warn" },
  { q: 'site:github.com "example.com" password', desc: "Leaked creds on GitHub",  risk: "crit" },
  { q: 'filetype:env "DB_PASSWORD"',             desc: "Exposed .env files",      risk: "crit" },
];

export default function DorksPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="dorks"
      eyebrow="OSINT · INFRA"
      title={t("Google Dorking", "Google Dorking")}
      description={t(
        "Operadores avançados para encontrar exposições em motores de busca. Útil para auditoria do que está publicamente indexado.",
        "Advanced operators to surface exposures via search engines. Useful to audit what is publicly indexed.",
      )}
    >
      <Panel title={t("Queries de exemplo", "Sample queries")} subtitle={`${DORKS.length}`} icon={<Search className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("google-dorks.csv", DORKS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Query</th><th className="py-2 pr-3">Description</th><th className="py-2">Risk</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {DORKS.map((d, i) => (
                <tr key={i} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90 break-all">{d.q}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{d.desc}</td>
                  <td className="py-1.5"><Pill text={d.risk} level={d.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
