import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { Command } from "@/components/CommandList";
import { CommandTabs } from "@/components/CommandTabs";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

const grcFlashcards: Flashcard[] = [
  { frontPt: "O que é GRC?", frontEn: "What is GRC?", backPt: "Governance, Risk & Compliance — abordagem integrada para alinhar TI com objetivos de negócio, gerir riscos e cumprir regulamentações.", backEn: "Governance, Risk & Compliance — integrated approach to align IT with business objectives, manage risks and meet regulations." },
  { frontPt: "O que é gestão de riscos?", frontEn: "What is risk management?", backPt: "Processo de identificar, avaliar e mitigar riscos que podem afetar os ativos e operações de uma organização.", backEn: "Process of identifying, assessing and mitigating risks that can affect an organization's assets and operations." },
  { frontPt: "O que é compliance?", frontEn: "What is compliance?", backPt: "Conformidade com leis, regulamentos, normas e políticas internas aplicáveis à organização.", backEn: "Conformity with laws, regulations, standards and internal policies applicable to the organization." },
  { frontPt: "O que é governance em TI?", frontEn: "What is IT governance?", backPt: "Estrutura de decisão que garante que TI suporta e alinha com os objetivos estratégicos da organização.", backEn: "Decision framework ensuring IT supports and aligns with the organization's strategic objectives." },
  { frontPt: "O que é o Eramba?", frontEn: "What is Eramba?", backPt: "Plataforma open-source de GRC para gestão de riscos, compliance, políticas e auditorias.", backEn: "Open-source GRC platform for risk management, compliance, policies and audits." },
  { frontPt: "O que é o DefectDojo?", frontEn: "What is DefectDojo?", backPt: "Plataforma open-source de gestão de vulnerabilidades e DevSecOps com integração a scanners.", backEn: "Open-source vulnerability management and DevSecOps platform with scanner integration." },
  { frontPt: "O que é um STIG?", frontEn: "What is a STIG?", backPt: "Security Technical Implementation Guide — guia de configuração segura publicado pela DISA para sistemas DoD.", backEn: "Security Technical Implementation Guide — secure configuration guide published by DISA for DoD systems." },
  { frontPt: "O que é CVSS?", frontEn: "What is CVSS?", backPt: "Common Vulnerability Scoring System — sistema padronizado de pontuação de gravidade de vulnerabilidades.", backEn: "Common Vulnerability Scoring System — standardized vulnerability severity scoring system." },
  { frontPt: "O que é o CISO Assistant?", frontEn: "What is CISO Assistant?", backPt: "Ferramenta open-source para gestão de compliance com suporte a múltiplos frameworks como ISO 27001 e NIS2.", backEn: "Open-source tool for compliance management supporting multiple frameworks like ISO 27001 and NIS2." },
  { frontPt: "O que é o SimpleRisk?", frontEn: "What is SimpleRisk?", backPt: "Solução open-source de gestão de riscos com suporte a CVSS, DREAD e frameworks de compliance.", backEn: "Open-source risk management solution supporting CVSS, DREAD and compliance frameworks." },
];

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
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          GRC
        </h1>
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
          <FlashcardDeck cards={grcFlashcards} titlePt="Flashcards — GRC" titleEn="Flashcards — GRC" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
