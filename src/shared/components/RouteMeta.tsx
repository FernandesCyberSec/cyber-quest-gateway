import { useLocation, matchPath } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const SITE = "https://cyberprostudent.life";

interface MetaDef {
  title: string;
  description: string;
  /** English title/description used on the /en URL prefix. */
  titleEn?: string;
  descriptionEn?: string;
  /** Optional JSON-LD payload(s) for the route. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  ogType?: string;
}

/**
 * Per-route meta lookup. Keys are react-router path patterns; the first
 * matching entry wins. Keep titles ≤ 60 chars and descriptions 50–160 chars.
 */
const ROUTE_META: Array<[string, MetaDef]> = [
  ["/projetos/cybershield-dfir", {
    title: "CyberShield DFIR — Deteção e triagem educativa",
    description: "Conhece o CyberShield DFIR: toolkit Linux e Windows, regras Sigma, simulador de deteção, integração Wazuh, instalação e quiz gratuito sem registo.",
  }],
  ["/gestao-risco/cyber-risk-assessment", {
    title: "Cyber Risk Assessment — Matriz de Risco e ALE",
    description: "Aprende a avaliar riscos de cibersegurança: ISO 27005, NIST 800-30, FAIR, matriz 5×5, calculadora ALE, caso prático e quiz gratuito sem login.",
  }],
  ["/gestao-risco/cyber-risk-management", {
    title: "Cyber Risk Management — Tratamento e Governação",
    description: "Estuda gestão de risco, ISO 31000, NIS2 e NIST CSF 2.0, com estratégias de tratamento, registo editável, exportação CSV e quiz sem login.",
  }],
  ["/", {
    title: "CyberPro Student — Cibersegurança para estudantes",
    description: "Plataforma gratuita de estudo de cibersegurança: legislação, SIEM, OSINT, GRC, redes, ferramentas, cursos e certificações.",
    titleEn: "CyberPro Student — Cybersecurity study platform",
    descriptionEn: "Free cybersecurity study platform: law and compliance, SIEM, OSINT, GRC, networking, tools, courses and certifications.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "CyberPro Student",
      "url": SITE + "/",
      "isPartOf": { "@id": SITE + "/#website" },
    },
  }],
  ["/legislacao", {
    title: "Legislação de Cibersegurança — GDPR, NIS2, DORA, ISO 27001",
    description: "Resumos práticos de RGPD, NIS2, DORA, ISO 27001/27013, NIST CSF e quadros legais para estudantes e profissionais de cibersegurança.",
    titleEn: "Cybersecurity Law — GDPR, NIS2, DORA, ISO 27001",
    descriptionEn: "Practical summaries of GDPR, NIS2, DORA, ISO 27001/27013, NIST CSF and legal frameworks for cybersecurity students and professionals.",
  }],
  ["/siem", {
    title: "SIEM — Splunk, Wazuh, Elastic, QRadar, OSSEC",
    description: "Centros de estudo SIEM/XDR: Splunk, Wazuh, Elastic Security, QRadar, OSSEC, OpenXDR. Exemplos, queries, regras e arquitectura.",
    titleEn: "SIEM — Splunk, Wazuh, Elastic, QRadar, OSSEC",
    descriptionEn: "SIEM/XDR study centres: Splunk, Wazuh, Elastic Security, QRadar, OSSEC, OpenXDR. Examples, queries, rules and architecture.",
  }],
  ["/wazuh", {
    title: "Wazuh — Instalação, Agentes, Regras e Dashboards",
    description: "Separador completo de Wazuh: instalação all-in-one, agentes Linux/Windows, FIM, SCA, regras em local_rules.xml, Active Response, dashboards e checklist de laboratório.",
    titleEn: "Wazuh — Install, Agents, Rules and Dashboards",
    descriptionEn: "Complete Wazuh section: all-in-one install, Linux/Windows agents, FIM, SCA, local_rules.xml rules, Active Response, dashboards and lab checklist.",
  }],
  ["/wazuh/instalacao", {
    title: "Instalar Wazuh — Stack all-in-one e agentes",
    description: "Passo-a-passo para instalar o Wazuh manager, indexer e dashboard, registar agentes Linux e Windows e ingerir syslog sem agente.",
    titleEn: "Install Wazuh — all-in-one stack and agents",
    descriptionEn: "Step-by-step install of the Wazuh manager, indexer and dashboard, registering Linux and Windows agents and agentless syslog ingestion.",
  }],
  ["/wazuh/dashboards", {
    title: "Dashboards Wazuh e fluxo de alertas",
    description: "Dashboards nativos do Wazuh (Threat Hunting, FIM, SCA, Vulnerabilities, MITRE ATT&CK) e o caminho completo de um alerta até à triagem.",
    titleEn: "Wazuh dashboards and alert flow",
    descriptionEn: "Native Wazuh dashboards (Threat Hunting, FIM, SCA, Vulnerabilities, MITRE ATT&CK) and the full path of an alert through to triage.",
  }],
  ["/wazuh/regras", {
    title: "Regras Wazuh — decoders, níveis e Active Response",
    description: "Como escrever regras em local_rules.xml, validar com wazuh-logtest, afinar falsos positivos e acionar Active Response.",
    titleEn: "Wazuh rules — decoders, levels and Active Response",
    descriptionEn: "How to write rules in local_rules.xml, validate with wazuh-logtest, tune false positives and trigger Active Response.",
  }],
  ["/wazuh/checklist", {
    title: "Checklist de integração do Wazuh no laboratório",
    description: "Checklist guiada para integrar o Wazuh na VLAN 10 com agentes, incluindo critérios de validação por cada passo.",
    titleEn: "Wazuh lab integration checklist",
    descriptionEn: "Guided checklist to integrate Wazuh on VLAN 10 with agents, including validation criteria for every step.",
  }],
  ["/wazuh/estudo", {
    title: "Estudar Wazuh — Flashcards e Quiz",
    description: "Flashcards e quiz sobre arquitetura, portas, módulos, regras e Active Response do Wazuh para consolidar o estudo.",
    titleEn: "Study Wazuh — Flashcards and Quiz",
    descriptionEn: "Flashcards and quiz on Wazuh architecture, ports, modules, rules and Active Response to consolidate your study.",
  }],
  ["/programacao", {
    title: "Programação para Cibersegurança — Python, Bash, PowerShell, Go",
    description: "Recursos de programação focados em segurança: Python, Bash, PowerShell, SQL, Go e Rust com exemplos para SOC, blue e red team.",
    titleEn: "Programming for Cybersecurity — Python, Bash, PowerShell, Go",
    descriptionEn: "Security-focused programming resources: Python, Bash, PowerShell, SQL, Go and Rust with examples for SOC, blue and red team.",
  }],
  ["/ferramentas", {
    title: "Catálogo de Ferramentas de Cibersegurança",
    description: "Catálogo pesquisável de ferramentas de pentest, blue team, OSINT, SIEM e GRC com explicação do que fazem e como usar.",
    titleEn: "Cybersecurity Tools Catalogue",
    descriptionEn: "Searchable catalogue of pentest, blue team, OSINT, SIEM and GRC tools explaining what they do and how to use them.",
  }],
  ["/ferramentas-gratuitas", {
    title: "Ferramentas Gratuitas de Cibersegurança",
    description: "Lista curada de ferramentas gratuitas e open-source de cibersegurança organizadas por categoria: pentest, OSINT, SIEM, forense.",
    titleEn: "Free Cybersecurity Tools",
    descriptionEn: "Curated list of free and open-source cybersecurity tools organised by category: pentest, OSINT, SIEM, forensics.",
  }],
  ["/kali-parrot", {
    title: "Kali Linux e Parrot OS — Guia de Distros para Pentest",
    description: "Guia comparativo de Kali Linux e Parrot OS: instalação, ferramentas pré-instaladas, casos de uso e dicas de hardening para labs.",
    titleEn: "Kali Linux and Parrot OS — Pentest Distro Guide",
    descriptionEn: "Comparative guide to Kali Linux and Parrot OS: install, preinstalled tooling, use cases and hardening tips for labs.",
  }],
  ["/redes", {
    title: "Redes para Cibersegurança — VLANs, Subnetting, Port Security",
    description: "Fundamentos de redes para segurança: VLANs, subnetting, port security, comandos CLI Cisco/Linux e hardening de switches e routers.",
    titleEn: "Networking for Cybersecurity — VLANs, Subnetting, Port Security",
    descriptionEn: "Networking fundamentals for security: VLANs, subnetting, port security, Cisco/Linux CLI commands and switch and router hardening.",
  }],
  ["/windows-server", {
    title: "Windows Server — AD, DNS, DHCP, IIS, GPO numa pequena rede",
    description: "Guia prático para montar uma pequena rede Windows Server: Active Directory, OUs, utilizadores, DNS, DHCP, IIS, GPOs, File Server com PowerShell.",
    titleEn: "Windows Server — AD, DNS, DHCP, IIS, GPO in a small network",
    descriptionEn: "Hands-on guide to building a small Windows Server network: Active Directory, OUs, users, DNS, DHCP, IIS, GPOs and File Server with PowerShell.",
  }],
  ["/cursos", {
    title: "Cursos Gratuitos de Cibersegurança",
    description: "Cursos gratuitos e planos de estudo de cibersegurança em PT e EN: fundamentos, blue team, red team, GRC, OSINT e SIEM.",
    titleEn: "Free Cybersecurity Courses",
    descriptionEn: "Free cybersecurity courses and study plans in PT and EN: fundamentals, blue team, red team, GRC, OSINT and SIEM.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Cursos gratuitos de cibersegurança",
      "url": SITE + "/cursos",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Course",
            "name": "Fundamentos de Cibersegurança",
            "description": "Redes, sistemas operativos, criptografia e higiene de segurança para iniciantes.",
            "url": SITE + "/cursos",
            "inLanguage": "pt-PT",
            "provider": { "@type": "Organization", "name": "CyberPro Student", "url": SITE + "/" },
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Course",
            "name": "Blue Team e SOC — SIEM, deteção e resposta",
            "description": "Wazuh, Splunk, Elastic, triagem de alertas, MITRE ATT&CK e resposta a incidentes.",
            "url": SITE + "/siem",
            "inLanguage": "pt-PT",
            "provider": { "@type": "Organization", "name": "CyberPro Student", "url": SITE + "/" },
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Course",
            "name": "GRC — ISO 27001, NIS2 e IEC 62443",
            "description": "Governança, risco e conformidade com auditoria, gestão de risco e NIS2 Lead Implementer.",
            "url": SITE + "/grc",
            "inLanguage": "pt-PT",
            "provider": { "@type": "Organization", "name": "CyberPro Student", "url": SITE + "/" },
          },
        },
      ],
    },
  }],
  ["/certificacoes", {
    title: "Certificações de Cibersegurança — CompTIA, ISC2, ISACA, OffSec",
    description: "Roadmap de certificações: Security+, CySA+, CISSP, CISM, CISA, OSCP, eJPT, CEH. Custos, requisitos e ordem recomendada.",
    titleEn: "Cybersecurity Certifications — CompTIA, ISC2, ISACA, OffSec",
    descriptionEn: "Certification roadmap: Security+, CySA+, CISSP, CISM, CISA, OSCP, eJPT, CEH. Costs, requirements and recommended order.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Certificações de cibersegurança",
      "url": SITE + "/certificacoes",
    },
  }],
  ["/osint", {
    title: "OSINT — Inteligência de Fontes Abertas",
    description: "Estudo prático de OSINT: DNS/WHOIS, Shodan, SSL, breach data, redes sociais, dorks, MITRE ATT&CK e relatórios executivos.",
    titleEn: "OSINT — Open Source Intelligence",
    descriptionEn: "Hands-on OSINT study: DNS/WHOIS, Shodan, SSL, breach data, social networks, dorks, MITRE ATT&CK and executive reporting.",
  }],
  ["/grc", {
    title: "GRC — Governance, Risk and Compliance",
    description: "GRC para cibersegurança: ISO 27001, NIST CSF, NIS2, IEC 62443, RGPD/GDPR, gestão de risco, BIA, DRP e auditoria.",
    titleEn: "GRC — Governance, Risk and Compliance",
    descriptionEn: "GRC for cybersecurity: ISO 27001, NIST CSF, NIS2, IEC 62443, GDPR, risk management, BIA, DRP and auditing.",
  }],
  ["/kordelio", {
    title: "Kordelio — Assistente IA de Cibersegurança",
    description: "Kordelio é um assistente IA gratuito que responde a dúvidas de cibersegurança e explica ferramentas, conceitos e legislação.",
    titleEn: "Kordelio — AI Cybersecurity Assistant",
    descriptionEn: "Kordelio is a free AI assistant that answers cybersecurity questions and explains tools, concepts and legislation.",
  }],
  ["/soc", {
    title: "SOC Dashboard — Operações de Segurança Simuladas",
    description: "Dashboard SOC com KPIs, triagem de alertas e workflow simulado para estudantes praticarem operações de Security Operations Center.",
    titleEn: "SOC Dashboard — Simulated Security Operations",
    descriptionEn: "SOC dashboard with KPIs, alert triage and a simulated workflow so students can practise Security Operations Center work.",
  }],
  ["/install", {
    title: "Instalar CyberPro Student como App (PWA)",
    description: "Como instalar o CyberPro Student como aplicação no teu telemóvel ou computador (PWA) — funciona offline e arranca mais rápido.",
    titleEn: "Install CyberPro Student as an App (PWA)",
    descriptionEn: "How to install CyberPro Student as an app on your phone or computer (PWA) — works offline and starts faster.",
  }],
  ["/portfolio", {
    title: "Portfolio Security Operations — Demos Práticas",
    description: "Demonstrações práticas de Security Operations: EDR, SIEM, vulnerability management, threat hunting, detection engineering e mais.",
    titleEn: "Security Operations Portfolio — Hands-on Demos",
    descriptionEn: "Hands-on Security Operations demos: EDR, SIEM, vulnerability management, threat hunting, detection engineering and more.",
  }],
  ["/grc-center", {
    title: "GRC Center — Hub de Governance, Risk and Compliance",
    description: "Hub central de GRC com módulos para ISO 27001, NIST, NIS2, RGPD, IEC 62443, risk register, matriz de risco e threat modeling.",
    titleEn: "GRC Center — Governance, Risk and Compliance Hub",
    descriptionEn: "Central GRC hub with modules for ISO 27001, NIST, NIS2, GDPR, IEC 62443, risk register, risk matrix and threat modeling.",
  }],
  ["/osint-center", {
    title: "OSINT Center — Hub de Open Source Intelligence",
    description: "Hub OSINT com módulos para DNS, subdomínios, Shodan, certificados SSL, ASN/BGP, redes sociais, email, breach data e MITRE ATT&CK.",
    titleEn: "OSINT Center — Open Source Intelligence Hub",
    descriptionEn: "OSINT hub with modules for DNS, subdomains, Shodan, SSL certificates, ASN/BGP, social networks, email, breach data and MITRE ATT&CK.",
  }],
];

/** Sets per-route <title>, description, canonical, hreflang, og:* and JSON-LD. */
export function RouteMeta() {
  const { pathname } = useLocation();
  // /en/... is the English URL prefix; PT lives at the bare path.
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const ptPath = isEn ? pathname.replace(/^\/en/, "") || "/" : pathname;
  const match = ROUTE_META.find(([pattern]) =>
    matchPath({ path: pattern, end: true }, ptPath),
  );

  const pattern = match ? match[0] : ptPath;
  const canonicalPath = pattern === "/" ? "/" : pattern;
  const ptUrl = `${SITE}${canonicalPath}`;
  const enUrl = `${SITE}/en${canonicalPath === "/" ? "" : canonicalPath}`;
  const url = isEn ? enUrl : ptUrl;

  const alternates = (
    <>
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="pt-PT" href={ptUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={ptUrl} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={isEn ? "en" : "pt_PT"} />
    </>
  );

  // Fall back to the static head in index.html for routes we haven't catalogued.
  if (!match) {
    return <Helmet>{alternates}</Helmet>;
  }

  const meta = match[1];
  const title = (isEn && meta.titleEn) || meta.title;
  const description = (isEn && meta.descriptionEn) || meta.description;
  return (
    <Helmet>
      <html lang={isEn ? "en" : "pt-PT"} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {alternates}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={meta.ogType ?? "website"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {meta.jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(meta.jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
