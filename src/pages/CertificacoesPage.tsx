import { useLang } from "@/contexts/LanguageContext";
import { Award, ExternalLink } from "lucide-react";

type Cert = { name: string; issuer: string; url: string; pt: string; en: string; level: "Foundational" | "Associate" | "Professional" | "Expert" };

const CERTS: Cert[] = [
  { name: "CompTIA Security+", issuer: "CompTIA", url: "https://www.comptia.org/certifications/security", level: "Associate",
    pt: "Fundação para SOC analyst, vulnerabilidades, IR e compliance.",
    en: "Foundation for SOC analyst, vulnerabilities, IR and compliance." },
  { name: "CompTIA CySA+", issuer: "CompTIA", url: "https://www.comptia.org/certifications/cybersecurity-analyst", level: "Associate",
    pt: "Análise comportamental, threat hunting e SIEM operacional.",
    en: "Behavioral analytics, threat hunting and operational SIEM." },
  { name: "CompTIA PenTest+", issuer: "CompTIA", url: "https://www.comptia.org/certifications/pentest", level: "Associate",
    pt: "Pentest hands-on alinhado com PTES.", en: "Hands-on pentesting aligned with PTES." },
  { name: "Google Cybersecurity", issuer: "Google · Coursera", url: "https://www.coursera.org/professional-certificates/google-cybersecurity", level: "Foundational",
    pt: "Programa intensivo SOC L1 — gratuito com financial aid.", en: "SOC L1 intensive program — free via financial aid." },
  { name: "Microsoft SC-200", issuer: "Microsoft", url: "https://learn.microsoft.com/credentials/certifications/security-operations-analyst/", level: "Associate",
    pt: "Security Operations Analyst — Defender XDR + Sentinel.", en: "Security Operations Analyst — Defender XDR + Sentinel." },
  { name: "(ISC)² CC", issuer: "(ISC)²", url: "https://www.isc2.org/certifications/cc", level: "Foundational",
    pt: "Certified in Cybersecurity — gratuito via 1M Cert program.", en: "Certified in Cybersecurity — free via 1M Cert program." },
  { name: "Blue Team Level 1 (BTL1)", issuer: "Security Blue Team", url: "https://securityblue.team/why-btl1/", level: "Associate",
    pt: "Defensiva prática: phishing, IR, threat intel, log analysis.", en: "Practical defensive: phishing, IR, threat intel, log analysis." },
  { name: "eJPT", issuer: "INE / eLearnSecurity", url: "https://security.ine.com/certifications/ejpt-certification/", level: "Foundational",
    pt: "Junior Penetration Tester — exame prático.", en: "Junior Penetration Tester — practical exam." },
  { name: "ISO 27001 Lead Implementer", issuer: "PECB", url: "https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001/iso-iec-27001-lead-implementer", level: "Professional",
    pt: "GRC: implementação de SGSI segundo ISO 27001:2022.", en: "GRC: ISMS implementation per ISO 27001:2022." },
  { name: "ISO 27001 Lead Auditor", issuer: "PECB", url: "https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001/iso-iec-27001-lead-auditor", level: "Professional",
    pt: "Auditoria de SGSI segundo ISO 27001:2022 e ISO 19011.", en: "ISMS auditing per ISO 27001:2022 and ISO 19011." },
  { name: "NIS 2 Directive Lead Implementer", issuer: "PECB", url: "https://pecb.com/en/education-and-certification-for-individuals/nis-2-directive/nis-2-directive-lead-implementer", level: "Professional",
    pt: "Implementação de conformidade com a Diretiva (UE) 2022/2555 — governance, Art. 21 e notificação de incidentes.",
    en: "Implementing compliance with Directive (EU) 2022/2555 — governance, Art. 21 and incident notification." },
  { name: "ITIL 5 Foundation", issuer: "PeopleCert", url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154", level: "Foundational",
    pt: "Fundamentos de ITSM em ambientes habilitados por IA (ITIL 5).", en: "ITSM fundamentals in AI-enabled environments (ITIL 5)." },
  { name: "Microsoft SC-900", issuer: "Microsoft", url: "https://learn.microsoft.com/credentials/certifications/security-compliance-and-identity-fundamentals/", level: "Foundational",
    pt: "Fundamentos de segurança, compliance e identidade Microsoft.", en: "Microsoft security, compliance and identity fundamentals." },
];

const LEVEL_COLOR: Record<Cert["level"], string> = {
  Foundational: "border-emerald-500/40 text-emerald-300 bg-emerald-500/5",
  Associate: "border-sky-500/40 text-sky-300 bg-sky-500/5",
  Professional: "border-violet-500/40 text-violet-300 bg-violet-500/5",
  Expert: "border-amber-500/40 text-amber-300 bg-amber-500/5",
};

export default function CertificacoesPage() {
  const { t, lang, pick } = useLang();
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.2em] text-primary mb-2">{t("Recursos", "Resources", "Ressources")}</div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("Certificações", "Certifications", "Certifications")}</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "Roadmap de certificações para entrar e progredir em cibersegurança — defensivo, ofensivo e GRC.",
            "Certification roadmap to enter and progress in cybersecurity — defensive, offensive and GRC.",
          )}
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-border/60 bg-card/60 p-4 hover:border-primary/40 transition-colors"
            style={{ minHeight: 160 }}
          >
            <div className="flex items-center justify-between mb-2" style={{ minHeight: 22 }}>
              <span className={`inline-flex items-center rounded border px-1.5 text-[10px] font-mono ${LEVEL_COLOR[c.level]}`} style={{ height: 18 }}>
                {c.level}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <Award className="h-4 w-4 text-primary shrink-0" />
              <h2 className="text-sm font-semibold text-foreground">{c.name}</h2>
            </div>
            <div className="text-[11px] font-mono text-muted-foreground mb-2">{c.issuer}</div>
            <p className="text-[12px] text-muted-foreground leading-relaxed">{pick(c.pt, c.en)}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
