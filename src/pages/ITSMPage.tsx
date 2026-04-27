import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Wrench } from "lucide-react";

interface ItsmTool {
  name: string;
  url: string;
  license: string;
  descPt: string;
  descEn: string;
  highlights: { pt: string; en: string }[];
}

const ITSM_TOOLS: ItsmTool[] = [
  {
    name: "GLPI",
    url: "https://glpi-project.org/",
    license: "GPL v3",
    descPt: "Plataforma open-source de ITSM e gestão de ativos com Service Desk, CMDB, Change e Problem Management. Muito usada em administrações públicas e PMEs.",
    descEn: "Open-source ITSM and asset management platform with Service Desk, CMDB, Change and Problem Management. Widely used in public sector and SMEs.",
    highlights: [
      { pt: "Service Desk completo: tickets, SLAs, escalonamento", en: "Full Service Desk: tickets, SLAs, escalation" },
      { pt: "Inventário/CMDB com plugin FusionInventory", en: "Inventory/CMDB with FusionInventory plugin" },
      { pt: "Plugins para ITIL (Change, Problem, KEDB)", en: "Plugins for ITIL (Change, Problem, KEDB)" },
    ],
  },
  {
    name: "OTRS Community Edition / Znuny",
    url: "https://www.znuny.org/",
    license: "GPL v3 (Znuny fork)",
    descPt: "Sistema clássico de ticketing (Znuny é o fork mantido da OTRS Community). Service Desk maduro, multi-tenant, com fluxos ITIL.",
    descEn: "Classic ticketing system (Znuny is the maintained fork of OTRS Community). Mature multi-tenant Service Desk with ITIL workflows.",
    highlights: [
      { pt: "Filas, SLAs, escalonamento e templates", en: "Queues, SLAs, escalation and templates" },
      { pt: "Integração com email, LDAP, Active Directory", en: "Email, LDAP, Active Directory integration" },
      { pt: "Módulos ITSM (Change, Config, Service Catalog)", en: "ITSM modules (Change, Config, Service Catalog)" },
    ],
  },
  {
    name: "iTop",
    url: "https://www.combodo.com/itop",
    license: "AGPL v3",
    descPt: "ITSM open-source com forte ênfase em CMDB e impact analysis. Excelente para organizações que precisam de modelar relações complexas entre serviços.",
    descEn: "Open-source ITSM with strong focus on CMDB and impact analysis. Excellent for organizations modeling complex service relationships.",
    highlights: [
      { pt: "CMDB modelável com dezenas de tipos de CI", en: "Customizable CMDB with dozens of CI types" },
      { pt: "Impact analysis automática para Changes", en: "Automatic impact analysis for Changes" },
      { pt: "Compliance ITIL: Incident, Problem, Change, Service Request", en: "ITIL compliance: Incident, Problem, Change, Service Request" },
    ],
  },
  {
    name: "Zammad",
    url: "https://zammad.org/",
    license: "AGPL v3",
    descPt: "Help desk moderno baseado em web, com chat, telefonia e integração com canais sociais. UX bastante mais limpa que ferramentas legadas.",
    descEn: "Modern web-based help desk with chat, telephony and social channel integration. Much cleaner UX than legacy tools.",
    highlights: [
      { pt: "Multi-canal: email, chat, Twitter, Facebook, telefone", en: "Multi-channel: email, chat, Twitter, Facebook, phone" },
      { pt: "Knowledge Base integrada", en: "Integrated knowledge base" },
      { pt: "API REST completa, fácil de integrar", en: "Complete REST API, easy to integrate" },
    ],
  },
  {
    name: "OpenProject",
    url: "https://www.openproject.org/",
    license: "GPL v3",
    descPt: "Gestão de projetos e portfólio com módulos de Service Management. Útil para alinhar entrega de projetos TI com pipelines ITIL.",
    descEn: "Project and portfolio management with Service Management modules. Useful to align IT project delivery with ITIL pipelines.",
    highlights: [
      { pt: "Roadmaps, Gantt, Agile/Scrum boards", en: "Roadmaps, Gantt, Agile/Scrum boards" },
      { pt: "Ligação a Changes ITIL e calendário de releases", en: "Linkage to ITIL Changes and release calendars" },
      { pt: "Time tracking e cost reporting", en: "Time tracking and cost reporting" },
    ],
  },
  {
    name: "Snipe-IT",
    url: "https://snipeitapp.com/",
    license: "AGPL v3",
    descPt: "Gestão de ativos de TI focada em hardware, licenças e acessórios. Complementa ferramentas ITSM que carecem de gestão de ativos sólida.",
    descEn: "IT asset management focused on hardware, licenses and accessories. Complements ITSM tools lacking solid asset management.",
    highlights: [
      { pt: "Inventário de hardware, software e consumíveis", en: "Inventory of hardware, software and consumables" },
      { pt: "Check-in/check-out de equipamento por utilizador", en: "Per-user equipment check-in/check-out" },
      { pt: "Alertas de garantia, EOL e renovação de licenças", en: "Warranty, EOL and license renewal alerts" },
    ],
  },
  {
    name: "Request Tracker (RT)",
    url: "https://bestpractical.com/request-tracker",
    license: "GPL v2",
    descPt: "Sistema de ticketing maduro da Best Practical, usado em universidades, ISPs e equipas NOC/SOC. Extremamente flexível em workflows e SLAs.",
    descEn: "Mature ticketing system by Best Practical, used by universities, ISPs and NOC/SOC teams. Extremely flexible workflows and SLAs.",
    highlights: [
      { pt: "Workflows complexos baseados em scripts", en: "Complex script-based workflows" },
      { pt: "Suporte multi-fila com permissões granulares", en: "Multi-queue support with granular permissions" },
      { pt: "Extensão RTIR para resposta a incidentes", en: "RTIR extension for incident response" },
    ],
  },
  {
    name: "osTicket",
    url: "https://osticket.com/",
    license: "GPL v2",
    descPt: "Help desk gratuito e leve, fácil de instalar (PHP/MySQL). Boa porta de entrada para PMEs que vêm do email partilhado.",
    descEn: "Free lightweight help desk, easy to deploy (PHP/MySQL). Great entry point for SMBs migrating from shared inboxes.",
    highlights: [
      { pt: "Filas, departamentos, agentes e SLAs", en: "Queues, departments, agents and SLAs" },
      { pt: "Formulários customizados e auto-resposta", en: "Custom forms and auto-response" },
      { pt: "Versão self-hosted gratuita + cloud paga", en: "Free self-hosted + paid cloud edition" },
    ],
  },
  {
    name: "Spiceworks Cloud Help Desk",
    url: "https://www.spiceworks.com/free-help-desk-software/",
    license: "Freemium (cloud gratuito)",
    descPt: "Help desk em cloud 100% gratuito, financiado por publicidade. Ideal para equipas pequenas que querem começar sem instalar nada.",
    descEn: "100% free ad-supported cloud help desk. Ideal for small teams that want to start without installing anything.",
    highlights: [
      { pt: "Setup em minutos, sem servidor próprio", en: "Setup in minutes, no self-hosting" },
      { pt: "Portal de utilizador e app móvel", en: "End-user portal and mobile app" },
      { pt: "Comunidade Spiceworks com milhares de admins", en: "Spiceworks community with thousands of IT admins" },
    ],
  },
  {
    name: "MantisBT",
    url: "https://www.mantisbt.org/",
    license: "GPL v2",
    descPt: "Bug tracker open-source clássico, frequentemente usado como ticketing simples e gestão de problemas em equipas TI/dev.",
    descEn: "Classic open-source bug tracker, often reused as simple ticketing and problem management for IT/dev teams.",
    highlights: [
      { pt: "Workflow de estados configurável", en: "Configurable state workflow" },
      { pt: "Notificações por email e RSS", en: "Email and RSS notifications" },
      { pt: "Plugins e integração com Git, LDAP", en: "Plugins and integration with Git, LDAP" },
    ],
  },
  {
    name: "Redmine",
    url: "https://www.redmine.org/",
    license: "GPL v2",
    descPt: "Gestão de projetos e issues em Ruby on Rails. Muito usado para sustentar Service Request Management e gestão de Problems em equipas técnicas.",
    descEn: "Ruby on Rails project and issue management. Widely used to support Service Request Management and Problem Management in technical teams.",
    highlights: [
      { pt: "Multi-projeto, Gantt, calendário, time tracking", en: "Multi-project, Gantt, calendar, time tracking" },
      { pt: "Wiki e fóruns por projeto", en: "Per-project wiki and forums" },
      { pt: "Centenas de plugins (CMDB, helpdesk, agile)", en: "Hundreds of plugins (CMDB, helpdesk, agile)" },
    ],
  },
  {
    name: "Ralph (Allegro)",
    url: "https://ralph-ng.readthedocs.io/",
    license: "Apache 2.0",
    descPt: "DCIM e Asset Management open-source criado pela Allegro. Foco em datacenter (racks, redes, hardware) e ciclo de vida de ativos.",
    descEn: "Open-source DCIM and Asset Management built by Allegro. Focus on datacenter (racks, network, hardware) and asset lifecycle.",
    highlights: [
      { pt: "DCIM: racks, networks, IP address management", en: "DCIM: racks, networks, IP address management" },
      { pt: "Gestão de licenças, suportes e contratos", en: "License, support and contract management" },
      { pt: "API REST para integração com CMDB/ITSM", en: "REST API to integrate with CMDB/ITSM" },
    ],
  },
];

const STANDARDS = [
  {
    title: "ISO/IEC 20000-1:2018 — Service Management System",
    url: "https://www.iso.org/standard/70636.html",
    pts: [
      { pt: "Norma certificável para Sistema de Gestão de Serviços (SMS)", en: "Certifiable standard for Service Management System (SMS)" },
      { pt: "Estrutura HLS (Annex SL), harmonizada com ISO 9001 e ISO 27001", en: "HLS structure (Annex SL), harmonized with ISO 9001 and ISO 27001" },
      { pt: "Cobre Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration", en: "Covers Service Level, Capacity, Continuity, Incident, Problem, Change, Release, Configuration" },
      { pt: "Ciclo PDCA: Plan-Do-Check-Act com auditorias internas obrigatórias", en: "PDCA cycle with mandatory internal audits" },
    ],
  },
  {
    title: "ITIL 5 (PeopleCert, 2026) — IT Infrastructure Library",
    url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154",
    pts: [
      { pt: "Evolução do ITIL 4 para gestão de produtos e serviços digitais em ambientes AI-enabled", en: "Evolution of ITIL 4 for managing digital products and services in AI-enabled environments" },
      { pt: "Mantém os 7 princípios orientadores, 4 dimensões e Service Value System (SVS)", en: "Keeps the 7 guiding principles, 4 dimensions and Service Value System (SVS)" },
      { pt: "Reforça value co-creation entre cliente, fornecedores, parceiros e tecnologia (incl. IA)", en: "Reinforces value co-creation between customers, providers, partners and technology (incl. AI)" },
      { pt: "Novos módulos: Foundation (v5), Service (v5) e Transformation (v5)", en: "New modules: Foundation (v5), Service (v5) and Transformation (v5)" },
      { pt: "Foco em resiliência digital, governance, fluxo de valor e melhoria contínua orientada a dados", en: "Focus on digital resilience, governance, value flow and data-driven continual improvement" },
      { pt: "Mapeável diretamente para os processos da ISO/IEC 20000-1:2018", en: "Directly mappable to ISO/IEC 20000-1:2018 processes" },
    ],
  },
  {
    title: "COBIT 2019 — Governance & Management of Enterprise IT",
    url: "https://www.isaca.org/resources/cobit",
    pts: [
      { pt: "Framework da ISACA para governance de TI", en: "ISACA framework for IT governance" },
      { pt: "40 objetivos de governance/management (EDM, APO, BAI, DSS, MEA)", en: "40 governance/management objectives (EDM, APO, BAI, DSS, MEA)" },
      { pt: "Complementa ITIL/ISO 20000 com a dimensão de governance corporativo", en: "Complements ITIL/ISO 20000 with corporate-governance dimension" },
    ],
  },
  {
    title: "FitSM — Lightweight ITSM",
    url: "https://www.fitsm.eu/",
    pts: [
      { pt: "Framework leve e gratuito alinhado com ISO 20000 e ITIL", en: "Lightweight and free framework aligned with ISO 20000 and ITIL" },
      { pt: "Ideal para PMEs, ensino, investigação e e-Infrastructures europeias", en: "Ideal for SMEs, academia, research and European e-Infrastructures" },
      { pt: "Documentos, templates e formação em open-licence", en: "Open-licensed documents, templates and training" },
    ],
  },
  {
    title: "ISO/IEC 27013:2021 — Integração ISO 27001 + ISO 20000",
    url: "https://www.iso.org/standard/78572.html",
    pts: [
      { pt: "Guia oficial para implementar ISO 27001 e ISO 20000-1 em conjunto", en: "Official guide to implementing ISO 27001 and ISO 20000-1 together" },
      { pt: "Reduz duplicação de processos (auditoria, riscos, controlo de mudança)", en: "Reduces process duplication (audit, risks, change control)" },
    ],
  },
];

export default function ITSMPage() {
  const { t, lang } = useLang();
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 ring-2 ring-primary/30 flex items-center justify-center">
            <Wrench className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{t("ITSM — Gestão de Serviços de TI", "ITSM — IT Service Management")}</h1>
            <p className="text-sm text-muted-foreground">
              {t(
                "Ferramentas open-source, normas (ISO 20000), frameworks (ITIL, COBIT, FitSM) e materiais de estudo.",
                "Open-source tools, standards (ISO 20000), frameworks (ITIL, COBIT, FitSM) and study materials.",
              )}
            </p>
          </div>
        </div>
      </header>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="tools">{t("Ferramentas Open-Source", "Open-Source Tools")}</TabsTrigger>
          <TabsTrigger value="standards">{t("Normas & Frameworks", "Standards & Frameworks")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {ITSM_TOOLS.map((tool) => (
              <Card key={tool.name}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{tool.name}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{tool.license}</Badge>
                  </div>
                  <CardDescription className="text-xs">
                    {lang === "pt" ? tool.descPt : tool.descEn}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  <ul className="space-y-1.5">
                    {tool.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">›</span>
                        {t(h.pt, h.en)}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {t("Ver site oficial", "View official site")}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="standards" className="mt-6">
          <div className="grid gap-4">
            {STANDARDS.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <h3 className="font-mono font-semibold text-primary">{s.title}</h3>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {t("Ver documento", "View document")}
                  </a>
                </div>
                <ul className="space-y-1.5">
                  {s.pts.map((p, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">›</span>
                      {t(p.pt, p.en)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/iso20000.json" titlePt="Quiz ISO 20000" titleEn="ISO 20000 Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/itil.json" titlePt="Quiz ITIL 5" titleEn="ITIL 5 Quiz" sessionSize={40} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FlashcardDeck jsonPath="/flashcard-data/iso20000.json" titlePt="Flashcards — ISO 20000" titleEn="Flashcards — ISO 20000" />
            <FlashcardDeck jsonPath="/flashcard-data/itil.json" titlePt="Flashcards — ITIL 5" titleEn="Flashcards — ITIL 5" />
          </div>
        </TabsContent>
      </Tabs>

      <p className="text-center text-xs text-muted-foreground pt-6 mt-4 border-t border-border">
        {t(
          "Conteúdo educativo. Os logotipos e marcas pertencem aos respetivos detentores.",
          "Educational content. Logos and trademarks belong to their respective owners.",
        )}
      </p>
    </div>
  );
}
