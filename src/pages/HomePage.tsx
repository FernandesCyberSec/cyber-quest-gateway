import { useLang } from "@/contexts/LanguageContext";
import { Shield, BookOpen, Terminal, Code, Laptop, GraduationCap, Wifi } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  { icon: BookOpen, path: "/legislacao", titlePt: "Legislação", titleEn: "Legislation", descPt: "NIS2, DORA, ISO 27001 e mais", descEn: "NIS2, DORA, ISO 27001 and more", color: "text-primary" },
  { icon: Shield, path: "/siem", titlePt: "Ferramentas SIEM", titleEn: "SIEM Tools", descPt: "Splunk, Wazuh, QRadar e mais", descEn: "Splunk, Wazuh, QRadar and more", color: "text-cyber-blue" },
  { icon: Code, path: "/programacao", titlePt: "Linguagens de Programação", titleEn: "Programming Languages", descPt: "Python, SQL, Rust, Bash e mais", descEn: "Python, SQL, Rust, Bash and more", color: "text-cyber-purple" },
  { icon: Terminal, path: "/ferramentas", titlePt: "Ferramentas de Segurança", titleEn: "Security Tools", descPt: "Nmap, Wireshark, Burp Suite e mais", descEn: "Nmap, Wireshark, Burp Suite and more", color: "text-warning" },
  { icon: Laptop, path: "/kali-parrot", titlePt: "Kali Linux & Parrot OS", titleEn: "Kali Linux & Parrot OS", descPt: "Instalação, ferramentas e uso diário", descEn: "Installation, tools and daily use", color: "text-primary" },
  { icon: Wifi, path: "/redes", titlePt: "Segurança de Redes", titleEn: "Network Security", descPt: "Redes, protocolos e segurança", descEn: "Networks, protocols and security", color: "text-cyber-blue" },
  { icon: GraduationCap, path: "/cursos", titlePt: "Cursos Gratuitos", titleEn: "Free Courses", descPt: "CISCO, Google, Microsoft, CNCS", descEn: "CISCO, Google, Microsoft, CNCS", color: "text-primary" },
];

export default function HomePage() {
  const { t } = useLang();
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-mono font-bold mb-3">
          <span className="text-gradient-cyber">CyberStart</span>{" "}
          <span className="text-foreground">GRC</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          {t(
            "Plataforma de apoio para estudantes e profissionais que se estão a iniciar no mundo da cibersegurança, com foco em Governance, Risk & Compliance. Conteúdo adaptado para quem tem experiência zero na área — ideal para quem está a dar os primeiros passos.",
            "Support platform for students and professionals starting their journey in cybersecurity, with focus on Governance, Risk & Compliance. Content adapted for those with zero experience — ideal for beginners taking their first steps."
          )}
        </p>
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

      <div className="mt-10 rounded-lg border border-border bg-card p-6">
        <h2 className="font-mono font-semibold text-foreground mb-3">{t("Sobre esta plataforma", "About this platform")}</h2>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>{t(
            "Esta plataforma foi criada para apoiar estudantes e profissionais que se estão a iniciar no mundo da cibersegurança com foco em GRC (Governance, Risk & Compliance). O conteúdo é especialmente dirigido a quem tem experiência zero na área e pretende construir bases sólidas.",
            "This platform was created to support students and professionals starting their journey in cybersecurity with focus on GRC (Governance, Risk & Compliance). Content is especially aimed at those with zero experience who want to build solid foundations."
          )}</p>
          <p>{t(
            "Inclui legislação europeia e portuguesa relevante, ferramentas SIEM, linguagens de programação, distribuições Linux de segurança, segurança de redes e cursos gratuitos de entidades reconhecidas como CISCO, Google, Microsoft e CNCS.",
            "Includes relevant European and Portuguese legislation, SIEM tools, programming languages, security Linux distributions, network security and free courses from recognized entities like CISCO, Google, Microsoft and CNCS."
          )}</p>
        </div>
      </div>
    </div>
  );
}
