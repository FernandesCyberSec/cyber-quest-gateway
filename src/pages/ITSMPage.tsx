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
    title: "ITIL 4 (AXELOS / PeopleCert)",
    url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-4-1469",
    pts: [
      { pt: "Framework de boas práticas de ITSM mais adotado mundialmente", en: "Most globally adopted ITSM best-practice framework" },
      { pt: "34 práticas, 7 princípios orientadores, 4 dimensões", en: "34 practices, 7 guiding principles, 4 dimensions" },
      { pt: "Service Value System (SVS) e Service Value Chain (SVC)", en: "Service Value System (SVS) and Service Value Chain (SVC)" },
      { pt: "Mapeável diretamente para os processos da ISO 20000-1", en: "Directly mappable to ISO 20000-1 processes" },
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
          <QuizCard jsonPath="/quiz-data/iso20000.json" titlePt="Quiz ISO 20000" titleEn="ISO 20000 Quiz" sessionSize={5} />
          <QuizCard jsonPath="/quiz-data/itil.json" titlePt="Quiz ITIL 4" titleEn="ITIL 4 Quiz" sessionSize={5} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FlashcardDeck jsonPath="/flashcard-data/iso20000.json" titlePt="Flashcards — ISO 20000" titleEn="Flashcards — ISO 20000" />
            <FlashcardDeck jsonPath="/flashcard-data/itil.json" titlePt="Flashcards — ITIL 4" titleEn="Flashcards — ITIL 4" />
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
