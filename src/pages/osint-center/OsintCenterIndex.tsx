import { Globe, FileSearch, Search, Users, Mail, Server, Radar, FileBarChart, AlertTriangle } from "lucide-react";
import { OsintShell } from "./OsintLayout";
import { LiveHeader } from "@/pages/portfolio/components/LiveHeader";
import { PageHeader, Panel } from "@/pages/portfolio/components/Panel";
import { CountUp } from "@/pages/portfolio/components/CountUp";
import { AnalyzeNowDialog } from "@/components/AnalyzeNowDialog";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const METRICS = [
  { labelPt: "Alvos Analisados",   labelEn: "Targets Analyzed",  value: 43,  color: "text-amber-400" },
  { labelPt: "Fugas Detetadas",    labelEn: "Leaks Detected",    value: 7,   color: "text-destructive" },
  { labelPt: "Domínios Mapeados",  labelEn: "Domains Mapped",    value: 128, color: "text-primary" },
  { labelPt: "IOCs Encontrados",   labelEn: "IOCs Found",        value: 34,  color: "text-warning" },
];

/* ------- Static datasets (zero fetch, zero CLS) ------- */
const SUBDOMAINS = [
  { name: "mail.example.com",     type: "A", ip: "192.168.1.1", status: "active" },
  { name: "vpn.example.com",      type: "A", ip: "192.168.1.2", status: "active" },
  { name: "dev.example.com",      type: "A", ip: "192.168.1.3", status: "exposed" },
  { name: "staging.example.com",  type: "A", ip: "192.168.1.4", status: "exposed" },
];

const METADATA = [
  { file: "documento.pdf",     leak: "Autor: J. Silva",     soft: "Word 2019",  level: "warn" },
  { file: "relatorio.docx",    leak: "Empresa: Exemplo SA", soft: "Win 11",      level: "warn" },
  { file: "foto.jpg",          leak: "GPS: 38.7°N 9.1°W",   soft: "iPhone 14",   level: "crit" },
  { file: "apresentacao.pptx", leak: "Criado: 2024-01-15",  soft: "Mac",         level: "warn" },
];

const DORKS = [
  { q: 'site:example.com filetype:pdf',          desc: "Documentos públicos", risk: "info" },
  { q: 'intitle:"index of" "backup"',            desc: "Backups expostos",     risk: "crit" },
  { q: 'inurl:admin login site:example.com',     desc: "Painéis admin",        risk: "crit" },
  { q: '"password" filetype:txt site:exemplo',   desc: "Passwords",            risk: "crit" },
  { q: 'site:example.com ext:sql',               desc: "Dumps SQL",            risk: "crit" },
];

const SOCIAL = [
  { plat: "LinkedIn",   found: true,  extra: "" },
  { plat: "GitHub",     found: true,  extra: "23 repositórios públicos" },
  { plat: "Twitter/X",  found: true,  extra: "" },
  { plat: "Instagram",  found: true,  extra: "" },
  { plat: "HackerNews", found: true,  extra: "" },
  { plat: "Facebook",   found: false, extra: "" },
  { plat: "Reddit",     found: true,  extra: "" },
];

const EMAILS = [
  { email: "j.silva@example.com",  source: "LinkedIn", breach: true },
  { email: "m.santos@example.com", source: "Website",  breach: false },
  { email: "admin@example.com",    source: "WHOIS",    breach: true },
  { email: "info@example.com",     source: "Website",  breach: false },
];

const SHODAN = [
  { ip: "192.168.1.1",  kind: "Router",    issue: "Porta 23 aberta",       level: "crit" },
  { ip: "192.168.1.5",  kind: "Câmera IP", issue: "Sem autenticação",      level: "crit" },
  { ip: "192.168.1.10", kind: "NAS",       issue: "SMB exposto",           level: "warn" },
  { ip: "192.168.1.20", kind: "Servidor",  issue: "SSH default creds",     level: "crit" },
];

const IOCS = [
  { ind: "185.220.101.x", type: "IP",   ctx: "Tor Exit",   verdict: "malicious" },
  { ind: "malware.exe",   type: "Hash", ctx: "Trojan",     verdict: "malicious" },
  { ind: "evil.com",      type: "URL",  ctx: "C2 Server",  verdict: "blocked" },
  { ind: "phish.net",     type: "URL",  ctx: "Phishing",   verdict: "blocked" },
];

const MITRE = ["T1566 Phishing", "T1190 Exploit Public App", "T1078 Valid Accounts", "T1071 App Layer Protocol"];

/* ------- helpers ------- */
const lvlBadge = (lvl: string) => {
  if (lvl === "crit" || lvl === "malicious" || lvl === "exposed")
    return "text-destructive border-destructive/40 bg-destructive/5";
  if (lvl === "warn" || lvl === "active")
    return "text-warning border-warning/40 bg-warning/5";
  return "text-accent border-accent/40 bg-accent/5";
};

export default function OsintCenterIndex() {
  const { t, lang } = useLang();
  return (
    <OsintShell>
      <LiveHeader centerName="OSINT Operations Center" />

      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <PageHeader
          eyebrow="OSINT"
          title={t("OSINT Operations Center", "OSINT Operations Center")}
          description={t(
            "Reconhecimento passivo, footprinting e threat intelligence — apenas fontes públicas, ambiente de laboratório.",
            "Passive reconnaissance, footprinting and threat intelligence — public sources only, lab environment.",
          )}
        />
        <AnalyzeNowDialog />
      </div>

      {/* Global metrics */}
      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minHeight: 88 }}>
        {METRICS.map((m) => (
          <div
            key={m.labelEn}
            className="rounded-xl border border-border/60 bg-card/60 px-4 py-3 flex flex-col justify-center"
            style={{ minHeight: 84 }}
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {lang === "pt" ? m.labelPt : m.labelEn}
            </div>
            <div className={`mt-1 text-2xl font-bold font-mono tabular-nums ${m.color}`}>
              <CountUp value={m.value} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Card 1 — Domain Recon */}
        <Panel title={t("Reconhecimento de Domínios", "Domain Reconnaissance")} icon={<Globe className="h-4 w-4" />}>
          <Meta line={t("128 subdomínios | 6 MX | 3 zone transfers tentadas", "128 subdomains | 6 MX | 3 zone transfers attempted")} />
          <div className="overflow-x-auto" style={{ minHeight: 168 }}>
            <table className="w-full text-[11px] font-mono">
              <thead>
                <Th cols={["Subdomain", "Type", "IP", "Status"]} />
              </thead>
              <tbody>
                {SUBDOMAINS.map((s) => (
                  <tr key={s.name} className="border-b border-border/20 last:border-0">
                    <td className="py-1.5 pr-3 text-foreground/90">{s.name}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{s.type}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground tabular-nums">{s.ip}</td>
                    <td className="py-1.5"><Badge cls={lvlBadge(s.status)} text={s.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Simular scan", "Simulate scan")}</Button>}
              toolName="dnsrecon"
              actionPt="Enumerar subdomínios via DNS-over-HTTPS"
              actionEn="Enumerate subdomains via DNS-over-HTTPS"
              command="dnsrecon -d example.com -t std,brt -D wordlist.txt"
              simulatedOutput={[
                "[+] Performing General Enumeration of Domain: example.com",
                "[+] mail.example.com  A  192.168.1.1",
                "[+] vpn.example.com   A  192.168.1.2",
                "[+] dev.example.com   A  192.168.1.3   [exposed]",
                "[ok] 128 subdomains enumerated in 4.2s",
              ]}
              references={["RFC 1035", "OWASP Recon"]}
            />
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Remediar", "Remediate")}</Button>}
              toolName="DNS Hardening"
              actionPt="Proteger subdomínios expostos (dev/staging)"
              actionEn="Protect exposed subdomains (dev/staging)"
              command="# 1) Restrict by IP/VPN  2) Disable AXFR  3) Add WAF"
              simulatedOutput={[
                "[ok] AXFR disabled on ns1.example.com",
                "[ok] dev.example.com → behind WireGuard VPN",
                "[ok] staging.example.com → Cloudflare WAF rules applied",
              ]}
              references={["NIST SP 800-81", "ISO 27001 A.13.1"]}
            />
          </div>
        </Panel>

        {/* Card 2 — Metadata */}
        <Panel title={t("Análise de Metadados", "Metadata Analysis")} icon={<FileSearch className="h-4 w-4" />}>
          <Meta line={t("23 ficheiros | 7 fugas | 3 utilizadores expostos", "23 files | 7 leaks | 3 users exposed")} />
          <div className="overflow-x-auto" style={{ minHeight: 168 }}>
            <table className="w-full text-[11px] font-mono">
              <thead><Th cols={["File", "Leak", "Software", ""]} /></thead>
              <tbody>
                {METADATA.map((m) => (
                  <tr key={m.file} className="border-b border-border/20 last:border-0">
                    <td className="py-1.5 pr-3 text-foreground/90">{m.file}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{m.leak}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{m.soft}</td>
                    <td className="py-1.5"><Badge cls={lvlBadge(m.level)} text={m.level === "crit" ? "critical" : "warn"} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Limpar metadados", "Strip metadata")}</Button>}
              toolName="exiftool"
              actionPt="Remover todos os metadados de ficheiros (PDF, DOCX, JPG)"
              actionEn="Remove all metadata from files (PDF, DOCX, JPG)"
              command="exiftool -all= ficheiro.pdf && exiftool -GPS:all= foto.jpg"
              simulatedOutput={[
                "[ok] documento.pdf — 23 tags removed",
                "[ok] foto.jpg — GPS coordinates stripped",
                "[ok] relatorio.docx — author/company cleared",
              ]}
              references={["ExifTool docs", "RGPD Art. 32"]}
            />
          </div>
        </Panel>

        {/* Card 3 — Google Dorks */}
        <Panel title={t("Google Dorking", "Google Dorking")} icon={<Search className="h-4 w-4" />}>
          <Meta line={t("12 dorks | 4 exposições | 2 críticas", "12 dorks | 4 exposures | 2 critical")} />
          <ul className="space-y-1.5 font-mono text-[11px]" style={{ minHeight: 168 }}>
            {DORKS.map((d) => (
              <li key={d.q} className="flex items-start gap-2 border-b border-border/20 pb-1.5 last:border-0">
                <Badge cls={lvlBadge(d.risk)} text={d.risk === "crit" ? "high" : "info"} />
                <code className="flex-1 text-foreground/90 break-all">{d.q}</code>
                <span className="text-muted-foreground hidden sm:inline">{d.desc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-warning">
            <AlertTriangle className="inline h-3 w-3 mr-1" />
            {t("Uso de dorks em sistemas sem autorização é ilegal. Apenas fins educativos.",
               "Using dorks against unauthorized systems is illegal. Educational purposes only.")}
          </p>
        </Panel>

        {/* Card 4 — Social */}
        <Panel title={t("Footprinting Redes Sociais", "Social Footprinting")} icon={<Users className="h-4 w-4" />}>
          <Meta line={t("15 plataformas | 8 perfis | 3 emails expostos", "15 platforms | 8 profiles | 3 emails exposed")} />
          <ul className="grid grid-cols-1 gap-1 text-[12px]" style={{ minHeight: 168 }}>
            {SOCIAL.map((s) => (
              <li key={s.plat} className="flex items-center justify-between border-b border-border/20 py-1.5 last:border-0">
                <span className="font-mono text-foreground/90">{s.plat}</span>
                <span className="flex items-center gap-2">
                  {s.extra && <span className="text-muted-foreground text-[11px]">{s.extra}</span>}
                  <Badge cls={s.found ? "text-accent border-accent/40 bg-accent/5" : "text-muted-foreground border-border bg-muted/30"} text={s.found ? "found" : "n/a"} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Card 5 — Email Harvesting */}
        <Panel title={t("Email Harvesting", "Email Harvesting")} icon={<Mail className="h-4 w-4" />}>
          <Meta line={t("23 emails | 8 únicos | 3 em breaches", "23 emails | 8 unique | 3 in breaches")} />
          <div className="overflow-x-auto" style={{ minHeight: 168 }}>
            <table className="w-full text-[11px] font-mono">
              <thead><Th cols={["Email", "Source", "Breach"]} /></thead>
              <tbody>
                {EMAILS.map((e) => (
                  <tr key={e.email} className="border-b border-border/20 last:border-0">
                    <td className="py-1.5 pr-3 text-foreground/90">{e.email}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{e.source}</td>
                    <td className="py-1.5"><Badge cls={e.breach ? lvlBadge("crit") : "text-accent border-accent/40 bg-accent/5"} text={e.breach ? "leaked" : "clean"} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a
            href="https://haveibeenpwned.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-[11px] text-primary underline underline-offset-2 hover:text-primary/80"
          >
            haveibeenpwned.com →
          </a>
        </Panel>

        {/* Card 6 — Shodan */}
        <Panel title={t("Shodan Intelligence", "Shodan Intelligence")} icon={<Server className="h-4 w-4" />}>
          <Meta line={t("34 dispositivos | 12 serviços | 4 críticos | 2 câmeras expostas", "34 devices | 12 services | 4 critical | 2 cameras exposed")} />
          <div className="overflow-x-auto" style={{ minHeight: 168 }}>
            <table className="w-full text-[11px] font-mono">
              <thead><Th cols={["Host", "Type", "Issue", ""]} /></thead>
              <tbody>
                {SHODAN.map((d) => (
                  <tr key={d.ip} className="border-b border-border/20 last:border-0">
                    <td className="py-1.5 pr-3 text-foreground/90 tabular-nums">{d.ip}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{d.kind}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{d.issue}</td>
                    <td className="py-1.5"><Badge cls={lvlBadge(d.level)} text={d.level === "crit" ? "critical" : "warn"} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Remediar", "Remediate")}</Button>}
              toolName="Network Hardening"
              actionPt="Hardening por tipo de dispositivo (Router/IoT/NAS/SSH)"
              actionEn="Per-device hardening (Router/IoT/NAS/SSH)"
              command="# Disable telnet · enforce SSH keys · close SMB to WAN · auth on cameras"
              simulatedOutput={[
                "[ok] telnet (port 23) disabled on router",
                "[ok] camera 192.168.1.5 — basic-auth enforced",
                "[ok] NAS SMB rules → LAN-only",
                "[ok] SSH default creds rotated; key-only access",
              ]}
              references={["CIS Benchmarks", "NIST 800-123"]}
            />
          </div>
        </Panel>

        {/* Card 7 — Threat Intel */}
        <Panel title={t("Threat Intelligence", "Threat Intelligence")} icon={<Radar className="h-4 w-4" />}>
          <Meta line={t("15 IOCs | 3 campanhas | 47 feeds | MITRE ATT&CK mapped", "15 IOCs | 3 campaigns | 47 feeds | MITRE ATT&CK mapped")} />
          <div className="overflow-x-auto" style={{ minHeight: 140 }}>
            <table className="w-full text-[11px] font-mono">
              <thead><Th cols={["Indicator", "Type", "Context", ""]} /></thead>
              <tbody>
                {IOCS.map((i) => (
                  <tr key={i.ind} className="border-b border-border/20 last:border-0">
                    <td className="py-1.5 pr-3 text-foreground/90 break-all">{i.ind}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{i.type}</td>
                    <td className="py-1.5 pr-3 text-muted-foreground">{i.ctx}</td>
                    <td className="py-1.5"><Badge cls={lvlBadge(i.verdict)} text={i.verdict} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {MITRE.map((m) => (
              <span key={m} className="inline-flex items-center rounded border border-amber-400/30 bg-amber-400/5 px-1.5 py-0.5 text-[10px] font-mono text-amber-300">
                {m}
              </span>
            ))}
          </div>
        </Panel>

        {/* Card 8 — Report Generator */}
        <Panel title={t("OSINT Report Generator", "OSINT Report Generator")} icon={<FileBarChart className="h-4 w-4" />}>
          <ol className="space-y-1.5 text-[12px] text-foreground/85" style={{ minHeight: 200 }}>
            {[
              t("1. Sumário Executivo", "1. Executive Summary"),
              t("2. Metodologia (passive only)", "2. Methodology (passive only)"),
              t("3. Infraestrutura descoberta", "3. Discovered infrastructure"),
              t("4. Exposições identificadas", "4. Identified exposures"),
              t("5. Dados pessoais expostos", "5. Exposed personal data"),
              t("6. Recomendações por prioridade", "6. Prioritized recommendations"),
              t("7. Referências legais", "7. Legal references"),
            ].map((s) => (
              <li key={s} className="border-b border-border/20 pb-1.5 last:border-0">{s}</li>
            ))}
          </ol>
          <div className="mt-3">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">{t("Gerar relatório", "Generate report")}</Button>}
              toolName="OSINT Report"
              actionPt="Compilar relatório OSINT formatado"
              actionEn="Compile formatted OSINT report"
              command="osint-report --target example.com --format pdf"
              simulatedOutput={[
                "[ok] section 1/7 — executive summary compiled",
                "[ok] section 2/7 — methodology (passive only)",
                "[ok] section 3/7 — 128 subdomains documented",
                "[ok] section 7/7 — legal refs (RGPD, Lei 109/2009)",
                "[ok] report.pdf generated (24 pages)",
              ]}
              references={["RGPD Art. 5", "Lei 109/2009"]}
            />
          </div>
        </Panel>
      </div>

      {/* Legal footer */}
      <div className="mt-6 rounded-md border border-warning/30 bg-warning/5 px-4 py-3 text-[12px] text-foreground/85">
        <p className="font-semibold text-warning">⚠️ {t("OSINT Ético — Uso Educativo", "Ethical OSINT — Educational Use")}</p>
        <p className="mt-1">
          {t(
            "Todas as técnicas foram aplicadas apenas em ambientes controlados (self-hosted labs). OSINT não autorizado pode constituir crime. Lei do Cibercrime (Lei 109/2009) aplicável. Código sob licença MIT.",
            "All techniques applied only in controlled environments (self-hosted labs). Unauthorized OSINT may constitute a crime. Cybercrime Law (109/2009) applies. Code under MIT license.",
          )}
        </p>
      </div>
    </OsintShell>
  );
}

/* ------- tiny shared subcomponents (kept local to avoid extra files) ------- */
function Meta({ line }: { line: string }) {
  return <p className="mb-2 text-[11px] font-mono text-muted-foreground">{line}</p>;
}
function Th({ cols }: { cols: string[] }) {
  return (
    <tr className="text-left text-muted-foreground border-b border-border/40">
      {cols.map((c, i) => <th key={i} className="py-1.5 pr-3 font-medium">{c}</th>)}
    </tr>
  );
}
function Badge({ cls, text }: { cls: string; text: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded border px-1.5 font-mono text-[10px] ${cls}`}
      style={{ minWidth: 56, height: 18, lineHeight: "16px" }}
    >
      {text}
    </span>
  );
}
