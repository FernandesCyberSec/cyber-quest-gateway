import { ShieldAlert, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const BREACHES = [
  { name: "LinkedIn",       year: 2021, records: "700M",   types: "email, name, profile",      level: "crit" },
  { name: "Adobe",          year: 2013, records: "153M",   types: "email, encrypted password", level: "warn" },
  { name: "Collection #1",  year: 2019, records: "773M",   types: "email + plaintext password",level: "crit" },
  { name: "MyFitnessPal",   year: 2018, records: "144M",   types: "email, hashed password",    level: "warn" },
  { name: "Dropbox",        year: 2012, records: "68M",    types: "email, bcrypt password",    level: "warn" },
  { name: "Twitter scrape", year: 2022, records: "5.4M",   types: "email, phone, handle",      level: "warn" },
];

// Emails fictícios em domínio reservado RFC-2606 (`example.com`). Pseudonimizados — não correspondem a contas reais (RGPD art. 4(5)).
const ACCOUNTS = [
  { email: "persona-alpha@example.com", pwned: 4, sources: "LinkedIn, Adobe, Collection #1, Twitter" },
  { email: "persona-bravo@example.com", pwned: 1, sources: "Dropbox" },
  { email: "admin@example.com",         pwned: 6, sources: "MyFitnessPal, LinkedIn, Adobe, Collection #1, Dropbox, Twitter" },
  { email: "info@example.com",          pwned: 0, sources: "—" },
];

export default function BreachDataPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="breach-data"
      eyebrow="OSINT · PEOPLE"
      title={t("Breach Data", "Breach Data")}
      description={t(
        "Demonstração educativa sobre verificação de credenciais expostas em data breaches públicos (HaveIBeenPwned, DeHashed, Intelligence X). Todos os emails apresentados são fictícios e usam o domínio reservado RFC-2606 — nenhum dado pessoal real é tratado.",
        "Educational demo on credential exposure checks against public data breaches (HaveIBeenPwned, DeHashed, Intelligence X). All emails shown are fictional and use the RFC-2606 reserved domain — no real personal data is processed.",
      )}
    >
      <Panel title={t("Breaches relevantes", "Relevant breaches")} subtitle={`${BREACHES.length}`} icon={<ShieldAlert className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("breaches.csv", BREACHES)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Breach</th><th className="py-2 pr-3">Year</th><th className="py-2 pr-3">Records</th><th className="py-2 pr-3">Data Types</th><th className="py-2">Severity</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {BREACHES.map((b) => (
                <tr key={b.name} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{b.name}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{b.year}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{b.records}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{b.types}</td>
                  <td className="py-1.5"><Pill text={b.level === "crit" ? t("crítico", "critical") : t("alto", "high")} level={b.level} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={t("Contas verificadas", "Verified accounts")}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr><th className="py-2 pr-3">Email</th><th className="py-2 pr-3">Pwned in</th><th className="py-2">Fontes</th></tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {ACCOUNTS.map((a) => (
                <tr key={a.email} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{a.email}</td>
                  <td className="py-1.5 pr-3"><Pill text={`${a.pwned}`} level={a.pwned > 3 ? "crit" : a.pwned > 0 ? "warn" : "ok"} /></td>
                  <td className="py-1.5 text-muted-foreground text-[11px]">{a.sources}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[11px] text-primary underline underline-offset-2 hover:text-primary/80">
          haveibeenpwned.com →
        </a>
      </Panel>
    </OsintSubPage>
  );
}
