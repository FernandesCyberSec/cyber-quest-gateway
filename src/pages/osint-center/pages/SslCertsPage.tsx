import { ShieldCheck, Download } from "lucide-react";
import { Panel } from "@/pages/portfolio/components/Panel";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { OsintSubPage, Pill, downloadCsv } from "../components/OsintSubPage";

const CERTS = [
  { host: "example.com",          issuer: "Let's Encrypt R3",   expires: "2026-07-12", days: 84,  level: "ok",   sigAlg: "SHA256-RSA" },
  { host: "mail.example.com",     issuer: "DigiCert TLS RSA",   expires: "2026-09-30", days: 164, level: "ok",   sigAlg: "SHA256-RSA" },
  { host: "vpn.example.com",      issuer: "Let's Encrypt R3",   expires: "2026-05-04", days: 16,  level: "warn", sigAlg: "SHA256-ECDSA" },
  { host: "dev.example.com",      issuer: "Self-signed",        expires: "2026-04-22", days: 4,   level: "crit", sigAlg: "SHA256-RSA" },
  { host: "api.example.com",      issuer: "GlobalSign GCC R6",  expires: "2027-01-18", days: 275, level: "ok",   sigAlg: "SHA384-ECDSA" },
  { host: "legacy.example.com",   issuer: "GeoTrust (expired)", expires: "2025-12-01", days: -138, level: "crit", sigAlg: "SHA1-RSA" },
];

const CT_LOGS = [
  { log: "crt.sh — example.com",          count: 47 },
  { log: "Google Argon 2026",              count: 18 },
  { log: "Cloudflare Nimbus 2026",         count: 11 },
  { log: "Let's Encrypt Oak 2026",         count: 23 },
];

export default function SslCertsPage() {
  const { t } = useLang();
  return (
    <OsintSubPage toolKey="ssl-certs"
      eyebrow="OSINT · INFRA"
      title={t("Certificados SSL/TLS", "SSL/TLS Certificates")}
      description={t(
        "Inventário de certificados expostos via Certificate Transparency (crt.sh, Google CT). Identifica certificados próximos do fim, fracos ou auto-assinados.",
        "Certificate inventory from Certificate Transparency (crt.sh, Google CT). Spots near-expiry, weak or self-signed certificates.",
      )}
    >
      <Panel title={t("Certificados encontrados", "Discovered certificates")} subtitle={`${CERTS.length}`} icon={<ShieldCheck className="h-4 w-4" />}>
        <div className="flex justify-end mb-2">
          <Button size="sm" variant="outline" onClick={() => downloadCsv("ssl-certs.csv", CERTS)}>
            <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <tr>
                <th className="py-2 pr-3">Host</th>
                <th className="py-2 pr-3">Issuer</th>
                <th className="py-2 pr-3">Expires</th>
                <th className="py-2 pr-3">Days</th>
                <th className="py-2 pr-3">Sig Alg</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {CERTS.map((c) => (
                <tr key={c.host} className="hover:bg-secondary/30">
                  <td className="py-1.5 pr-3 font-mono text-foreground/90">{c.host}</td>
                  <td className="py-1.5 pr-3 text-muted-foreground">{c.issuer}</td>
                  <td className="py-1.5 pr-3 tabular-nums text-muted-foreground">{c.expires}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{c.days}</td>
                  <td className="py-1.5 pr-3 font-mono text-[11px] text-muted-foreground">{c.sigAlg}</td>
                  <td className="py-1.5">
                    <Pill text={c.level === "crit" ? t("crítico", "critical") : c.level === "warn" ? t("aviso", "warning") : "ok"} level={c.level} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title={t("Logs CT consultados", "CT logs queried")}>
        <ul className="space-y-1.5 text-xs">
          {CT_LOGS.map((l) => (
            <li key={l.log} className="flex items-center justify-between border-b border-border/30 py-1">
              <span className="font-mono text-foreground/85">{l.log}</span>
              <span className="text-muted-foreground tabular-nums">{l.count} {t("entradas", "entries")}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-muted-foreground">
          {t("Fonte: crt.sh, Censys, Google CT — apenas leitura pública, sem fingerprinting ativo.",
             "Source: crt.sh, Censys, Google CT — public read-only, no active fingerprinting.")}
        </p>
      </Panel>
    </OsintSubPage>
  );
}
