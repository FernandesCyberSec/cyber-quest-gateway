import { Mail, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

// Emails fictícios em domínio reservado RFC-2606 (`example.com`). Não correspondem a contas reais (RGPD art. 4(5)).
const EMAILS = [
  { email: "persona-alpha@example.com", source: "LinkedIn",   breach: "yes" },
  { email: "persona-bravo@example.com", source: "Website",    breach: "no" },
  { email: "admin@example.com",         source: "WHOIS",      breach: "yes" },
  { email: "info@example.com",          source: "Website",    breach: "no" },
  { email: "hr@example.com",            source: "Hunter.io",  breach: "no" },
  { email: "ceo@example.com",           source: "Crunchbase", breach: "yes" },
];

export default function EmailHarvestingPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="email-harvesting"
      eyebrow="OSINT · PEOPLE"
      title={t("Email Harvesting", "Email Harvesting")}
      description={t(
        "Demonstração educativa sobre recolha de emails corporativos a partir de fontes públicas (theHarvester, Hunter.io, WHOIS) e cruzamento com bases de breach. Todos os emails apresentados são fictícios (domínio reservado RFC-2606) — não são tratados dados pessoais reais.",
        "Educational demo on harvesting corporate emails from public sources (theHarvester, Hunter.io, WHOIS) and cross-checking with breach databases. All emails shown are fictional (RFC-2606 reserved domain) — no real personal data is processed.",
      )}
    >
      <Panel title={t("Emails encontrados", "Found emails")} subtitle={`${EMAILS.length}`} icon={<Mail className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("emails.csv", EMAILS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Email</th><th className="py-2 pr-3">Source</th><th className="py-2">Breach?</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {EMAILS.map((e) => (
                <tr key={e.email} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{e.email}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{e.source}</td>
                  <td className="py-1.5"><Pill text={e.breach === "yes" ? t("Sim", "Yes", "Oui") : t("Não", "No", "Non")} level={e.breach === "yes" ? "crit" : "ok"} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </OsintSubPage>
  );
}
