export type LocalizedText = {
  pt: string;
  en: string;
};

export type MethodologyPhase = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ResearchTool = {
  name: string;
  utility: LocalizedText;
};

export type ResearchCategory = {
  title: LocalizedText;
  summary: LocalizedText;
  techniques: LocalizedText[];
  tools: ResearchTool[];
};

export const methodologyPhases: MethodologyPhase[] = [
  {
    title: { pt: "Planeamento", en: "Planning" },
    description: {
      pt: "Define o objetivo da investigação, o âmbito legal, os indicadores a recolher e os critérios de priorização de risco.",
      en: "Define the investigation objective, legal scope, collection indicators, and risk prioritization criteria.",
    },
  },
  {
    title: { pt: "Recolha", en: "Collection" },
    description: {
      pt: "Executa recolha passiva e ativa controlada, documentando fontes, data/hora, consultas, hashes e cadeia de custódia técnica.",
      en: "Perform controlled passive and active collection while documenting sources, timestamps, queries, hashes, and technical chain of custody.",
    },
  },
  {
    title: { pt: "Processamento", en: "Processing" },
    description: {
      pt: "Normaliza artefactos, elimina duplicados, correlaciona IOC/IOA e prepara a evidência para análise estruturada.",
      en: "Normalize artifacts, remove duplicates, correlate IOC/IOA data, and prepare evidence for structured analysis.",
    },
  },
  {
    title: { pt: "Análise", en: "Analysis" },
    description: {
      pt: "Valida hipóteses, cruza entidades, avalia confiança das fontes e mede impacto operacional, reputacional e regulatório.",
      en: "Validate hypotheses, pivot across entities, assess source confidence, and measure operational, reputational, and regulatory impact.",
    },
  },
  {
    title: { pt: "Disseminação", en: "Dissemination" },
    description: {
      pt: "Entrega conclusões acionáveis com contexto, limitações, classificação do risco e recomendações alinhadas com GRC.",
      en: "Deliver actionable findings with context, limitations, risk classification, and GRC-aligned recommendations.",
    },
  },
];

export const researchCategories: ResearchCategory[] = [
  {
    title: { pt: "Infraestrutura Digital", en: "Digital Infrastructure" },
    summary: {
      pt: "Mapeia superfície de ataque, ativos expostos e dependências técnicas através de DNS, TLS, ASN, subdomínios e serviços publicados.",
      en: "Maps the attack surface, exposed assets, and technical dependencies through DNS, TLS, ASN, subdomains, and published services.",
    },
    techniques: [
      {
        pt: "Enumeração de subdomínios, resolução DNS histórica e correlação com certificados TLS para identificar ativos esquecidos.",
        en: "Enumerate subdomains, review historical DNS, and correlate TLS certificates to identify forgotten assets.",
      },
      {
        pt: "Pivotagem por IP, ASN, favicon, banner e tecnologia para validar exposição pública e priorizar risco técnico.",
        en: "Pivot by IP, ASN, favicon, banner, and technology stack to validate public exposure and prioritize technical risk.",
      },
      {
        pt: "Shodan/Censys podem ser usados como fontes de enriquecimento para portas expostas e fingerprints de serviços.",
        en: "Shodan/Censys can be used as enrichment sources for exposed ports and service fingerprints.",
      },
    ],
    tools: [
      {
        name: "Amass",
        utility: {
          pt: "Descoberta e enumeração avançada de subdomínios, ASN, relações DNS e grafos de infraestrutura.",
          en: "Advanced discovery and enumeration of subdomains, ASN data, DNS relationships, and infrastructure graphs.",
        },
      },
      {
        name: "subfinder",
        utility: {
          pt: "Recolha rápida de subdomínios a partir de múltiplas fontes passivas com baixo ruído.",
          en: "Fast low-noise subdomain gathering from multiple passive sources.",
        },
      },
      {
        name: "httpx",
        utility: {
          pt: "Validação de hosts vivos, fingerprinting HTTP/TLS e identificação rápida de serviços web ativos.",
          en: "Validate live hosts, fingerprint HTTP/TLS, and quickly identify active web services.",
        },
      },
    ],
  },
  {
    title: { pt: "Identidade e SOCMINT", en: "Identity and SOCMINT" },
    summary: {
      pt: "Correla identidades digitais, usernames, emails e pegada social para confirmar exposição, fraude ou impersonation.",
      en: "Correlates digital identities, usernames, emails, and social footprint to confirm exposure, fraud, or impersonation.",
    },
    techniques: [
      {
        pt: "Pivotagem de username para plataformas públicas, marketplaces, fóruns e perfis profissionais.",
        en: "Pivot usernames across public platforms, marketplaces, forums, and professional profiles.",
      },
      {
        pt: "Validação cruzada de email, aliases, avatars, bios e padrões temporais de publicação.",
        en: "Cross-validate email, aliases, avatars, bios, and posting time patterns.",
      },
      {
        pt: "Análise de confiança da fonte para separar identidade confirmada de homónimos ou perfis falsos.",
        en: "Apply source confidence analysis to separate confirmed identities from homonyms or fake profiles.",
      },
    ],
    tools: [
      {
        name: "Sherlock",
        utility: {
          pt: "Pesquisa usernames em centenas de plataformas para identificar presença digital pública.",
          en: "Search usernames across hundreds of platforms to identify public digital presence.",
        },
      },
      {
        name: "Maigret",
        utility: {
          pt: "Enumeração detalhada de perfis sociais com foco em validação e redução de falsos positivos.",
          en: "Detailed social profile enumeration with a focus on validation and false-positive reduction.",
        },
      },
      {
        name: "Holehe",
        utility: {
          pt: "Verifica em que serviços um email está registado, útil para exposição de contas e inteligência de identidade.",
          en: "Checks which services an email is registered with, useful for account exposure and identity intelligence.",
        },
      },
    ],
  },
  {
    title: { pt: "Dark Web e Leaks", en: "Dark Web and Leaks" },
    summary: {
      pt: "Procura credenciais expostas, segredos em repositórios e indicadores de comprometimento publicados por terceiros.",
      en: "Searches for exposed credentials, secrets in repositories, and compromise indicators published by third parties.",
    },
    techniques: [
      {
        pt: "Pesquisa controlada de emails, domínios e chaves em fontes públicas, dumps e paste sites com evidência preservada.",
        en: "Conduct controlled searches for emails, domains, and keys across public sources, dumps, and paste sites while preserving evidence.",
      },
      {
        pt: "GitHub Dorking para tokens, ficheiros .env, credenciais hardcoded e artefactos CI/CD expostos.",
        en: "Use GitHub Dorking for tokens, .env files, hardcoded credentials, and exposed CI/CD artifacts.",
      },
      {
        pt: "Classificação por criticidade, data da exposição e capacidade de reutilização operacional da credencial.",
        en: "Classify findings by severity, exposure date, and operational reusability of the credential.",
      },
    ],
    tools: [
      {
        name: "h8mail",
        utility: {
          pt: "Correlaciona emails com exposições públicas e dumps conhecidos para análise de comprometimento.",
          en: "Correlates emails with public exposures and known dumps for compromise analysis.",
        },
      },
      {
        name: "trufflehog",
        utility: {
          pt: "Deteta segredos e credenciais expostas em repositórios, histórico Git e artefactos públicos.",
          en: "Detects exposed secrets and credentials in repositories, Git history, and public artifacts.",
        },
      },
      {
        name: "GitGraber",
        utility: {
          pt: "Automatiza GitHub Dorking e triagem inicial de dados sensíveis expostos em código público.",
          en: "Automates GitHub Dorking and initial triage of sensitive data exposed in public code.",
        },
      },
    ],
  },
  {
    title: { pt: "Geolocalização e Metadados", en: "Geolocation and Metadata" },
    summary: {
      pt: "Extrai metadados técnicos, valida coordenadas e contextualiza ficheiros multimédia ou documentos com rigor forense.",
      en: "Extracts technical metadata, validates coordinates, and contextualizes media files or documents with forensic rigor.",
    },
    techniques: [
      {
        pt: "Extração de EXIF, XMP e metadados documentais para identificar autor, software, timezone e histórico de edição.",
        en: "Extract EXIF, XMP, and document metadata to identify author, software, timezone, and edit history.",
      },
      {
        pt: "Validação de coordenadas geográficas, altitude, direção de captura e consistência temporal do ficheiro.",
        en: "Validate geographic coordinates, altitude, capture direction, and file time consistency.",
      },
      {
        pt: "Preservação do original, hashing e documentação da cadeia de análise para admissibilidade técnica.",
        en: "Preserve the original, hash evidence, and document the analysis chain for technical admissibility.",
      },
    ],
    tools: [
      {
        name: "ExifTool",
        utility: {
          pt: "Ferramenta de referência para extração e validação de metadados em imagem, vídeo e documentos.",
          en: "Reference tool for extracting and validating metadata from images, videos, and documents.",
        },
      },
      {
        name: "mat2",
        utility: {
          pt: "Identifica e remove metadados residuais de ficheiros, útil para auditoria e OPSEC defensiva.",
          en: "Identifies and removes residual file metadata, useful for auditing and defensive OPSEC.",
        },
      },
      {
        name: "QGIS",
        utility: {
          pt: "Permite validar coordenadas, camadas cartográficas e contexto espacial de forma reprodutível.",
          en: "Allows reproducible validation of coordinates, map layers, and spatial context.",
        },
      },
    ],
  },
];

export const opsecPractices: LocalizedText[] = [
  {
    pt: "Usa VPN fiável, perfis de navegador segregados e máquinas virtuais isoladas para reduzir atribuição e contaminação de sessão.",
    en: "Use a trusted VPN, segregated browser profiles, and isolated virtual machines to reduce attribution and session contamination.",
  },
  {
    pt: "Mantém contas sock puppet separadas de identidades reais, com histórico plausível e sem reutilização de credenciais.",
    en: "Keep sock puppet accounts separate from real identities, with plausible history and no credential reuse.",
  },
  {
    pt: "Regista hashes, capturas, URLs, timestamps e contexto de recolha para preservar prova técnica e auditabilidade.",
    en: "Record hashes, screenshots, URLs, timestamps, and collection context to preserve technical evidence and auditability.",
  },
  {
    pt: "Aplica minimização de dados, necessidade de saber e revisão legal/compliance antes de qualquer recolha intrusiva ou sensível.",
    en: "Apply data minimization, need-to-know, and legal/compliance review before any intrusive or sensitive collection.",
  },
];

export const referenceSources = [
  {
    label: "OSINT Framework",
    href: "https://osintframework.com",
    description: {
      pt: "Mapa de fontes e ferramentas para pivotagem estruturada em investigações OSINT.",
      en: "A map of sources and tools for structured pivoting in OSINT investigations.",
    },
  },
  {
    label: "SANS",
    href: "https://www.sans.org",
    description: {
      pt: "Boas práticas operacionais para recolha, análise, reporting e proteção do analista.",
      en: "Operational best practices for collection, analysis, reporting, and analyst protection.",
    },
  },
  {
    label: "NIST SP 800-86",
    href: "https://csrc.nist.gov/publications/detail/sp/800-86/final",
    description: {
      pt: "Guia de integração de técnicas forenses em resposta a incidentes e preservação de evidência.",
      en: "Guide for integrating forensic techniques into incident response and evidence preservation.",
    },
  },
  {
    label: "ISO/IEC 27037",
    href: "https://www.iso.org/standard/44381.html",
    description: {
      pt: "Referência para identificação, recolha, aquisição e preservação de evidência digital.",
      en: "Reference for the identification, collection, acquisition, and preservation of digital evidence.",
    },
  },
];