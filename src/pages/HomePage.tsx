import { useLang } from "@/contexts/LanguageContext";
import { Shield, BookOpen, Terminal, Code, Laptop, GraduationCap, Wifi, Search, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  { icon: BookOpen, path: "/legislacao", titlePt: "Legislação", titleEn: "Legislation", descPt: "NIS2, DORA, ISO 27001 e mais", descEn: "NIS2, DORA, ISO 27001 and more", color: "text-primary" },
  { icon: Shield, path: "/siem", titlePt: "EDR, XDR, SIEM, SOAR", titleEn: "EDR, XDR, SIEM, SOAR", descPt: "Splunk, Wazuh, CrowdStrike e mais", descEn: "Splunk, Wazuh, CrowdStrike and more", color: "text-cyber-blue" },
  { icon: Code, path: "/programacao", titlePt: "Linguagens de Programação", titleEn: "Programming Languages", descPt: "Python, SQL, Rust, Bash e mais", descEn: "Python, SQL, Rust, Bash and more", color: "text-cyber-purple" },
  { icon: Terminal, path: "/ferramentas", titlePt: "Ferramentas de Segurança", titleEn: "Security Tools", descPt: "Nmap, Wireshark, Burp Suite e mais", descEn: "Nmap, Wireshark, Burp Suite and more", color: "text-warning" },
  { icon: Laptop, path: "/kali-parrot", titlePt: "Kali Linux & Parrot OS", titleEn: "Kali Linux & Parrot OS", descPt: "Instalação, ferramentas e uso diário", descEn: "Installation, tools and daily use", color: "text-primary" },
  { icon: Wifi, path: "/redes", titlePt: "Segurança de Redes", titleEn: "Network Security", descPt: "Redes, protocolos e segurança", descEn: "Networks, protocols and security", color: "text-cyber-blue" },
  { icon: Search, path: "/osint", titlePt: "OSINT", titleEn: "OSINT", descPt: "Maltego, Shodan, theHarvester e mais", descEn: "Maltego, Shodan, theHarvester and more", color: "text-warning" },
  { icon: ClipboardCheck, path: "/grc", titlePt: "GRC", titleEn: "GRC", descPt: "Governance, Risk & Compliance", descEn: "Governance, Risk & Compliance", color: "text-cyber-purple" },
  { icon: GraduationCap, path: "/cursos", titlePt: "Cursos Gratuitos", titleEn: "Free Courses", descPt: "CISCO, Google, Microsoft, CNCS", descEn: "CISCO, Google, Microsoft, CNCS", color: "text-primary" },
];

export default function HomePage() {
  const { t } = useLang();
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-mono font-bold mb-3">
          <span className="text-gradient-cyber">CyberStart</span>{" "}
          <span className="text-foreground">Student</span>
        </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.path}
            to={s.path}
            className="group rounded-lg border border-border bg-card p-5 hover:border-primary/40 hover:glow-green transition-all"
          >
            <s.icon className={`h-8 w-8 mb-3 ${s.color} group-hover:scale-110 transition-transform`} />
            <h2 className="font-mono font-semibold text-foreground mb-1">{t(s.titlePt, s.titleEn)}</h2>
            <p className="text-sm text-muted-foreground">{t(s.descPt, s.descEn)}</p>
          </Link>
        ))}
      </div>

    </div>
  );
}
