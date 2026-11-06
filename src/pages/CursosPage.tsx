import { useLang } from "@/contexts/LanguageContext";
import { ExternalLink } from "lucide-react";
import { freeResources } from "./cyber-risk/riskAssessment";

const courseCategories = [
  {
    titlePt: "Cyber Risk — Recursos gratuitos de estudo",
    titleEn: "Cyber Risk — Free study resources",
    color: "text-primary",
    courses: freeResources.map(([name, desc, url]) => ({ namePt: name, nameEn: name, descPt: desc, descEn: desc, url })),
  },
  {
    titlePt: "Cisco Networking Academy",
    titleEn: "Cisco Networking Academy",
    color: "text-cyber-blue",
    courses: [
      { namePt: "Introduction to Cybersecurity", nameEn: "Introduction to Cybersecurity", url: "https://www.netacad.com/courses/cybersecurity/introduction-cybersecurity", descPt: "Curso introdutório gratuito. Excelente ponto de partida.", descEn: "Free introductory course. Excellent starting point." },
      { namePt: "Cybersecurity Essentials", nameEn: "Cybersecurity Essentials", url: "https://www.netacad.com/courses/cybersecurity", descPt: "Fundamentos de segurança, criptografia e defesa de redes.", descEn: "Security fundamentals, cryptography and network defense." },
      { namePt: "Networking Essentials", nameEn: "Networking Essentials", url: "https://www.netacad.com/courses/networking", descPt: "Fundamentos de redes — essencial para cibersegurança.", descEn: "Networking fundamentals — essential for cybersecurity." },
    ],
  },
  {
    titlePt: "Google",
    titleEn: "Google",
    color: "text-primary",
    courses: [
      { namePt: "Google Cybersecurity Certificate", nameEn: "Google Cybersecurity Certificate", url: "https://www.coursera.org/professional-certificates/google-cybersecurity", descPt: "Certificado profissional completo. Gratuito com trial do Coursera.", descEn: "Complete professional certificate. Free with Coursera trial." },
      { namePt: "Google IT Support Certificate", nameEn: "Google IT Support Certificate", url: "https://www.coursera.org/professional-certificates/google-it-support", descPt: "Base sólida em suporte TI. Bom complemento.", descEn: "Solid IT support foundation. Good complement." },
    ],
  },
  {
    titlePt: "Microsoft",
    titleEn: "Microsoft",
    color: "text-cyber-blue",
    courses: [
      { namePt: "SC-900: Security, Compliance, and Identity Fundamentals", nameEn: "SC-900: Security, Compliance, and Identity Fundamentals", url: "https://learn.microsoft.com/en-us/training/paths/describe-concepts-of-security-compliance-identity/", descPt: "Fundamentos de segurança e compliance da Microsoft. Gratuito no Microsoft Learn.", descEn: "Microsoft security and compliance fundamentals. Free on Microsoft Learn." },
      { namePt: "AZ-500: Azure Security Technologies", nameEn: "AZ-500: Azure Security Technologies", url: "https://learn.microsoft.com/en-us/training/paths/manage-identity-access/", descPt: "Segurança em cloud Azure. Material de estudo gratuito.", descEn: "Azure cloud security. Free study material." },
    ],
  },
  {
    titlePt: "CNCS (Centro Nacional de Cibersegurança)",
    titleEn: "CNCS (National Cybersecurity Centre)",
    color: "text-primary",
    courses: [
      { namePt: "Cidadão Ciberseguro", nameEn: "Cyber Safe Citizen", url: "https://www.cncs.gov.pt/pt/cursos/", descPt: "Curso gratuito de sensibilização para cibersegurança.", descEn: "Free cybersecurity awareness course." },
      { namePt: "Quadro Nacional de Referência para a Cibersegurança", nameEn: "National Cybersecurity Reference Framework", url: "https://www.cncs.gov.pt/pt/framework/", descPt: "Framework português baseado no NIST CSF.", descEn: "Portuguese framework based on NIST CSF." },
    ],
  },
  {
    titlePt: "GRC — Governance, Risk & Compliance",
    titleEn: "GRC — Governance, Risk & Compliance",
    color: "text-cyber-blue",
    courses: [
      { namePt: "OCEG GRC Fundamentals (gratuito)", nameEn: "OCEG GRC Fundamentals (free)", url: "https://www.oceg.org/certifications/grc-fundamentals/", descPt: "Curso gratuito de fundamentos de GRC pela OCEG.", descEn: "Free GRC fundamentals course by OCEG." },
      { namePt: "Coursera — Introduction to GRC", nameEn: "Coursera — Introduction to GRC", url: "https://www.coursera.org/learn/governance-risk-compliance", descPt: "Introdução a Governance, Risk e Compliance. Gratuito com trial.", descEn: "Introduction to Governance, Risk and Compliance. Free with trial." },
      { namePt: "SimpleRisk Academy", nameEn: "SimpleRisk Academy", url: "https://www.simplerisk.com/academy", descPt: "Formação gratuita na ferramenta open-source SimpleRisk.", descEn: "Free training on the open-source SimpleRisk tool." },
    ],
  },
  {
    titlePt: "OSINT — Open Source Intelligence",
    titleEn: "OSINT — Open Source Intelligence",
    color: "text-primary",
    courses: [
      { namePt: "OSINT Framework — Recursos", nameEn: "OSINT Framework — Resources", url: "https://osintframework.com", descPt: "Coleção organizada de ferramentas e recursos OSINT gratuitos.", descEn: "Organized collection of free OSINT tools and resources." },
      { namePt: "Trace Labs OSINT Training", nameEn: "Trace Labs OSINT Training", url: "https://www.tracelabs.org/initiatives/search-party", descPt: "Formação OSINT prática e gratuita com missões reais.", descEn: "Free hands-on OSINT training with real missions." },
      { namePt: "Google Dorking & Advanced Search", nameEn: "Google Dorking & Advanced Search", url: "https://www.sans.org/blog/google-mining-for-gold/", descPt: "Técnicas avançadas de pesquisa para OSINT pelo SANS.", descEn: "Advanced search techniques for OSINT by SANS." },
      { namePt: "Bellingcat Online Investigation Toolkit", nameEn: "Bellingcat Online Investigation Toolkit", url: "https://docs.google.com/spreadsheets/d/18rtqh8EG2q1xBo2cLNyhIDuK9jrPGwYr9DI2UncoqJQ/edit", descPt: "Toolkit de investigação online mantido pela Bellingcat.", descEn: "Online investigation toolkit maintained by Bellingcat." },
    ],
  },
  {
    titlePt: "ISO 27001 & Normas de Segurança",
    titleEn: "ISO 27001 & Security Standards",
    color: "text-cyber-blue",
    courses: [
      { namePt: "Advisera — ISO 27001 Foundations (gratuito)", nameEn: "Advisera — ISO 27001 Foundations (free)", url: "https://advisera.com/27001academy/iso-27001-foundations-course/", descPt: "Curso gratuito de fundamentos da ISO 27001.", descEn: "Free ISO 27001 foundations course." },
      { namePt: "IT Governance — ISO 27001 Overview", nameEn: "IT Governance — ISO 27001 Overview", url: "https://www.itgovernance.co.uk/iso27001", descPt: "Recursos gratuitos e guias sobre a norma ISO 27001.", descEn: "Free resources and guides on the ISO 27001 standard." },
    ],
  },
  {
    titlePt: "NIS2 & Legislação Europeia",
    titleEn: "NIS2 & European Legislation",
    color: "text-primary",
    courses: [
      { namePt: "ENISA — NIS2 Directive Resources", nameEn: "ENISA — NIS2 Directive Resources", url: "https://www.enisa.europa.eu/topics/nis-directive", descPt: "Recursos oficiais da ENISA sobre a diretiva NIS2.", descEn: "Official ENISA resources on the NIS2 directive." },
      { namePt: "European Commission — NIS2 Overview", nameEn: "European Commission — NIS2 Overview", url: "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive", descPt: "Visão geral oficial da Comissão Europeia sobre NIS2.", descEn: "Official European Commission overview on NIS2." },
    ],
  },
  {
    titlePt: "NIST Cybersecurity Framework",
    titleEn: "NIST Cybersecurity Framework",
    color: "text-cyber-blue",
    courses: [
      { namePt: "NIST CSF 2.0 — Documentação Oficial", nameEn: "NIST CSF 2.0 — Official Documentation", url: "https://www.nist.gov/cyberframework", descPt: "Documentação oficial e gratuita do NIST CSF 2.0.", descEn: "Official and free NIST CSF 2.0 documentation." },
      { namePt: "NIST Learning — Cybersecurity", nameEn: "NIST Learning — Cybersecurity", url: "https://www.nist.gov/cybersecurity", descPt: "Recursos de aprendizagem gratuitos do NIST.", descEn: "Free learning resources from NIST." },
    ],
  },
  {
    titlePt: "Python para Cibersegurança",
    titleEn: "Python for Cybersecurity",
    color: "text-primary",
    courses: [
      { namePt: "Python.org — Tutorial Oficial", nameEn: "Python.org — Official Tutorial", url: "https://docs.python.org/3/tutorial/", descPt: "Tutorial oficial gratuito de Python.", descEn: "Free official Python tutorial." },
      { namePt: "Automate the Boring Stuff with Python", nameEn: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com", descPt: "Livro online gratuito. Excelente para automação e scripting.", descEn: "Free online book. Excellent for automation and scripting." },
      { namePt: "Codecademy — Learn Python 3 (gratuito)", nameEn: "Codecademy — Learn Python 3 (free)", url: "https://www.codecademy.com/learn/learn-python-3", descPt: "Curso interativo gratuito de Python.", descEn: "Free interactive Python course." },
    ],
  },
  {
    titlePt: "SQL",
    titleEn: "SQL",
    color: "text-cyber-blue",
    courses: [
      { namePt: "W3Schools — SQL Tutorial", nameEn: "W3Schools — SQL Tutorial", url: "https://www.w3schools.com/sql/", descPt: "Tutorial interativo gratuito de SQL.", descEn: "Free interactive SQL tutorial." },
      { namePt: "SQLBolt — Learn SQL", nameEn: "SQLBolt — Learn SQL", url: "https://sqlbolt.com", descPt: "Exercícios interativos gratuitos para aprender SQL.", descEn: "Free interactive exercises to learn SQL." },
      { namePt: "Khan Academy — Intro to SQL", nameEn: "Khan Academy — Intro to SQL", url: "https://www.khanacademy.org/computing/computer-programming/sql", descPt: "Introdução gratuita a SQL pela Khan Academy.", descEn: "Free SQL introduction by Khan Academy." },
    ],
  },
  {
    titlePt: "PowerShell",
    titleEn: "PowerShell",
    color: "text-primary",
    courses: [
      { namePt: "Microsoft Learn — PowerShell", nameEn: "Microsoft Learn — PowerShell", url: "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction", descPt: "Curso oficial gratuito de PowerShell pela Microsoft.", descEn: "Free official PowerShell course by Microsoft." },
      { namePt: "PowerShell 101 (gratuito)", nameEn: "PowerShell 101 (free)", url: "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started", descPt: "Guia completo para iniciantes em PowerShell.", descEn: "Complete beginner's guide to PowerShell." },
    ],
  },
  {
    titlePt: "Linux CLI & Administração",
    titleEn: "Linux CLI & Administration",
    color: "text-cyber-blue",
    courses: [
      { namePt: "Linux Journey", nameEn: "Linux Journey", url: "https://linuxjourney.com", descPt: "Curso interativo gratuito de Linux para iniciantes.", descEn: "Free interactive Linux course for beginners." },
      { namePt: "The Linux Command Line (livro gratuito)", nameEn: "The Linux Command Line (free book)", url: "https://linuxcommand.org/tlcl.php", descPt: "Livro gratuito completo sobre linha de comandos Linux.", descEn: "Free complete book on Linux command line." },
      { namePt: "NDG Linux Essentials — Cisco", nameEn: "NDG Linux Essentials — Cisco", url: "https://www.netacad.com/courses/os-it/ndg-linux-essentials", descPt: "Curso gratuito de fundamentos Linux pela Cisco.", descEn: "Free Linux fundamentals course by Cisco." },
    ],
  },
  {
    titlePt: "Configuração de Redes",
    titleEn: "Network Configuration",
    color: "text-primary",
    courses: [
      { namePt: "Cisco Packet Tracer", nameEn: "Cisco Packet Tracer", url: "https://www.netacad.com/courses/packet-tracer", descPt: "Simulador de redes gratuito da Cisco para praticar configuração.", descEn: "Free Cisco network simulator for configuration practice." },
      { namePt: "GNS3 Academy", nameEn: "GNS3 Academy", url: "https://academy.gns3.com", descPt: "Cursos gratuitos de simulação de redes com GNS3.", descEn: "Free network simulation courses with GNS3." },
      { namePt: "Professor Messer — CompTIA Network+", nameEn: "Professor Messer — CompTIA Network+", url: "https://www.professormesser.com/network-plus/n10-008/n10-008-video/n10-008-training-course/", descPt: "Vídeos gratuitos completos sobre redes e configuração.", descEn: "Free complete videos on networking and configuration." },
    ],
  },
  {
    titlePt: "Outras Plataformas Gratuitas",
    titleEn: "Other Free Platforms",
    color: "text-warning",
    courses: [
      { namePt: "TryHackMe — Introdução à Cibersegurança", nameEn: "TryHackMe — Intro to Cybersecurity", url: "https://tryhackme.com", descPt: "Plataforma gamificada com labs práticos. Muitos rooms gratuitos.", descEn: "Gamified platform with practical labs. Many free rooms." },
      { namePt: "Hack The Box Academy", nameEn: "Hack The Box Academy", url: "https://academy.hackthebox.com", descPt: "Cursos e labs práticos. Vários módulos gratuitos.", descEn: "Courses and practical labs. Several free modules." },
      { namePt: "SANS Cyber Aces", nameEn: "SANS Cyber Aces", url: "https://www.cyberaces.org", descPt: "Cursos gratuitos do SANS Institute.", descEn: "Free courses from SANS Institute." },
      { namePt: "Cybrary", nameEn: "Cybrary", url: "https://www.cybrary.it", descPt: "Plataforma de formação com conteúdo gratuito em cibersegurança.", descEn: "Training platform with free cybersecurity content." },
      { namePt: "OverTheWire — Wargames", nameEn: "OverTheWire — Wargames", url: "https://overthewire.org/wargames/", descPt: "Wargames para aprender segurança e Linux de forma prática.", descEn: "Wargames to learn security and Linux hands-on." },
      { namePt: "OWASP — Open Web Application Security Project", nameEn: "OWASP — Open Web Application Security Project", url: "https://owasp.org", descPt: "Recursos gratuitos sobre segurança de aplicações web. Referência mundial.", descEn: "Free resources on web application security. Global reference." },
    ],
  },
];

export default function CursosPage() {
  const { t } = useLang();
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Cursos Gratuitos", "Free Courses", "Cours Gratuits")}
        </h1>
        <p className="text-muted-foreground">
          {t(
            "Cursos e recursos gratuitos de entidades reconhecidas para desenvolver competências em cibersegurança.",
            "Free courses and resources from recognized entities to develop cybersecurity skills."
          )}
        </p>
      </div>

      <div className="space-y-6">
        {courseCategories.map((cat) => (
          <div key={cat.titlePt} className="rounded-lg border border-border bg-card p-5">
            <h3 className={`font-mono font-semibold text-lg mb-4 ${cat.color}`}>{t(cat.titlePt, cat.titleEn)}</h3>
            <div className="space-y-3">
              {cat.courses.map((course) => (
                <a
                  key={course.url}
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-md border border-border bg-secondary/50 p-4 hover:border-primary/40 hover:bg-secondary transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                        {t(course.namePt, course.nameEn)}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">{t(course.descPt, course.descEn)}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
