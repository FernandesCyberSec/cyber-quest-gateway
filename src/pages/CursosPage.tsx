import { useLang } from "@/contexts/LanguageContext";
import { ExternalLink } from "lucide-react";

const courseCategories = [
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
          {t("Cursos Gratuitos", "Free Courses")}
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
