import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { Command } from "@/components/CommandList";
import { CommandTabs } from "@/components/CommandTabs";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink } from "lucide-react";

interface GrcTool {
  name: string;
  cmdFile: string;
  descPt: string;
  descEn: string;
  stepsPt: string[];
  stepsEn: string[];
  configSections: { titlePt: string; titleEn: string; items: { pt: string; en: string }[] }[];
}

const grcTools: GrcTool[] = [
  {
    name: "Eramba",
    cmdFile: "eramba",
    descPt: "Plataforma open-source de GRC para gestão de riscos, compliance, políticas e auditorias com interface web intuitiva.",
    descEn: "Open-source GRC platform for risk management, compliance, policies and audits with an intuitive web interface.",
    stepsPt: ["Descarregar Eramba Community de eramba.org", "Instalar via Docker: docker-compose up -d", "Aceder à interface web em http://localhost", "Configurar organização e framework de compliance", "Criar registos de risco e controlos"],
    stepsEn: ["Download Eramba Community from eramba.org", "Install via Docker: docker-compose up -d", "Access web interface at http://localhost", "Configure organization and compliance framework", "Create risk registers and controls"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Docker: git clone https://github.com/eramba/docker.git && docker-compose up -d", en: "Docker: git clone https://github.com/eramba/docker.git && docker-compose up -d" },
        { pt: "Requisitos: Docker, Docker Compose, 4GB RAM mínimo", en: "Requirements: Docker, Docker Compose, 4GB RAM minimum" },
        { pt: "Aceder: http://localhost (admin/admin por defeito)", en: "Access: http://localhost (admin/admin default)" },
      ]},
      { titlePt: "Configuração Inicial", titleEn: "Initial Setup", items: [
        { pt: "System > Settings — configurar nome da organização", en: "System > Settings — configure organization name" },
        { pt: "Compliance > Frameworks — importar ISO 27001, NIST, etc.", en: "Compliance > Frameworks — import ISO 27001, NIST, etc." },
        { pt: "Risk Management > Registers — criar registo de riscos", en: "Risk Management > Registers — create risk register" },
      ]},
    ],
  },
  {
    name: "SimpleRisk",
    cmdFile: "simplerisk",
    descPt: "Solução open-source de gestão de riscos que simplifica o processo de identificação, avaliação e mitigação de riscos.",
    descEn: "Open-source risk management solution that simplifies the process of identifying, assessing and mitigating risks.",
    stepsPt: ["Descarregar de simplerisk.com", "Instalar via Docker ou manualmente com Apache/MySQL/PHP", "Configurar base de dados e credenciais", "Definir frameworks de compliance", "Registar e avaliar riscos"],
    stepsEn: ["Download from simplerisk.com", "Install via Docker or manually with Apache/MySQL/PHP", "Configure database and credentials", "Define compliance frameworks", "Register and assess risks"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Docker: docker pull simplerisk/simplerisk && docker run -p 443:443 simplerisk/simplerisk", en: "Docker: docker pull simplerisk/simplerisk && docker run -p 443:443 simplerisk/simplerisk" },
        { pt: "Manual: Apache + MySQL + PHP (LAMP stack)", en: "Manual: Apache + MySQL + PHP (LAMP stack)" },
        { pt: "Aceder: https://localhost (admin/admin)", en: "Access: https://localhost (admin/admin)" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "Configure > Risk Scoring — escolher método CVSS, DREAD ou Custom", en: "Configure > Risk Scoring — choose CVSS, DREAD or Custom method" },
        { pt: "Governance > Frameworks — ativar ISO 27001, NIST CSF", en: "Governance > Frameworks — enable ISO 27001, NIST CSF" },
        { pt: "Configure > Extras — ativar módulos adicionais", en: "Configure > Extras — enable additional modules" },
      ]},
    ],
  },
  {
    name: "CISO Assistant",
    cmdFile: "ciso-assistant",
    descPt: "Ferramenta open-source moderna para gestão de compliance e segurança, com suporte a múltiplos frameworks e avaliações de risco.",
    descEn: "Modern open-source tool for compliance and security management, supporting multiple frameworks and risk assessments.",
    stepsPt: ["Clonar repositório GitHub", "Instalar via Docker Compose", "Aceder à interface web", "Importar frameworks de compliance", "Criar avaliações e planos de ação"],
    stepsEn: ["Clone GitHub repository", "Install via Docker Compose", "Access web interface", "Import compliance frameworks", "Create assessments and action plans"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "git clone https://github.com/intuitem/ciso-assistant-community.git", en: "git clone https://github.com/intuitem/ciso-assistant-community.git" },
        { pt: "cd ciso-assistant-community && docker compose up -d", en: "cd ciso-assistant-community && docker compose up -d" },
        { pt: "Aceder: http://localhost:3000", en: "Access: http://localhost:3000" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "Libraries > Import — importar ISO 27001, NIS2, DORA, NIST", en: "Libraries > Import — import ISO 27001, NIS2, DORA, NIST" },
        { pt: "Risk Assessments > Create — criar avaliações de risco", en: "Risk Assessments > Create — create risk assessments" },
        { pt: "Compliance > Audits — planear e executar auditorias", en: "Compliance > Audits — plan and execute audits" },
      ]},
    ],
  },
  {
    name: "OpenRMF",
    cmdFile: "openrmf",
    descPt: "Ferramenta open-source para gestão de Risk Management Framework (RMF), focada em STIGs e checklists de segurança.",
    descEn: "Open-source Risk Management Framework (RMF) tool, focused on STIGs and security checklists.",
    stepsPt: ["Clonar repositório do GitHub", "Instalar via Docker Compose", "Importar checklists STIG (.ckl)", "Gerar relatórios de compliance", "Monitorizar progresso de remediação"],
    stepsEn: ["Clone repository from GitHub", "Install via Docker Compose", "Import STIG checklists (.ckl)", "Generate compliance reports", "Monitor remediation progress"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "git clone https://github.com/Cingulara/openrmf-web.git", en: "git clone https://github.com/Cingulara/openrmf-web.git" },
        { pt: "docker-compose up -d", en: "docker-compose up -d" },
        { pt: "Aceder: http://localhost:8080", en: "Access: http://localhost:8080" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "System > Import — carregar ficheiros .ckl (STIG checklists)", en: "System > Import — upload .ckl files (STIG checklists)" },
        { pt: "Templates > DISA STIGs — usar templates oficiais", en: "Templates > DISA STIGs — use official templates" },
        { pt: "Reports > Compliance — gerar relatórios de conformidade", en: "Reports > Compliance — generate compliance reports" },
      ]},
    ],
  },
  {
    name: "DefectDojo",
    cmdFile: "defectdojo",
    descPt: "Plataforma open-source de gestão de vulnerabilidades e DevSecOps, com integração a scanners de segurança e rastreio de remediação.",
    descEn: "Open-source vulnerability management and DevSecOps platform, with security scanner integration and remediation tracking.",
    stepsPt: ["Clonar repositório do GitHub", "Instalar via Docker Compose", "Criar produto e engagement", "Importar resultados de scanners", "Gerir vulnerabilidades e remediar"],
    stepsEn: ["Clone repository from GitHub", "Install via Docker Compose", "Create product and engagement", "Import scanner results", "Manage vulnerabilities and remediate"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "git clone https://github.com/DefectDojo/django-DefectDojo.git", en: "git clone https://github.com/DefectDojo/django-DefectDojo.git" },
        { pt: "cd django-DefectDojo && docker-compose up -d", en: "cd django-DefectDojo && docker-compose up -d" },
        { pt: "Aceder: http://localhost:8080 (admin/admin)", en: "Access: http://localhost:8080 (admin/admin)" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "Products > Add — criar produto para cada aplicação/sistema", en: "Products > Add — create product for each application/system" },
        { pt: "Engagements > Import Scan — importar Nmap, OWASP ZAP, Nessus", en: "Engagements > Import Scan — import Nmap, OWASP ZAP, Nessus" },
        { pt: "Notifications > Configure — configurar alertas por email/Slack", en: "Notifications > Configure — configure email/Slack alerts" },
      ]},
    ],
  },
];

interface DocLink {
  titlePt: string;
  titleEn: string;
  url: string;
}

const grcDocs: Record<string, DocLink[]> = {
  "Eramba": [
    { titlePt: "Documentação Oficial Eramba", titleEn: "Official Eramba Documentation", url: "https://docs.eramba.org/" },
    { titlePt: "Eramba Community Wiki", titleEn: "Eramba Community Wiki", url: "https://github.com/eramba/docker/wiki" },
    { titlePt: "Guia de Início Rápido", titleEn: "Quick Start Guide", url: "https://docs.eramba.org/getting-started" },
  ],
  "SimpleRisk": [
    { titlePt: "Documentação SimpleRisk", titleEn: "SimpleRisk Documentation", url: "https://www.simplerisk.com/documentation" },
    { titlePt: "SimpleRisk Wiki", titleEn: "SimpleRisk Wiki", url: "https://github.com/simplerisk/documentation/wiki" },
    { titlePt: "API Reference", titleEn: "API Reference", url: "https://www.simplerisk.com/api" },
  ],
  "CISO Assistant": [
    { titlePt: "Documentação CISO Assistant", titleEn: "CISO Assistant Documentation", url: "https://github.com/intuitem/ciso-assistant-community/wiki" },
    { titlePt: "Guia de Contribuição", titleEn: "Contribution Guide", url: "https://github.com/intuitem/ciso-assistant-community/blob/main/CONTRIBUTING.md" },
    { titlePt: "Frameworks Suportados", titleEn: "Supported Frameworks", url: "https://github.com/intuitem/ciso-assistant-community#supported-frameworks" },
  ],
  "OpenRMF": [
    { titlePt: "Documentação OpenRMF", titleEn: "OpenRMF Documentation", url: "https://github.com/Cingulara/openrmf-web/wiki" },
    { titlePt: "Guia de Utilizador", titleEn: "User Guide", url: "https://github.com/Cingulara/openrmf-docs" },
    { titlePt: "DISA STIGs — Downloads", titleEn: "DISA STIGs — Downloads", url: "https://public.cyber.mil/stigs/" },
  ],
  "DefectDojo": [
    { titlePt: "Documentação Oficial DefectDojo", titleEn: "Official DefectDojo Documentation", url: "https://documentation.defectdojo.com/" },
    { titlePt: "API v2 Reference", titleEn: "API v2 Reference", url: "https://documentation.defectdojo.com/integrations/api-v2-docs/" },
    { titlePt: "Integrações e Parsers", titleEn: "Integrations and Parsers", url: "https://documentation.defectdojo.com/integrations/parsers/" },
  ],
};

export default function GRCPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  useEffect(() => {
    grcTools.forEach((tool) => {
      fetch(`/commands/${tool.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [tool.cmdFile]: data })))
        .catch(() => {});
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">GRC</h1>
        <p className="text-muted-foreground">
          {t(
            "Governance, Risk & Compliance — ferramentas open-source para gestão de riscos, conformidade e governança de segurança.",
            "Governance, Risk & Compliance — open-source tools for risk management, compliance and security governance."
          )}
        </p>
      </div>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="tools">{t("Ferramentas", "Tools")}</TabsTrigger>
          <TabsTrigger value="docs">{t("Documentação", "Documentation")}</TabsTrigger>
          <TabsTrigger value="commands">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-6 mt-6">
          {grcTools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-mono font-semibold text-primary text-lg">{tool.name}</h3>
                {commandsData[tool.cmdFile] && (
                  <ConfigPdfButton data={{ toolName: tool.name, configSections: tool.configSections, commands: commandsData[tool.cmdFile] }} />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Como começar", "Getting started")}
              </h4>
              <ol className="space-y-1.5">
                {(t(tool.stepsPt.join("||"), tool.stepsEn.join("||"))).split("||").map((step, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary font-mono text-xs mt-0.5">{i + 1}.</span>{step}
                  </li>
                ))}
              </ol>
              <h4 className="font-mono text-xs text-cyber-blue font-semibold mb-2 mt-4 uppercase tracking-wider">
                {t("Configuração Detalhada", "Detailed Configuration")}
              </h4>
              {tool.configSections.map((section, si) => (
                <div key={si} className="mb-3">
                  <h5 className="text-sm font-semibold text-foreground mb-1">{t(section.titlePt, section.titleEn)}</h5>
                  <ul className="space-y-1">
                    {section.items.map((item, ii) => (
                      <li key={ii} className="text-xs text-muted-foreground bg-muted rounded px-3 py-1.5 font-mono">{t(item.pt, item.en)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </TabsContent>

        {/* Documentation Tab */}
        <TabsContent value="docs" className="space-y-6 mt-6">
          {grcTools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono font-semibold text-primary text-lg mb-3">{tool.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(grcDocs[tool.name] || []).map((doc, i) => (
                  <a
                    key={i}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-2.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    {t(doc.titlePt, doc.titleEn)}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          <CommandTabs
            tools={grcTools.map(t2 => ({ name: t2.name, cmdFile: t2.cmdFile }))}
            commandsData={commandsData}
          />
        </TabsContent>

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/grc.json" titlePt="Quiz GRC (1000 Perguntas)" titleEn="GRC Quiz (1000 Questions)" sessionSize={20} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck jsonPath="/flashcard-data/grc.json" titlePt="Flashcards — GRC (1000)" titleEn="Flashcards — GRC (1000)" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
