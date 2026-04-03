import { useLang } from "@/contexts/LanguageContext";
import { Shield, BookOpen, Terminal, Code, Laptop, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  { icon: BookOpen, path: "/legislacao", titlePt: "Legislação", titleEn: "Legislation", descPt: "NIS2, DORA, ISO 27001 e mais", descEn: "NIS2, DORA, ISO 27001 and more", color: "text-primary" },
  { icon: Shield, path: "/siem", titlePt: "Ferramentas SIEM", titleEn: "SIEM Tools", descPt: "Splunk, Wazuh, QRadar e mais", descEn: "Splunk, Wazuh, QRadar and more", color: "text-cyber-blue" },
  { icon: Code, path: "/programacao", titlePt: "Linguagens de Programação", titleEn: "Programming Languages", descPt: "Python, SQL, Rust, Bash e mais", descEn: "Python, SQL, Rust, Bash and more", color: "text-cyber-purple" },
  { icon: Terminal, path: "/ferramentas", titlePt: "Ferramentas de Segurança", titleEn: "Security Tools", descPt: "Nmap, Wireshark, Burp Suite e mais", descEn: "Nmap, Wireshark, Burp Suite and more", color: "text-warning" },
  { icon: Laptop, path: "/kali-parrot", titlePt: "Kali Linux & Parrot OS", titleEn: "Kali Linux & Parrot OS", descPt: "Instalação, ferramentas e uso diário", descEn: "Installation, tools and daily use", color: "text-primary" },
  { icon: GraduationCap, path: "/cursos", titlePt: "Cursos Gratuitos", titleEn: "Free Courses", descPt: "CISCO, Google, Microsoft, CNCS", descEn: "CISCO, Google, Microsoft, CNCS", color: "text-cyber-blue" },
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
            "Plataforma de apoio para profissionais de cibersegurança em início de carreira com foco em Governance, Risk & Compliance. Conteúdo adaptado ao nível CET 5.",
            "Support platform for cybersecurity professionals starting their career with focus on Governance, Risk & Compliance. Content adapted to EQF Level 5."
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
            "Esta plataforma foi criada para apoiar quem está a iniciar uma carreira em cibersegurança com foco em GRC (Governance, Risk & Compliance). O conteúdo é especialmente dirigido a profissionais com formação CET nível 5 e experiência zero na área.",
            "This platform was created to support those starting a career in cybersecurity with focus on GRC (Governance, Risk & Compliance). Content is especially aimed at professionals with EQF Level 5 training and zero experience."
          )}</p>
          <p>{t(
            "Inclui legislação europeia e portuguesa relevante, ferramentas SIEM, linguagens de programação, distribuições Linux de segurança e cursos gratuitos de entidades reconhecidas.",
            "Includes relevant European and Portuguese legislation, SIEM tools, programming languages, security Linux distributions and free courses from recognized entities."
          )}</p>
        </div>
      </div>
    </div>
  );
}
