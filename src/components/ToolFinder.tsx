import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

type Entry = { name: string; route: string; areaPt: string; areaEn: string; aliases?: string[] };

const INDEX: Entry[] = [
  // Pentest / Tools
  { name: "Nmap", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools" },
  { name: "Wireshark", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools" },
  { name: "Burp Suite", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["burpsuite", "burp"] },
  { name: "Metasploit", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["msfconsole"] },
  { name: "Hashcat", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["john"] },
  // SIEM / EDR / XDR
  { name: "Splunk", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "Wazuh", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "CrowdStrike", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["falcon"] },
  { name: "Elastic Security", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["elastic", "elk"] },
  { name: "Microsoft Defender XDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["defender", "mde"] },
  { name: "Cortex XDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["palo alto"] },
  { name: "SentinelOne", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "QRadar", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM", aliases: ["ibm"] },
  { name: "Trend Micro", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "Fidelis", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "OSSEC", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "OpenXDR", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "TheHive", route: "/siem", areaPt: "EDR/XDR/SIEM", areaEn: "EDR/XDR/SIEM" },
  { name: "n8n", route: "/siem", areaPt: "SOAR", areaEn: "SOAR" },
  // OSINT
  { name: "Maltego", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "Shodan", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  { name: "theHarvester", route: "/osint", areaPt: "OSINT", areaEn: "OSINT", aliases: ["harvester"] },
  { name: "Recon-ng", route: "/osint", areaPt: "OSINT", areaEn: "OSINT", aliases: ["reconng"] },
  { name: "SpiderFoot", route: "/osint", areaPt: "OSINT", areaEn: "OSINT" },
  // GRC
  { name: "CISO Assistant", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "DefectDojo", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "Eramba", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "OpenRMF", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  { name: "SimpleRisk", route: "/grc", areaPt: "GRC", areaEn: "GRC" },
  // Programming
  { name: "Bash", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "Python", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "PowerShell", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "Go", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["golang"] },
  { name: "Rust", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  { name: "SQL", route: "/programacao", areaPt: "Programação", areaEn: "Programming" },
  // Networks
  { name: "Cisco IOS", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["cisco", "vlan"] },
  // Distros
  { name: "Kali Linux", route: "/kali-parrot", areaPt: "Distros", areaEn: "Distros", aliases: ["kali"] },
  { name: "Parrot OS", route: "/kali-parrot", areaPt: "Distros", areaEn: "Distros", aliases: ["parrot"] },
  // Centers
  { name: "SOC Dashboard", route: "/soc", areaPt: "Operações", areaEn: "Operations" },
  { name: "Junior Edge", route: "/portfolio/junior-edge", areaPt: "Toolkit", areaEn: "Toolkit" },
  { name: "Smart Cities", route: "/portfolio/smart-cities", areaPt: "Toolkit", areaEn: "Toolkit", aliases: ["iot", "ot", "ics", "modbus", "lorawan", "mqtt", "fiware"] },
  { name: "SecOps Center", route: "/portfolio", areaPt: "Centro", areaEn: "Center" },
  { name: "GRC Center", route: "/grc-center", areaPt: "Centro", areaEn: "Center" },
  { name: "OSINT Center", route: "/osint-center", areaPt: "Centro", areaEn: "Center" },
  { name: "ITSM Center", route: "/itsm-center", areaPt: "Centro", areaEn: "Center" },
  { name: "CVSS Calculator", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["cvss"] },
  { name: "NIST CSF 2.0", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["csf", "nist"] },
  { name: "Phishing Header Analyzer", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["spf", "dkim", "dmarc"] },
  { name: "CISA KEV", route: "/portfolio/junior-edge", areaPt: "Junior Edge", areaEn: "Junior Edge", aliases: ["kev", "cisa"] },
  // Disambiguation: "comandos"
  { name: "Comandos — Linux (Redes)", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "comandos linux", "linux"] },
  { name: "Comandos — Windows (Redes)", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "comandos windows", "windows"] },
  { name: "Comandos — Bash", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["comandos", "bash"] },
  { name: "Comandos — PowerShell", route: "/programacao", areaPt: "Programação", areaEn: "Programming", aliases: ["comandos", "powershell", "ps"] },
  { name: "Comandos — Nmap", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "nmap"] },
  { name: "Comandos — Wireshark", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "wireshark", "tshark"] },
  { name: "Comandos — Metasploit", route: "/ferramentas", areaPt: "Ferramentas", areaEn: "Tools", aliases: ["comandos", "msf", "metasploit"] },
  { name: "Comandos — Cisco IOS", route: "/redes", areaPt: "Redes", areaEn: "Networks", aliases: ["comandos", "cisco", "ios"] },
];

export function ToolFinder() {
  const { t, pick } = useLang();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return INDEX.filter((e) => {
      const hay = [e.name, ...(e.aliases ?? [])].join(" ").toLowerCase();
      return hay.includes(term);
    }).slice(0, 12);
  }, [q]);

  const go = (route: string) => {
    setOpen(false);
    setQ("");
    navigate(route);
  };

  return (
    <div className="relative mb-6">
      <label className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono mb-2">
        {t("Procurar ferramenta", "Find a tool", "Trouver un outil")}
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) go(results[0].route);
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={t(
            "Ex.: Nmap, Splunk, Wazuh, Maltego, CVSS…",
            "e.g.: Nmap, Splunk, Wazuh, Maltego, CVSS…",
            "ex. : Nmap, Splunk, Wazuh, Maltego, CVSS…",
          )}
          className="w-full rounded-xl border border-border/60 bg-card/70 backdrop-blur pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          aria-label={t("Procurar ferramenta", "Find a tool", "Trouver un outil")}
        />
      </div>
      {open && results.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full rounded-xl border border-border/60 bg-popover shadow-lg overflow-hidden">
          {results.map((r) => (
            <li key={r.name + r.route}>
              <button
                type="button"
                onMouseDown={(e) => { e.preventDefault(); go(r.route); }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-accent/10 text-left"
              >
                <span className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{r.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                    {pick(r.areaPt, r.areaEn)}
                  </span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && q.trim().length >= 3 && results.length === 0 && (
        <div className="absolute z-30 mt-1 w-full rounded-xl border border-border/60 bg-popover shadow-lg px-3 py-2 text-sm text-muted-foreground">
          {t("Sem resultados.", "No results.", "Aucun résultat.")}
        </div>
      )}
    </div>
  );
}
