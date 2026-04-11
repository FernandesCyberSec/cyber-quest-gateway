import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { CommandTabs } from "@/components/CommandTabs";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface OsintTool {
  name: string;
  cmdFile: string;
  descPt: string;
  descEn: string;
  stepsPt: string[];
  stepsEn: string[];
  configSections: { titlePt: string; titleEn: string; items: { pt: string; en: string }[] }[];
}

const osintTools: OsintTool[] = [
  {
    name: "Maltego",
    cmdFile: "maltego",
    descPt: "Ferramenta de inteligência open-source para análise de ligações e relações entre pessoas, empresas, domínios, emails e infraestruturas.",
    descEn: "Open-source intelligence tool for analyzing links and relationships between people, companies, domains, emails and infrastructure.",
    stepsPt: ["Descarregar Maltego CE (Community Edition) gratuito", "Registar conta em maltego.com", "Instalar e configurar transforms", "Executar investigações com grafos visuais", "Exportar relatórios"],
    stepsEn: ["Download free Maltego CE (Community Edition)", "Register account at maltego.com", "Install and configure transforms", "Run investigations with visual graphs", "Export reports"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Descarregar de maltego.com/downloads", en: "Download from maltego.com/downloads" },
        { pt: "Linux: dpkg -i maltego.deb", en: "Linux: dpkg -i maltego.deb" },
        { pt: "Kali: pré-instalado — maltego para iniciar", en: "Kali: pre-installed — maltego to start" },
      ]},
      { titlePt: "Configuração de Transforms", titleEn: "Transform Configuration", items: [
        { pt: "Transform Hub > instalar transforms gratuitos", en: "Transform Hub > install free transforms" },
        { pt: "Configurar API keys para Shodan, VirusTotal, etc.", en: "Configure API keys for Shodan, VirusTotal, etc." },
        { pt: "Criar transforms personalizados com Python", en: "Create custom transforms with Python" },
      ]},
    ],
  },
  {
    name: "Shodan",
    cmdFile: "shodan",
    descPt: "Motor de pesquisa para dispositivos ligados à Internet. Encontra servidores, webcams, routers, sistemas SCADA e mais.",
    descEn: "Search engine for Internet-connected devices. Finds servers, webcams, routers, SCADA systems and more.",
    stepsPt: ["Registar conta gratuita em shodan.io", "Instalar CLI: pip install shodan", "Configurar API key: shodan init <API_KEY>", "Pesquisar dispositivos e serviços", "Usar filtros avançados"],
    stepsEn: ["Register free account at shodan.io", "Install CLI: pip install shodan", "Configure API key: shodan init <API_KEY>", "Search devices and services", "Use advanced filters"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "pip install shodan", en: "pip install shodan" },
        { pt: "shodan init <API_KEY>", en: "shodan init <API_KEY>" },
        { pt: "Verificar: shodan info", en: "Verify: shodan info" },
      ]},
      { titlePt: "Filtros Úteis", titleEn: "Useful Filters", items: [
        { pt: "port:22 country:PT — SSH em Portugal", en: "port:22 country:PT — SSH in Portugal" },
        { pt: "org:'Microsoft' — dispositivos da Microsoft", en: "org:'Microsoft' — Microsoft devices" },
        { pt: "vuln:CVE-2021-44228 — Log4Shell vulneráveis", en: "vuln:CVE-2021-44228 — Log4Shell vulnerable" },
      ]},
    ],
  },
  {
    name: "theHarvester",
    cmdFile: "theharvester",
    descPt: "Ferramenta de recolha de emails, subdomínios, hosts, nomes de funcionários e portas abertas a partir de fontes públicas.",
    descEn: "Tool for gathering emails, subdomains, hosts, employee names and open ports from public sources.",
    stepsPt: ["Instalar via pip ou usar versão do Kali", "Definir domínio alvo", "Escolher fontes de dados (Google, Bing, LinkedIn)", "Executar pesquisa", "Exportar resultados"],
    stepsEn: ["Install via pip or use Kali version", "Define target domain", "Choose data sources (Google, Bing, LinkedIn)", "Run search", "Export results"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Kali: pré-instalado", en: "Kali: pre-installed" },
        { pt: "pip install theHarvester", en: "pip install theHarvester" },
        { pt: "git clone https://github.com/laramies/theHarvester.git", en: "git clone https://github.com/laramies/theHarvester.git" },
      ]},
      { titlePt: "Configuração de APIs", titleEn: "API Configuration", items: [
        { pt: "Editar /etc/theHarvester/api-keys.yaml", en: "Edit /etc/theHarvester/api-keys.yaml" },
        { pt: "Adicionar chaves: Shodan, Hunter.io, SecurityTrails", en: "Add keys: Shodan, Hunter.io, SecurityTrails" },
      ]},
    ],
  },
  {
    name: "SpiderFoot",
    cmdFile: "spiderfoot",
    descPt: "Ferramenta de automação OSINT que recolhe dados de mais de 200 fontes públicas. Interface web integrada.",
    descEn: "OSINT automation tool collecting data from 200+ public sources. Built-in web interface.",
    stepsPt: ["Instalar via pip ou Docker", "Aceder à interface web", "Criar novo scan com domínio/IP/email", "Configurar módulos", "Analisar resultados no grafo"],
    stepsEn: ["Install via pip or Docker", "Access web interface", "Create new scan with domain/IP/email", "Configure modules", "Analyze results in graph"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "pip install spiderfoot", en: "pip install spiderfoot" },
        { pt: "Docker: docker run -p 5001:5001 spiderfoot", en: "Docker: docker run -p 5001:5001 spiderfoot" },
        { pt: "Aceder: http://localhost:5001", en: "Access: http://localhost:5001" },
      ]},
      { titlePt: "Configuração de Módulos", titleEn: "Module Configuration", items: [
        { pt: "Settings > API Keys — configurar chaves de APIs", en: "Settings > API Keys — configure API keys" },
        { pt: "Ativar/desativar módulos conforme necessidade", en: "Enable/disable modules as needed" },
        { pt: "Configurar scan types: passive, active, all", en: "Configure scan types: passive, active, all" },
      ]},
    ],
  },
  {
    name: "Recon-ng",
    cmdFile: "recon-ng",
    descPt: "Framework modular de reconhecimento web escrito em Python. Similar ao Metasploit mas para OSINT.",
    descEn: "Modular web reconnaissance framework written in Python. Similar to Metasploit but for OSINT.",
    stepsPt: ["Instalar via pip ou apt", "Criar workspace", "Instalar módulos do marketplace", "Configurar chaves API", "Executar módulos de reconhecimento"],
    stepsEn: ["Install via pip or apt", "Create workspace", "Install modules from marketplace", "Configure API keys", "Run reconnaissance modules"],
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Kali: pré-instalado — recon-ng para iniciar", en: "Kali: pre-installed — recon-ng to start" },
        { pt: "pip install recon-ng", en: "pip install recon-ng" },
        { pt: "apt install recon-ng", en: "apt install recon-ng" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "workspaces create <nome> — criar workspace", en: "workspaces create <name> — create workspace" },
        { pt: "marketplace install all — instalar todos os módulos", en: "marketplace install all — install all modules" },
        { pt: "keys add shodan_api <KEY> — adicionar API key", en: "keys add shodan_api <KEY> — add API key" },
      ]},
    ],
  },
];

const osintFlashcards: Flashcard[] = [
  { frontPt: "O que é OSINT?", frontEn: "What is OSINT?", backPt: "Open Source Intelligence — recolha e análise de informação de fontes públicas e acessíveis.", backEn: "Open Source Intelligence — collection and analysis of information from public and accessible sources." },
  { frontPt: "O que é o Shodan?", frontEn: "What is Shodan?", backPt: "Motor de pesquisa que indexa dispositivos ligados à Internet (servidores, webcams, IoT, SCADA).", backEn: "Search engine that indexes Internet-connected devices (servers, webcams, IoT, SCADA)." },
  { frontPt: "O que é footprinting?", frontEn: "What is footprinting?", backPt: "Fase de reconhecimento onde se recolhe informação sobre um alvo antes de um teste de segurança.", backEn: "Reconnaissance phase where information about a target is gathered before a security test." },
  { frontPt: "O que é Google Dorking?", frontEn: "What is Google Dorking?", backPt: "Técnica que usa operadores avançados do Google para encontrar informação sensível exposta.", backEn: "Technique using advanced Google operators to find exposed sensitive information." },
  { frontPt: "O que é o Maltego?", frontEn: "What is Maltego?", backPt: "Ferramenta de análise de ligações que cria grafos visuais de relações entre entidades.", backEn: "Link analysis tool that creates visual graphs of relationships between entities." },
  { frontPt: "O que são transforms no Maltego?", frontEn: "What are transforms in Maltego?", backPt: "Módulos que consultam fontes de dados e devolvem entidades relacionadas para análise.", backEn: "Modules that query data sources and return related entities for analysis." },
  { frontPt: "O que é theHarvester?", frontEn: "What is theHarvester?", backPt: "Ferramenta que recolhe emails, subdomínios e hosts de fontes públicas como Google, Bing, LinkedIn.", backEn: "Tool that gathers emails, subdomains and hosts from public sources like Google, Bing, LinkedIn." },
  { frontPt: "O que é SpiderFoot?", frontEn: "What is SpiderFoot?", backPt: "Ferramenta de automação OSINT com mais de 200 módulos e interface web integrada.", backEn: "OSINT automation tool with 200+ modules and built-in web interface." },
  { frontPt: "O que é Recon-ng?", frontEn: "What is Recon-ng?", backPt: "Framework modular de reconhecimento web, semelhante ao Metasploit, focado em OSINT.", backEn: "Modular web reconnaissance framework, similar to Metasploit, focused on OSINT." },
  { frontPt: "O que é WHOIS?", frontEn: "What is WHOIS?", backPt: "Protocolo e serviço que permite consultar informação sobre o registo de domínios e IPs.", backEn: "Protocol and service for querying domain and IP registration information." },
];

export default function OSINTPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  useEffect(() => {
    osintTools.forEach((tool) => {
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
          OSINT
        </h1>
        <p className="text-muted-foreground">
          {t(
            "Open Source Intelligence — ferramentas essenciais de reconhecimento e inteligência de fontes abertas.",
            "Open Source Intelligence — essential reconnaissance and open-source intelligence tools."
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
          {osintTools.map((tool) => (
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
            tools={osintTools.map(t2 => ({ name: t2.name, cmdFile: t2.cmdFile }))}
            commandsData={commandsData}
          />
        </TabsContent>

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <QuizCard jsonPath="/quiz-data/osint.json" titlePt="Quiz OSINT (1000 Perguntas)" titleEn="OSINT Quiz (1000 Questions)" sessionSize={20} />
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={osintFlashcards} titlePt="Flashcards — OSINT" titleEn="Flashcards — OSINT" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
