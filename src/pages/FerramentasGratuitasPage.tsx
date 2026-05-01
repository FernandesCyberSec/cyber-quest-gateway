import { useLang } from "@/contexts/LanguageContext";
import { Wrench, ExternalLink } from "lucide-react";

type Tool = { name: string; url: string; pt: string; en: string; tag: string };

const TOOLS: Tool[] = [
  { name: "Wireshark", url: "https://www.wireshark.org/", tag: "Network",
    pt: "Análise de tráfego e protocolos.", en: "Traffic and protocol analysis." },
  { name: "Nmap", url: "https://nmap.org/", tag: "Recon",
    pt: "Scanner de portas e serviços.", en: "Port and service scanner." },
  { name: "Burp Suite Community", url: "https://portswigger.net/burp/communitydownload", tag: "Web",
    pt: "Proxy de interceção para web pentest.", en: "Intercept proxy for web pentest." },
  { name: "OWASP ZAP", url: "https://www.zaproxy.org/", tag: "Web",
    pt: "Scanner DAST open-source.", en: "Open-source DAST scanner." },
  { name: "Wazuh", url: "https://wazuh.com/", tag: "SIEM/EDR",
    pt: "SIEM + XDR open-source.", en: "Open-source SIEM + XDR." },
  { name: "Suricata", url: "https://suricata.io/", tag: "IDS/IPS",
    pt: "Network IDS/IPS de alto desempenho.", en: "High-performance network IDS/IPS." },
  { name: "Security Onion", url: "https://securityonionsolutions.com/", tag: "SOC",
    pt: "Distro completa para SOC e NSM.", en: "Full distro for SOC and NSM." },
  { name: "MISP", url: "https://www.misp-project.org/", tag: "Threat Intel",
    pt: "Plataforma de partilha de IOCs.", en: "IOC sharing platform." },
  { name: "TheHive + Cortex", url: "https://thehive-project.org/", tag: "SOAR",
    pt: "Case management e automação SOC.", en: "Case management and SOC automation." },
  { name: "Autopsy", url: "https://www.autopsy.com/", tag: "Forensics",
    pt: "Forense digital open-source.", en: "Open-source digital forensics." },
  { name: "Volatility 3", url: "https://www.volatilityfoundation.org/", tag: "Forensics",
    pt: "Análise de memória RAM.", en: "RAM memory analysis." },
  { name: "Maltego CE", url: "https://www.maltego.com/ce-registration/", tag: "OSINT",
    pt: "Investigação por grafos.", en: "Graph-based investigation." },
  { name: "TheHarvester", url: "https://github.com/laramies/theHarvester", tag: "OSINT",
    pt: "Recolha de emails, subdomínios, hosts.", en: "Email, subdomain, host harvesting." },
  { name: "SpiderFoot", url: "https://www.spiderfoot.net/", tag: "OSINT",
    pt: "Automação OSINT com 200+ módulos.", en: "OSINT automation with 200+ modules." },
  { name: "Metasploit Framework", url: "https://www.metasploit.com/", tag: "Pentest",
    pt: "Framework de exploração mais usada.", en: "Most-used exploitation framework." },
  { name: "Hashcat", url: "https://hashcat.net/hashcat/", tag: "Cracking",
    pt: "Recuperação de passwords GPU.", en: "GPU password recovery." },
];

export default function FerramentasGratuitasPage() {
  const { t, lang } = useLang();
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.2em] text-primary mb-2">{t("Recursos", "Resources", "Ressources")}</div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("Ferramentas Gratuitas", "Free Tools", "Outils Gratuits")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "Catálogo curado de ferramentas open-source ou gratuitas usadas em SOC, pentest, OSINT e forense.",
            "Curated catalog of open-source or free tools used in SOC, pentest, OSINT and forensics.",
          )}
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-border/60 bg-card/60 p-4 hover:border-primary/40 transition-colors"
            style={{ minHeight: 130 }}
          >
            <div className="flex items-center justify-between mb-2" style={{ minHeight: 22 }}>
              <span className="inline-flex items-center rounded border border-primary/30 bg-primary/5 px-1.5 text-[10px] font-mono text-primary" style={{ height: 18 }}>
                {tool.tag}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <Wrench className="h-4 w-4 text-primary shrink-0" />
              <h2 className="text-sm font-semibold text-foreground">{tool.name}</h2>
            </div>
            <p className="text-[12px] text-muted-foreground leading-relaxed">{lang === "pt" ? tool.pt : tool.en}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
