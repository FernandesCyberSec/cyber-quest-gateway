import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, Wrench, Info, ShieldCheck, Lightbulb, BookOpen } from "lucide-react";
import { LegislationSummaryDialog } from "@/components/LegislationSummaryDialog";

interface ItsmTool {
  name: string;
  url: string;
  license: string;
  stack: string;
  descPt: string;
  descEn: string;
  highlights: { pt: string; en: string }[];
  useCasesPt: string;
  useCasesEn: string;
  /** Step-by-step usage instructions (install, configure, day-to-day) — bilingual. */
  instructions: { pt: string[]; en: string[] };
}

const ITSM_TOOLS: ItsmTool[] = [
  {
    name: "GLPI",
    url: "https://glpi-project.org/",
    license: "GPL v3",
    stack: "PHP · MariaDB/MySQL · Apache/Nginx",
    descPt:
      "Plataforma open-source de ITSM e gestão de ativos extremamente completa, mantida por uma comunidade ativa em França e usada em milhares de organizações públicas e PMEs em toda a Europa. Cobre Service Desk, CMDB, Asset Management, contratos e financeiros num único produto, e expande-se através de um marketplace oficial de plugins.",
    descEn:
      "Very complete open-source ITSM and asset management platform, backed by an active French community and deployed in thousands of public-sector and SME organizations across Europe. Covers Service Desk, CMDB, Asset Management, contracts and financials in a single product, extensible via an official plugin marketplace.",
    highlights: [
      { pt: "Service Desk completo: tickets, SLAs, escalonamento, satisfação", en: "Full Service Desk: tickets, SLAs, escalation, satisfaction surveys" },
      { pt: "Inventário automático com plugin GLPI Inventory / FusionInventory (agente Windows/Linux/Mac)", en: "Automated inventory via GLPI Inventory / FusionInventory agent (Windows/Linux/Mac)" },
      { pt: "CMDB com relações entre CIs e impacto em tickets", en: "CMDB with CI relationships and ticket impact view" },
      { pt: "Plugins ITIL: Change, Problem, KEDB, Field Service, Project Management", en: "ITIL plugins: Change, Problem, KEDB, Field Service, Project Management" },
      { pt: "Multi-entidade (multi-tenant) com permissões granulares por perfil", en: "Multi-entity (multi-tenant) with granular per-profile permissions" },
      { pt: "Autenticação LDAP, Active Directory, SSO SAML/OAuth", en: "LDAP, Active Directory, SAML/OAuth SSO authentication" },
      { pt: "Disponível em PT-PT e dezenas de idiomas; documentação extensa", en: "Available in EN, PT and dozens of languages; extensive documentation" },
    ],
    useCasesPt:
      "Service Desk de Câmaras Municipais, escolas, universidades e PMEs; gestão de parque informático com inventário automático e contratos de manutenção.",
    useCasesEn:
      "Service Desk for municipalities, schools, universities and SMEs; IT asset management with automated inventory and maintenance contracts.",
  },
  {
    name: "OTRS Community / Znuny",
    url: "https://www.znuny.org/",
    license: "GPL v3 (Znuny fork)",
    stack: "Perl · PostgreSQL/MySQL/Oracle · Apache",
    descPt:
      "Sistema clássico de ticketing nascido em 2001 (OTRS). Após o fecho da edição comunitária pela OTRS AG, o fork Znuny (mantido pela Znuny GmbH) garante continuidade open-source, com correções de segurança e novos módulos. Conhecido pela robustez em ambientes de elevado volume e pela conformidade ITIL nos módulos ITSM.",
    descEn:
      "Classic ticketing system born in 2001 (OTRS). After OTRS AG closed the community edition, the Znuny fork (maintained by Znuny GmbH) guarantees open-source continuity with security fixes and new modules. Known for robustness in high-volume environments and ITIL compliance in its ITSM modules.",
    highlights: [
      { pt: "Filas (Queues), serviços, SLAs, calendários e regras de escalonamento", en: "Queues, services, SLAs, calendars and escalation rules" },
      { pt: "Process Management gráfico (BPMN-like) para fluxos customizados", en: "Graphical Process Management (BPMN-like) for custom workflows" },
      { pt: "Módulos ITSM oficiais: Change, Configuration, Service Catalog, KB", en: "Official ITSM modules: Change, Configuration, Service Catalog, KB" },
      { pt: "Integração nativa com email (POP3/IMAP/SMTP), LDAP, AD e webservices REST/SOAP", en: "Native integration with email (POP3/IMAP/SMTP), LDAP, AD and REST/SOAP web services" },
      { pt: "Multi-tenant com Customer Companies e portais self-service", en: "Multi-tenant with Customer Companies and self-service portals" },
      { pt: "Generic Interface para integrações custom e automações", en: "Generic Interface for custom integrations and automations" },
    ],
    useCasesPt:
      "Service Desk corporativo de grande escala; CSIRTs governamentais e equipas de privacidade que precisam de auditoria detalhada de tickets.",
    useCasesEn:
      "Large-scale corporate Service Desk; government CSIRTs and privacy teams requiring detailed ticket auditing.",
  },
  {
    name: "iTop (Combodo)",
    url: "https://www.combodo.com/itop",
    license: "AGPL v3",
    stack: "PHP · MySQL/MariaDB · Apache/Nginx",
    descPt:
      "ITSM open-source da francesa Combodo, único na sua categoria pela ênfase no CMDB orientado a serviço. Permite modelar dezenas de tipos de Configuration Items, calcular impacto automático para Changes e Incidents e produzir mapas visuais de dependências. Frequentemente escolhido por operadores de telecomunicações e MSPs.",
    descEn:
      "Open-source ITSM from French vendor Combodo, unique in its category for a service-oriented CMDB. Allows modeling dozens of CI types, automatically computing impact for Changes and Incidents and producing visual dependency maps. Frequently chosen by telecom operators and MSPs.",
    highlights: [
      { pt: "CMDB modelável com Servers, VMs, Apps, Contracts, Persons, Locations, Network devices", en: "Customizable CMDB with Servers, VMs, Apps, Contracts, Persons, Locations, Network devices" },
      { pt: "Impact Analysis automática: ver serviços afetados antes de aprovar um Change", en: "Automatic Impact Analysis: see affected services before approving a Change" },
      { pt: "Compliance ITIL: Incident, Problem, Change, Service Request, Knowledge", en: "ITIL compliance: Incident, Problem, Change, Service Request, Knowledge" },
      { pt: "Portal self-service para utilizadores finais e API REST/JSON nativa", en: "Self-service portal for end users and native REST/JSON API" },
      { pt: "Data Synchronization para alimentar CMDB a partir de outras fontes (vCenter, Discovery)", en: "Data Synchronization to feed CMDB from other sources (vCenter, Discovery)" },
      { pt: "Edição Community gratuita; versões iTop Hub/Pro pagas para suporte enterprise", en: "Free Community edition; paid iTop Hub/Pro versions for enterprise support" },
    ],
    useCasesPt:
      "Operadores telco com milhares de serviços e dependências; MSPs multi-cliente com CMDB partilhada; equipas que precisam de mapas de impacto realistas.",
    useCasesEn:
      "Telco operators with thousands of services and dependencies; multi-tenant MSPs with shared CMDB; teams requiring realistic impact maps.",
  },
  {
    name: "Zammad",
    url: "https://zammad.org/",
    license: "AGPL v3",
    stack: "Ruby on Rails · PostgreSQL · Elasticsearch",
    descPt:
      "Help desk e ticketing moderno, alemão, com interface rápida em React e arquitetura preparada para conversação omnichannel. Substituto frequente de produtos legados (OTRS) quando se procura UX moderna, pesquisa instantânea e bom suporte a chat e telefone (CTI). Utilizado por equipas de Customer Support e ITSM em PMEs e fundações.",
    descEn:
      "Modern German help desk and ticketing, with fast React UI and an architecture geared for omnichannel conversation. A frequent replacement for legacy products (OTRS) when modern UX, instant search and good chat/phone (CTI) support are required. Used by Customer Support and ITSM teams in SMEs and foundations.",
    highlights: [
      { pt: "Multi-canal: email, web chat ao vivo, Telegram, WhatsApp, X/Twitter, Facebook, telefone (CTI)", en: "Multi-channel: email, live web chat, Telegram, WhatsApp, X/Twitter, Facebook, phone (CTI)" },
      { pt: "Pesquisa instantânea full-text via Elasticsearch", en: "Instant full-text search via Elasticsearch" },
      { pt: "Knowledge Base multilingue integrada e portal self-service", en: "Integrated multilingual Knowledge Base and self-service portal" },
      { pt: "Triggers, schedulers, macros e SLAs com calendários de negócio", en: "Triggers, schedulers, macros and SLAs with business calendars" },
      { pt: "API REST completa, webhooks e integração nativa com GitLab, GitHub, Jira", en: "Complete REST API, webhooks and native integration with GitLab, GitHub, Jira" },
      { pt: "Gravação completa de auditoria por ticket (RGPD-friendly)", en: "Full per-ticket audit trail (GDPR-friendly)" },
    ],
    useCasesPt:
      "Help desk de fundações e ONGs; equipas de Customer Success que precisam de mistura de email + chat + telefone num só sítio.",
    useCasesEn:
      "Help desk for foundations and NGOs; Customer Success teams needing email + chat + phone in one place.",
  },
  {
    name: "OpenProject",
    url: "https://www.openproject.org/",
    license: "GPL v3",
    stack: "Ruby on Rails · PostgreSQL",
    descPt:
      "Plataforma alemã de gestão de projetos e portfólio com módulos que se ligam diretamente a fluxos ITIL — particularmente úteis para Release Management, Project Management e planeamento de Changes. Suporta metodologias clássicas (Waterfall/Gantt) e ágeis (Scrum/Kanban) na mesma instância e tem edição Community totalmente gratuita.",
    descEn:
      "German project and portfolio management platform with modules that link directly into ITIL flows — particularly useful for Release Management, Project Management and Change planning. Supports classic (Waterfall/Gantt) and agile (Scrum/Kanban) methodologies in the same instance, with a fully free Community edition.",
    highlights: [
      { pt: "Roadmaps, Gantt interativo, baseline e dependências entre tarefas", en: "Roadmaps, interactive Gantt, baselines and task dependencies" },
      { pt: "Boards Agile (Scrum, Kanban) com WIP limits", en: "Agile boards (Scrum, Kanban) with WIP limits" },
      { pt: "Time tracking, cost reporting e budgeting por projeto", en: "Time tracking, cost reporting and per-project budgeting" },
      { pt: "Integração com GitHub, GitLab, Nextcloud e SSO (SAML/OAuth)", en: "Integration with GitHub, GitLab, Nextcloud and SSO (SAML/OAuth)" },
      { pt: "Wiki, fóruns e meeting minutes integrados", en: "Integrated wiki, forums and meeting minutes" },
      { pt: "Self-hosted ou cloud europeu (hospedado na Alemanha — RGPD)", en: "Self-hosted or European cloud (hosted in Germany — GDPR)" },
    ],
    useCasesPt:
      "Planeamento de Changes e Releases ITIL; portfólios de projetos TI em organismos públicos europeus que precisam de soberania de dados.",
    useCasesEn:
      "ITIL Change and Release planning; IT project portfolios in European public bodies that require data sovereignty.",
  },
  {
    name: "Snipe-IT",
    url: "https://snipeitapp.com/",
    license: "AGPL v3",
    stack: "PHP (Laravel) · MySQL/MariaDB",
    descPt:
      "Aplicação dedicada a IT Asset Management (ITAM), focada em hardware, licenças, acessórios e consumíveis. Concebida para ser fácil de instalar (Docker oficial) e simples de operar — ideal para complementar ferramentas ITSM mais fracas em gestão de ativos. Usada por escolas, departamentos de TI e equipas de eventos para controlar parque de equipamentos.",
    descEn:
      "Application dedicated to IT Asset Management (ITAM), focused on hardware, licenses, accessories and consumables. Designed to be easy to install (official Docker image) and simple to operate — ideal to complement ITSM tools weak on asset management. Used by schools, IT departments and event teams to track equipment fleets.",
    highlights: [
      { pt: "Inventário de hardware, software, acessórios, consumíveis e componentes", en: "Inventory of hardware, software, accessories, consumables and components" },
      { pt: "Check-in/check-out de equipamento por utilizador com histórico completo", en: "Per-user equipment check-in/check-out with full history" },
      { pt: "Etiquetas QR/Barcode geradas automaticamente para inventário físico", en: "Auto-generated QR/Barcode labels for physical inventory" },
      { pt: "Alertas de garantia, EOL, vencimento de manutenção e renovação de licenças", en: "Alerts for warranty, EOL, maintenance expiry and license renewal" },
      { pt: "Importações em massa via CSV e API REST documentada (Swagger)", en: "Bulk CSV imports and documented REST API (Swagger)" },
      { pt: "Autenticação LDAP/AD, SAML SSO, 2FA TOTP", en: "LDAP/AD, SAML SSO, TOTP 2FA authentication" },
    ],
    useCasesPt:
      "Gestão de parque de portáteis em escolas e municípios; controlo de equipamento de eventos e laboratórios; auditoria de licenças.",
    useCasesEn:
      "Laptop fleet management in schools and municipalities; event and lab equipment tracking; software license auditing.",
  },
  {
    name: "Request Tracker (RT)",
    url: "https://bestpractical.com/request-tracker",
    license: "GPL v2",
    stack: "Perl · PostgreSQL/MySQL · Apache + mod_perl/FastCGI",
    descPt:
      "Sistema de ticketing maduro da norte-americana Best Practical, no mercado desde 1996. Famoso pela flexibilidade radical: cada workflow, lifecycle, scrip ou portlet pode ser personalizado em Perl. Usado por universidades de topo (MIT, Berkeley), ISPs, NRENs e equipas NOC/SOC. A extensão RTIR é uma das ferramentas open-source de referência para CSIRTs e CERTs nacionais.",
    descEn:
      "Mature ticketing system from US vendor Best Practical, in the market since 1996. Famous for radical flexibility: every workflow, lifecycle, scrip or portlet can be customized in Perl. Used by top universities (MIT, Berkeley), ISPs, NRENs and NOC/SOC teams. The RTIR extension is a reference open-source tool for CSIRTs and national CERTs.",
    highlights: [
      { pt: "Workflows e lifecycles totalmente programáveis (scrips em Perl)", en: "Fully programmable workflows and lifecycles (scrips in Perl)" },
      { pt: "Multi-fila com permissões granulares por grupo, role e atributo de ticket", en: "Multi-queue with granular permissions per group, role and ticket attribute" },
      { pt: "RTIR (Request Tracker for Incident Response) — gestão de incidentes para CSIRTs", en: "RTIR (Request Tracker for Incident Response) — incident management for CSIRTs" },
      { pt: "REST 2 API, command-line client (rt) e integração com email muito robusta", en: "REST 2 API, command-line client (rt) and very robust email integration" },
      { pt: "Custom Fields ilimitados, dashboards e relatórios SQL custom", en: "Unlimited Custom Fields, dashboards and custom SQL reports" },
      { pt: "Suporte comercial e RT-as-a-Service disponíveis pela Best Practical", en: "Commercial support and RT-as-a-Service available from Best Practical" },
    ],
    useCasesPt:
      "CSIRTs e CERTs nacionais (com RTIR); ticketing académico em universidades; equipas NOC de ISPs e NRENs.",
    useCasesEn:
      "National CSIRTs and CERTs (with RTIR); academic ticketing in universities; ISP and NREN NOC teams.",
  },
  {
    name: "osTicket",
    url: "https://osticket.com/",
    license: "GPL v2",
    stack: "PHP · MySQL/MariaDB · Apache/Nginx",
    descPt:
      "Help desk gratuito e leve, dos mais fáceis de instalar (PHP/MySQL clássico). Ideal como porta de entrada para PMEs que ainda gerem suporte por email partilhado e querem ganhar histórico, SLAs e métricas. Tem uma comunidade muito grande, traduções para dezenas de idiomas (incluindo PT-PT) e uma versão cloud paga para quem não quer auto-alojar.",
    descEn:
      "Free lightweight help desk, one of the easiest to install (classic PHP/MySQL). Ideal as an entry point for SMBs still managing support via shared email who want to gain history, SLAs and metrics. Large community, translations into dozens of languages (including PT-PT), and a paid cloud edition for those who don't want to self-host.",
    highlights: [
      { pt: "Filas, departamentos, agentes, SLAs e horários de funcionamento", en: "Queues, departments, agents, SLAs and business hours" },
      { pt: "Formulários customizados por tópico de ajuda (Help Topic)", en: "Custom forms per Help Topic" },
      { pt: "Auto-resposta, auto-atribuição e regras de filtro avançadas", en: "Auto-response, auto-assignment and advanced filter rules" },
      { pt: "Knowledge Base interna e FAQs públicas", en: "Internal Knowledge Base and public FAQs" },
      { pt: "Portal de cliente self-service com criação de tickets", en: "Self-service customer portal with ticket creation" },
      { pt: "Tradução PT-PT disponível e comunidade ativa há mais de 15 anos", en: "PT-PT translation available and active community for 15+ years" },
    ],
    useCasesPt:
      "PMEs a sair do email partilhado para um help desk estruturado; suporte interno de RH/Financeiro além de TI.",
    useCasesEn:
      "SMBs moving from shared inbox to a structured help desk; internal HR/Finance support beyond IT.",
  },
  {
    name: "Spiceworks Cloud Help Desk",
    url: "https://www.spiceworks.com/free-help-desk-software/",
    license: "Freemium (cloud gratuito, financiado por publicidade)",
    stack: "SaaS (cloud) — sem instalação local",
    descPt:
      "Help desk em cloud 100% gratuito, financiado por publicidade dirigida a profissionais de TI. Permite arrancar em minutos sem servidor próprio, ideal para sysadmins solo e PMEs muito pequenas. Vem acompanhado de uma das maiores comunidades online de TI do mundo, fórum onde milhares de admins partilham scripts, tickets de exemplo e boas práticas.",
    descEn:
      "100% free cloud help desk, funded by ads targeted at IT professionals. Lets you start in minutes without your own server, ideal for solo sysadmins and very small SMBs. Comes with one of the largest online IT communities in the world — a forum where thousands of admins share scripts, sample tickets and best practices.",
    highlights: [
      { pt: "Setup em minutos: criar conta, convidar agentes, encaminhar email", en: "Setup in minutes: create account, invite agents, forward email" },
      { pt: "Portal de utilizador final web e app móvel (iOS/Android) para agentes", en: "Web end-user portal and mobile app (iOS/Android) for agents" },
      { pt: "Tickets ilimitados, agentes ilimitados — sem custos diretos", en: "Unlimited tickets and agents — no direct cost" },
      { pt: "Categorias, prioridades, atribuição automática e respostas rápidas", en: "Categories, priorities, auto-assignment and canned responses" },
      { pt: "Comunidade Spiceworks integrada (perguntas, scripts, reviews)", en: "Integrated Spiceworks community (questions, scripts, reviews)" },
      { pt: "Importante: como serviço gratuito, os dados ficam alojados pela Spiceworks", en: "Note: as a free service, data is hosted by Spiceworks" },
    ],
    useCasesPt:
      "Sysadmin solo numa PME; clube/associação que quer um help desk simples sem investir em infraestrutura.",
    useCasesEn:
      "Solo sysadmin in an SMB; club/association wanting a simple help desk without infrastructure investment.",
  },
  {
    name: "MantisBT",
    url: "https://www.mantisbt.org/",
    license: "GPL v2",
    stack: "PHP · MySQL/PostgreSQL/MS SQL",
    descPt:
      "Bug tracker open-source clássico (desde 2000), frequentemente reaproveitado como ticketing simples e gestão de Problems em equipas mistas TI/Dev. Leve, estável e com workflow de estados configurável — uma escolha popular para equipas que valorizam simplicidade e independência face a SaaS comercial.",
    descEn:
      "Classic open-source bug tracker (since 2000), frequently reused as simple ticketing and Problem Management for mixed IT/Dev teams. Lightweight, stable, with a configurable state workflow — a popular choice for teams that value simplicity and independence from commercial SaaS.",
    highlights: [
      { pt: "Workflow de estados (status) totalmente configurável por projeto", en: "Per-project, fully configurable status workflow" },
      { pt: "Custom fields, severidades, prioridades e categorias", en: "Custom fields, severities, priorities and categories" },
      { pt: "Notificações por email, RSS e webhooks", en: "Notifications by email, RSS and webhooks" },
      { pt: "Plugins e integração com Git, SVN, LDAP, SOAP/REST API", en: "Plugins and integration with Git, SVN, LDAP, SOAP/REST API" },
      { pt: "Roadmap e changelog gerados automaticamente a partir dos tickets", en: "Roadmap and changelog auto-generated from tickets" },
      { pt: "Tradução para dezenas de idiomas e leve em recursos", en: "Translated into dozens of languages and lightweight on resources" },
    ],
    useCasesPt:
      "Gestão de bugs e Problems em equipas mistas TI/dev; rastreio de pedidos internos em PMEs com pouca infraestrutura.",
    useCasesEn:
      "Bug and Problem management for mixed IT/dev teams; internal request tracking in SMBs with limited infrastructure.",
  },
  {
    name: "Redmine",
    url: "https://www.redmine.org/",
    license: "GPL v2",
    stack: "Ruby on Rails · MySQL/PostgreSQL/SQLite",
    descPt:
      "Aplicação web de gestão de projetos e issues, em Ruby on Rails, ativa desde 2006. Muito usada para sustentar Service Request Management e gestão de Problems em equipas técnicas, e como complemento a help desks quando se precisa de Gantt, time tracking e wiki por projeto. Tem um ecossistema muito rico de plugins (CMDB, helpdesk, scrum, agile).",
    descEn:
      "Web-based project and issue management application built on Ruby on Rails, active since 2006. Heavily used to support Service Request Management and Problem Management in technical teams, and as a help desk complement when Gantt, time tracking and per-project wiki are required. It has a very rich plugin ecosystem (CMDB, helpdesk, scrum, agile).",
    highlights: [
      { pt: "Multi-projeto com sub-projetos, Gantt, calendário e roadmap", en: "Multi-project with sub-projects, Gantt, calendar and roadmap" },
      { pt: "Time tracking detalhado por issue e por utilizador", en: "Detailed time tracking per issue and per user" },
      { pt: "Wiki, fóruns, ficheiros e news por projeto", en: "Per-project wiki, forums, files and news" },
      { pt: "Integração nativa com Git, SVN, Mercurial, Bazaar, CVS, Darcs", en: "Native integration with Git, SVN, Mercurial, Bazaar, CVS, Darcs" },
      { pt: "API REST completa (XML/JSON), LDAP/AD, OpenID", en: "Complete REST API (XML/JSON), LDAP/AD, OpenID" },
      { pt: "Centenas de plugins comunitários (CMDB, helpdesk, agile boards)", en: "Hundreds of community plugins (CMDB, helpdesk, agile boards)" },
    ],
    useCasesPt:
      "Equipas de desenvolvimento que também fazem suporte L3; PMOs que precisam de mistura de issue tracking + Gantt + tempo gasto.",
    useCasesEn:
      "Dev teams that also do L3 support; PMOs needing a mix of issue tracking + Gantt + time spent.",
  },
  {
    name: "Ralph (Allegro)",
    url: "https://ralph-ng.readthedocs.io/",
    license: "Apache 2.0",
    stack: "Python (Django) · MySQL · Elasticsearch · Redis",
    descPt:
      "Solução de DCIM (Data Center Infrastructure Management) e Asset Management open-source criada e usada em produção pela Allegro, o maior marketplace da Polónia. Foco em datacenter (racks, redes, hardware), ciclo de vida completo de ativos (compra → uso → reforma) e integrações via API. Boa peça para complementar GLPI/Snipe-IT quando se precisa de DCIM real.",
    descEn:
      "Open-source DCIM (Data Center Infrastructure Management) and Asset Management solution built and run in production by Allegro, Poland's largest marketplace. Focus on datacenter (racks, networks, hardware), full asset lifecycle (purchase → use → retire) and API-driven integrations. A great companion to GLPI/Snipe-IT when real DCIM is needed.",
    highlights: [
      { pt: "DCIM completo: racks, posições U, networks, IP Address Management (IPAM)", en: "Full DCIM: racks, U positions, networks, IP Address Management (IPAM)" },
      { pt: "Ciclo de vida de ativos: compras (POs), recibos, suporte, transferências", en: "Asset lifecycle: purchase orders, receipts, support, transfers" },
      { pt: "Gestão de licenças, contratos de suporte e cálculo de custo total", en: "License, support contract management and total cost computation" },
      { pt: "Discovery automático de hardware via SCAN (SSH/SNMP/IPMI)", en: "Automated hardware discovery via SCAN (SSH/SNMP/IPMI)" },
      { pt: "API REST completa (Django REST Framework) para integrar com CMDB/ITSM", en: "Complete REST API (Django REST Framework) to integrate with CMDB/ITSM" },
      { pt: "Provado em produção em ambiente Allegro com dezenas de milhares de ativos", en: "Proven in production at Allegro with tens of thousands of assets" },
    ],
    useCasesPt:
      "Gestão de datacenter em ISPs, telcos e operadores cloud; CMDB físico complementar a uma ferramenta ITSM tradicional.",
    useCasesEn:
      "Datacenter management for ISPs, telcos and cloud operators; physical CMDB complementing a traditional ITSM tool.",
  },
];

const STANDARDS: { key: string; title: string; url: string; pts: { pt: string; en: string }[] }[] = [
  {
    key: "iso20000",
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
    key: "itil5",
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
    key: "cobit",
    title: "COBIT 2019 — Governance & Management of Enterprise IT",
    url: "https://www.isaca.org/resources/cobit",
    pts: [
      { pt: "Framework da ISACA para governance de TI", en: "ISACA framework for IT governance" },
      { pt: "40 objetivos de governance/management (EDM, APO, BAI, DSS, MEA)", en: "40 governance/management objectives (EDM, APO, BAI, DSS, MEA)" },
      { pt: "Complementa ITIL/ISO 20000 com a dimensão de governance corporativo", en: "Complements ITIL/ISO 20000 with corporate-governance dimension" },
    ],
  },
  {
    key: "fitsm",
    title: "FitSM — Lightweight ITSM",
    url: "https://www.fitsm.eu/",
    pts: [
      { pt: "Framework leve e gratuito alinhado com ISO 20000 e ITIL", en: "Lightweight and free framework aligned with ISO 20000 and ITIL" },
      { pt: "Ideal para PMEs, ensino, investigação e e-Infrastructures europeias", en: "Ideal for SMEs, academia, research and European e-Infrastructures" },
      { pt: "Documentos, templates e formação em open-licence", en: "Open-licensed documents, templates and training" },
    ],
  },
  {
    key: "iso27013",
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
              <Card key={tool.name} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{tool.name}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{tool.license}</Badge>
                  </div>
                  <p className="text-[10px] font-mono text-primary/80 mt-1">{tool.stack}</p>
                  <CardDescription className="text-xs leading-relaxed pt-1">
                    {lang === "pt" ? tool.descPt : tool.descEn}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0 flex-1 flex flex-col">
                  <ul className="space-y-1.5">
                    {tool.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">›</span>
                        {t(h.pt, h.en)}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-md border border-border bg-muted/30 p-2.5 text-[11px] text-muted-foreground">
                    <span className="font-semibold text-foreground">{t("Casos de uso típicos: ", "Typical use cases: ")}</span>
                    {lang === "pt" ? tool.useCasesPt : tool.useCasesEn}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {t("Ver site oficial", "View official site")}
                    </a>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="h-7 px-2 text-[11px] gap-1.5">
                          <Info className="h-3 w-3" />
                          {t("Sobre esta ferramenta", "About this tool")}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Wrench className="h-4 w-4 text-primary" />
                            {tool.name}
                          </DialogTitle>
                          <DialogDescription className="text-xs font-mono text-primary/80">
                            {tool.stack} · {tool.license}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 mt-2">
                          <section>
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                              <Info className="h-3.5 w-3.5 text-primary" />
                              {t("O que faz", "What it does")}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {lang === "pt" ? tool.descPt : tool.descEn}
                            </p>
                          </section>
                          <section>
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                              <ShieldCheck className="h-3.5 w-3.5 text-success" />
                              {t("Capacidades principais", "Key capabilities")}
                            </h4>
                            <ul className="space-y-1.5">
                              {tool.highlights.map((h, i) => (
                                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <span className="text-primary mt-0.5">›</span>
                                  {t(h.pt, h.en)}
                                </li>
                              ))}
                            </ul>
                          </section>
                          <section>
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-1.5">
                              <Lightbulb className="h-3.5 w-3.5 text-warning" />
                              {t("Casos de uso típicos", "Typical use cases")}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {lang === "pt" ? tool.useCasesPt : tool.useCasesEn}
                            </p>
                          </section>
                          <section className="rounded-md border border-border bg-muted/30 p-3">
                            <h4 className="text-xs font-semibold text-foreground mb-1">
                              {t("Como adotar com segurança", "How to adopt securely")}
                            </h4>
                            <ul className="text-xs text-muted-foreground space-y-1 list-disc ml-4">
                              <li>{t("Instalar a versão LTS mais recente e aplicar patches mensais.", "Install the latest LTS and apply monthly patches.")}</li>
                              <li>{t("Configurar autenticação federada (LDAP/AD/SAML) e MFA para administradores.", "Configure federated auth (LDAP/AD/SAML) and MFA for admins.")}</li>
                              <li>{t("Ativar logs de auditoria e enviar para SIEM/SOC.", "Enable audit logs and ship them to SIEM/SOC.")}</li>
                              <li>{t("Restringir acesso por VPN/Zero-Trust e cifrar dados em repouso e em trânsito (TLS).", "Restrict access via VPN/Zero-Trust and encrypt data at rest and in transit (TLS).")}</li>
                              <li>{t("Backups testados, retenção alinhada com RGPD e plano DR documentado.", "Tested backups, GDPR-aligned retention and documented DR plan.")}</li>
                            </ul>
                          </section>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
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
                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t("Ver documento", "View document")}
                    </a>
                    <LegislationSummaryDialog legislationKey={s.key} title={s.title} />
                  </div>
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
