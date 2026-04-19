import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity, AlertTriangle, ChevronDown, Clipboard, ExternalLink, Pause, Play, Trash2,
} from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { ToolExplainer } from "@/shared/components/ToolExplainer";
import {
  FEED_EXPLANATIONS,
  INVESTIGATION_EXPLANATIONS,
  PROTOCOL_EXPLANATIONS,
  SCRIPT_EXPLANATIONS,
} from "./soc/socExplanations";

/* --------- Static feeds (zero fetch) --------- */
type Sev = "critical" | "high" | "medium" | "low";
const SEV_DOT: Record<Sev, string> = {
  critical: "text-red-500", high: "text-orange-400", medium: "text-yellow-400", low: "text-emerald-400",
};
type Feed = { name: string; url: string; descPt: string; descEn: string; sev: Sev; live?: boolean };

const FEEDS: Feed[] = [
  { name: "AlienVault OTX", url: "https://otx.alienvault.com", descPt: "Plataforma colaborativa de threat intel", descEn: "Collaborative threat intel platform", sev: "critical", live: true },
  { name: "Abuse.ch", url: "https://abuse.ch", descPt: "Trackers de malware e botnets", descEn: "Malware and botnet trackers", sev: "critical", live: true },
  { name: "MISP Project", url: "https://misp-project.org", descPt: "Plataforma open-source de partilha de IOCs", descEn: "Open-source IOC sharing platform", sev: "critical", live: true },
  { name: "Feodo Tracker", url: "https://feodotracker.abuse.ch", descPt: "C2 de Emotet, Dridex, TrickBot", descEn: "Emotet, Dridex, TrickBot C2", sev: "critical", live: true },
  { name: "CISA Alerts", url: "https://www.cisa.gov/news-events/cybersecurity-advisories", descPt: "Alertas oficiais dos EUA", descEn: "Official US advisories", sev: "high", live: true },
  { name: "ENISA Threat Landscape", url: "https://www.enisa.europa.eu/topics/cyber-threats", descPt: "Panorama anual de ameaças na UE", descEn: "EU annual threat landscape", sev: "high" },
  { name: "CVE Database", url: "https://cve.mitre.org", descPt: "Base de dados de vulnerabilidades", descEn: "Vulnerability database", sev: "medium" },
  { name: "NVD NIST", url: "https://nvd.nist.gov", descPt: "National Vulnerability Database", descEn: "National Vulnerability Database", sev: "medium" },
  { name: "Shodan", url: "https://www.shodan.io", descPt: "Pesquisa de dispositivos expostos", descEn: "Exposed device search", sev: "low" },
  { name: "GreyNoise", url: "https://www.greynoise.io", descPt: "Contexto de scanners da internet", descEn: "Internet scanner context", sev: "low" },
];

const TOOLS = [
  { cat: "files", color: "text-cyan-400", items: [
    { n: "VirusTotal", u: "https://www.virustotal.com" },
    { n: "AbuseIPDB", u: "https://www.abuseipdb.com" },
    { n: "URLScan.io", u: "https://urlscan.io" },
    { n: "Any.run", u: "https://any.run" },
  ]},
  { cat: "dns", color: "text-emerald-400", items: [
    { n: "MXToolbox", u: "https://mxtoolbox.com" },
    { n: "DNSChecker", u: "https://dnschecker.org" },
    { n: "ViewDNS", u: "https://viewdns.info" },
    { n: "WHOIS Lookup", u: "https://whois.domaintools.com" },
  ]},
  { cat: "ssl", color: "text-violet-400", items: [
    { n: "SSL Labs", u: "https://www.ssllabs.com/ssltest/" },
    { n: "Security Headers", u: "https://securityheaders.com" },
    { n: "Observatory Mozilla", u: "https://observatory.mozilla.org" },
  ]},
  { cat: "breach", color: "text-amber-400", items: [
    { n: "HaveIBeenPwned", u: "https://haveibeenpwned.com" },
    { n: "Dehashed", u: "https://www.dehashed.com" },
    { n: "Phonebook.cz", u: "https://phonebook.cz" },
  ]},
];

type Risk = "critical" | "high" | "medium";
type Proto = { name: string; risk: Risk; lines: string[]; cmd?: string };
const PROTOCOLS: Proto[] = [
  { name: "TCP/IP", risk: "high", lines: ["Análise de handshake (SYN/SYN-ACK/ACK)", "Deteção de port scanning", "Ferramentas: Wireshark, tcpdump, Nmap"], cmd: "tcpdump -i eth0 tcp" },
  { name: "DNS", risk: "critical", lines: ["Monitorização de queries suspeitas", "Deteção de DNS tunneling", "Ferramentas: dnstop, Zeek, Suricata"], cmd: "tcpdump -i eth0 port 53" },
  { name: "HTTP/HTTPS", risk: "critical", lines: ["Análise de headers de segurança", "Deteção de SQL injection em logs", "Ferramentas: Burp Suite, OWASP ZAP"], cmd: "grep \"SQL\" /var/log/apache2/access.log" },
  { name: "SMTP/Email", risk: "high", lines: ["Análise de headers de email", "Deteção de phishing e spoofing", "SPF, DKIM, DMARC verification"] },
  { name: "SMB/NetBIOS", risk: "critical", lines: ["Deteção de lateral movement", "Monitorização de partilhas de rede", "Ferramentas: Wireshark, Zeek"], cmd: "nmap -p 445 --script smb-vuln* [IP]" },
  { name: "ICMP", risk: "medium", lines: ["Deteção de ping sweeps", "ICMP tunneling detection"], cmd: "tcpdump -i eth0 icmp" },
];

const SCRIPTS = {
  bash: [
    { c: "# Scan de portas rápido", k: "nmap -sV -sC -p- --min-rate 5000 [IP]" },
    { c: "# Monitorizar logs em tempo real", k: "tail -f /var/log/auth.log | grep \"Failed\"" },
    { c: "# Listar conexões ativas suspeitas", k: "netstat -tulpn | grep ESTABLISHED" },
    { c: "# Verificar processos suspeitos", k: "ps aux | sort -rk 3,3 | head -5" },
    { c: "# Hash de ficheiro para verificação forense", k: "sha256sum ficheiro.exe" },
    { c: "# Captura de tráfego de rede", k: "tcpdump -i eth0 -w captura.pcap" },
    { c: "# Verificar utilizadores com login recente", k: "last | head -20" },
    { c: "# Detetar ficheiros modificados recentemente", k: "find / -mtime -1 -type f 2>/dev/null" },
  ],
  python: [
    { c: "# Verificar IP público", k: "import requests\nr = requests.get('https://api.ipify.org?format=json')\nprint(r.json()['ip'])" },
    { c: "# Parser de logs Apache", k: "with open('/var/log/apache2/access.log') as f:\n    for line in f:\n        if '404' in line or '500' in line:\n            print(line.strip())" },
    { c: "# Hash checker", k: "import hashlib\ndef hash_file(p):\n    with open(p,'rb') as f:\n        return hashlib.sha256(f.read()).hexdigest()" },
    { c: "# Port scanner simples (uso educativo / lab)", k: "import socket\ndef scan_port(host, port):\n    s = socket.socket(); s.settimeout(1)\n    return s.connect_ex((host, port)) == 0" },
  ],
  powershell: [
    { c: "# Listar processos suspeitos", k: "Get-Process | Sort-Object CPU -Descending | Select-Object -First 10" },
    { c: "# Verificar conexões de rede", k: "Get-NetTCPConnection | Where-Object State -eq Listen" },
    { c: "# Eventos de login falhado", k: "Get-EventLog -LogName Security -InstanceId 4625 | Select-Object -First 20" },
    { c: "# Verificar serviços em execução", k: "Get-Service | Where-Object Status -eq Running" },
  ],
};

/* --------- Live log generator (local-only) --------- */
type LogLine = { id: number; ts: string; level: "INFO" | "WARN" | "ALERT" | "OK"; msg: string };
const LOG_TEMPLATES: Array<Pick<LogLine, "level" | "msg">> = [
  { level: "INFO", msg: "Feed AlienVault OTX sincronizado. 247 IOCs carregados." },
  { level: "WARN", msg: "Scan de portas detetado origem: 185.220.101.x" },
  { level: "INFO", msg: "DNS query analisada: exemplo.com → 93.184.216.34" },
  { level: "ALERT", msg: "Tentativa de login falhada (3x) IP: 192.168.1.100" },
  { level: "INFO", msg: "SSL cert verificado: cyberstartstudent.lovable.app ✅" },
  { level: "WARN", msg: "Hash suspeito detetado: a3f2b1c4d5e6… → VirusTotal: 3/72" },
  { level: "INFO", msg: "Regra Suricata atualizada: ET SCAN Nmap Scripting Engine" },
  { level: "OK", msg: "Backup verificado. Integridade: SHA256 OK" },
  { level: "INFO", msg: "OSINT scan completo. 127 subdomínios mapeados." },
];
function fmtTs(d = new Date()) {
  return d.toISOString().replace("T", " ").slice(0, 19);
}

/* --------- Page --------- */
export default function SOCDashboardPage() {
  const { t, lang } = useLang();
  const [now, setNow] = useState<string>(fmtTs());
  useEffect(() => {
    document.title = "SOC Analyst Dashboard — CyberStart";
    const i = window.setInterval(() => setNow(fmtTs()), 1000);
    return () => window.clearInterval(i);
  }, []);

  return (
    <div className="max-w-[1400px] mx-auto space-y-4" style={{ minHeight: 480 }}>
      {/* Terminal header */}
      <header className="rounded-lg border border-emerald-500/30 bg-[#0a0e1a] px-4 py-3 font-mono text-sm" style={{ minHeight: 64 }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />◉ LIVE
          </span>
          <span className="text-cyan-300">SOC Analyst Dashboard</span>
          <span className="text-muted-foreground">|</span>
          <time className="text-foreground/80" dateTime={now}>{now}</time>
          <span className="text-muted-foreground">|</span>
          <span className="text-emerald-300">{t("Status: Operacional", "Status: Operational")}</span>
        </div>
      </header>

      {/* 4 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <ThreatIntelCard lang={lang} />
        <InvestigationToolsCard lang={lang} />
        <NetworkDefenseCard lang={lang} />
        <QuickScriptsCard />
      </div>

      <LiveActivityLog lang={lang} />

      <p className="text-[11px] text-muted-foreground italic">
        {t(
          "Aviso educativo: todos os dados são gerados localmente. Não substitui um SOC real, ferramentas oficiais nem aconselhamento jurídico. Usa apenas em sistemas autorizados.",
          "Educational notice: all data is generated locally. Does not replace a real SOC, official tools or legal advice. Use only on authorised systems.",
        )}
      </p>
    </div>
  );
}

/* --------- Reusable terminal card --------- */
function TermCard({ title, children, accent = "emerald", toolKey }: { title: string; children: React.ReactNode; accent?: "emerald" | "cyan"; toolKey?: string }) {
  const ring = accent === "cyan" ? "border-cyan-500/40" : "border-emerald-500/30";
  return (
    <section className={`rounded-lg border ${ring} bg-[#0a0e1a] p-3 font-mono text-[13px] flex flex-col`} style={{ minHeight: 420 }}>
      <header className="border-b border-border/40 pb-2 mb-2 flex items-center justify-between gap-2">
        <span className="text-cyan-300 truncate">{title}</span>
        {toolKey && <ToolExplainer toolKey={toolKey} />}
      </header>
      <div className="flex-1 min-h-0 space-y-2">{children}</div>
    </section>
  );
}

/* --------- Column 1 --------- */
function ThreatIntelCard({ lang }: { lang: "pt" | "en" }) {
  return (
    <TermCard title="> THREAT_INTELLIGENCE.exe" toolKey="soc-threat-intel">
      <div className="text-[11px] text-emerald-400">↑ 247 {lang === "pt" ? "novas ameaças nas últimas 24h" : "new threats in the last 24h"}</div>
      <ul className="space-y-1.5">
        {FEEDS.map((f) => (
          <li key={f.url} className="flex items-start gap-1.5">
            <a href={f.url} target="_blank" rel="noopener noreferrer"
              className="group flex-1 min-w-0 flex items-start gap-2 rounded px-1.5 py-1 hover:bg-cyan-500/10 transition-colors">
              <span className={`mt-1 h-2 w-2 rounded-full ${SEV_DOT[f.sev].replace("text-", "bg-")}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-cyan-200 truncate">{f.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border ${
                    f.live ? "border-emerald-500/40 text-emerald-300 animate-pulse" : "border-border/60 text-muted-foreground"
                  }`}>{f.live ? "LIVE FEED" : "DATABASE"}</span>
                  <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </div>
                <div className="text-[11px] text-muted-foreground truncate">{lang === "pt" ? f.descPt : f.descEn}</div>
              </div>
            </a>
            {FEED_EXPLANATIONS[f.name] && (
              <div className="shrink-0 mt-0.5">
                <ToolExplainer toolKey={`soc-feed-${f.name}`} explanation={FEED_EXPLANATIONS[f.name]} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </TermCard>
  );
}

/* --------- Column 2 --------- */
function InvestigationToolsCard({ lang }: { lang: "pt" | "en" }) {
  const labels: Record<string, string> = lang === "pt"
    ? { files: "Ficheiros / URLs / IPs", dns: "Email & DNS", ssl: "SSL & Web", breach: "Breach & OSINT" }
    : { files: "Files / URLs / IPs", dns: "Email & DNS", ssl: "SSL & Web", breach: "Breach & OSINT" };

  return (
    <TermCard title="> INVESTIGATION_TOOLS.exe" accent="cyan" toolKey="soc-investigation-tools">
      {TOOLS.map((g) => (
        <div key={g.cat}>
          <div className={`text-[11px] uppercase tracking-wider ${g.color} mb-1`}>{labels[g.cat]}</div>
          <div className="grid grid-cols-2 gap-1.5">
            {g.items.map((it) => (
              <div key={it.u} className="flex items-stretch gap-1">
                <a href={it.u} target="_blank" rel="noopener noreferrer"
                  className="flex-1 min-w-0 text-[12px] px-2 py-1.5 rounded border border-border/60 hover:border-cyan-400/70 hover:bg-cyan-500/5 transition-colors flex items-center justify-between gap-1">
                  <span className="truncate">{it.n}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
                </a>
                {INVESTIGATION_EXPLANATIONS[it.n] && (
                  <div className="shrink-0 self-center">
                    <ToolExplainer toolKey={`soc-tool-${it.n}`} explanation={INVESTIGATION_EXPLANATIONS[it.n]} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </TermCard>
  );
}

/* --------- Column 3 --------- */
function NetworkDefenseCard({ lang }: { lang: "pt" | "en" }) {
  const [open, setOpen] = useState<string | null>(null);
  const riskBadge: Record<Risk, string> = {
    critical: "border-red-500/40 text-red-400",
    high: "border-orange-500/40 text-orange-300",
    medium: "border-yellow-500/40 text-yellow-300",
  };
  return (
    <TermCard title="> NETWORK_DEFENSE_PROTOCOLS.exe" toolKey="soc-network-defense">
      <ul className="space-y-1">
        {PROTOCOLS.map((p) => {
          const isOpen = open === p.name;
          return (
            <li key={p.name}>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setOpen(isOpen ? null : p.name)}
                  className="flex-1 flex items-center gap-2 rounded px-2 py-1.5 hover:bg-emerald-500/10 transition-colors text-left"
                  aria-expanded={isOpen}>
                  <span className="text-cyan-200 flex-1 truncate">{p.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border ${riskBadge[p.risk]}`}>{p.risk.toUpperCase()}</span>
                  <span className="text-[10px] text-emerald-400">{lang === "pt" ? "MONITORIZADO ✅" : "MONITORED ✅"}</span>
                  <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {PROTOCOL_EXPLANATIONS[p.name] && (
                  <ToolExplainer toolKey={`soc-proto-${p.name}`} explanation={PROTOCOL_EXPLANATIONS[p.name]} />
                )}
              </div>
              {isOpen && (
                <div className="ml-3 border-l border-border/50 pl-3 py-1.5 space-y-1 text-[12px]">
                  {p.lines.map((l) => <div key={l} className="text-muted-foreground">↳ {l}</div>)}
                  {p.cmd && (
                    <pre className="mt-1 rounded bg-black/60 border border-border/40 px-2 py-1.5 text-emerald-300 overflow-x-auto"><code>{p.cmd}</code></pre>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </TermCard>
  );
}

/* --------- Column 4 --------- */
function QuickScriptsCard() {
  const [tab, setTab] = useState<"bash" | "python" | "powershell">("bash");
  const copy = useCallback((txt: string) => {
    navigator.clipboard.writeText(txt).then(() => toast.success("Copiado")).catch(() => toast.error("Falha ao copiar"));
  }, []);
  return (
    <TermCard title="> QUICK_SCRIPTS.exe" accent="cyan" toolKey="soc-quick-scripts">
      <div className="flex gap-1 mb-2">
        {(["bash", "python", "powershell"] as const).map((k) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`text-[11px] px-2 py-1 rounded border ${tab === k ? "border-cyan-400 text-cyan-300 bg-cyan-500/10" : "border-border/50 text-muted-foreground hover:text-foreground"}`}>
            {k}
          </button>
        ))}
      </div>
      <div className="space-y-2 overflow-y-auto max-h-[360px] pr-1">
        {SCRIPTS[tab].map((s, i) => (
          <div key={i} className="rounded border border-border/40 bg-black/60">
            <div className="flex items-center justify-between px-2 py-1 border-b border-border/30 text-[10px] text-muted-foreground gap-1">
              <span className="truncate flex-1">{s.c}</span>
              <div className="flex items-center gap-1 shrink-0">
                {SCRIPT_EXPLANATIONS[s.k] && (
                  <ToolExplainer toolKey={`soc-script-${tab}-${i}`} explanation={SCRIPT_EXPLANATIONS[s.k]} />
                )}
                <button type="button" onClick={() => copy(s.k)} className="hover:text-cyan-300 inline-flex items-center gap-1 px-1" aria-label="Copiar">
                  <Clipboard className="h-3 w-3" />
                </button>
              </div>
            </div>
            <pre className="px-2 py-1.5 text-emerald-300 text-[11.5px] overflow-x-auto"><code>{s.k}</code></pre>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-amber-300 inline-flex items-center gap-1 mt-1">
        <AlertTriangle className="h-3 w-3" /> Usar apenas em sistemas autorizados
      </p>
    </TermCard>
  );
}

/* --------- Live activity log --------- */
function LiveActivityLog({ lang }: { lang: "pt" | "en" }) {
  const [logs, setLogs] = useState<LogLine[]>([
    { id: 0, ts: fmtTs(), level: "INFO", msg: lang === "pt" ? "Sistema iniciado. Monitorização ativa." : "System started. Monitoring active." },
  ]);
  const [paused, setPaused] = useState(false);
  const counter = useRef(1);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const i = window.setInterval(() => {
      const tpl = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      setLogs((prev) => {
        const next = [...prev, { id: counter.current++, ts: fmtTs(), ...tpl }];
        return next.length > 50 ? next.slice(next.length - 50) : next;
      });
    }, 3000);
    return () => window.clearInterval(i);
  }, [paused]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; });
  }, [logs]);

  const colorOf = (l: LogLine["level"]) => ({
    INFO: "text-cyan-400", WARN: "text-yellow-400", ALERT: "text-red-500 animate-pulse", OK: "text-emerald-400",
  }[l]);

  return (
    <section className="rounded-lg border border-emerald-500/30 bg-[#0a0e1a] p-3 font-mono text-[12px]" style={{ minHeight: 280 }}>
      <header className="flex items-center justify-between mb-2 gap-2 flex-wrap">
        <span className="text-cyan-300">&gt; LIVE_ACTIVITY_MONITOR.log</span>
        <div className="flex items-center gap-2">
          <ToolExplainer toolKey="soc-activity-log" />
          <button type="button" onClick={() => setPaused((p) => !p)}
            className="text-[11px] px-2 py-1 rounded border border-border/60 hover:border-cyan-400/70 inline-flex items-center gap-1"
            aria-pressed={paused}>
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? (lang === "pt" ? "Retomar" : "Resume") : (lang === "pt" ? "Pausar" : "Pause")}
          </button>
          <button type="button" onClick={() => setLogs([])}
            className="text-[11px] px-2 py-1 rounded border border-border/60 hover:border-red-400/70 inline-flex items-center gap-1">
            <Trash2 className="h-3 w-3" />{lang === "pt" ? "Limpar" : "Clear"}
          </button>
        </div>
      </header>
      <div ref={boxRef} className="bg-black rounded h-[260px] overflow-y-auto p-2 text-[12px] leading-relaxed" role="log" aria-live="polite" aria-atomic="false">
        {logs.map((l) => (
          <div key={l.id} className="whitespace-pre-wrap">
            <span className="text-muted-foreground">[{l.ts}]</span>{" "}
            <span className={colorOf(l.level)}>{l.level.padEnd(5)}</span>
            <span className="text-emerald-200"> - {l.msg}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-amber-300 inline-flex items-center gap-1">
        <Activity className="h-3 w-3" /> {lang === "pt"
          ? "⚠️ Simulação educativa — dados gerados localmente"
          : "⚠️ Educational simulation — data generated locally"}
      </p>
    </section>
  );
}
