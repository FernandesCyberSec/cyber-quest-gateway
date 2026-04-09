import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { ConfigPdfButton } from "@/components/ConfigPdfButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tools = [
  {
    name: "Nmap",
    cmdFile: "nmap",
    descPt: "Scanner de rede open-source para descoberta de hosts, portas e serviços.",
    descEn: "Open-source network scanner for host, port and service discovery.",
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Linux: sudo apt install nmap", en: "Linux: sudo apt install nmap" },
        { pt: "macOS: brew install nmap", en: "macOS: brew install nmap" },
        { pt: "Windows: descarregar de nmap.org/download", en: "Windows: download from nmap.org/download" },
        { pt: "Verificar: nmap --version", en: "Verify: nmap --version" },
      ]},
      { titlePt: "Configuração e Uso", titleEn: "Configuration & Usage", items: [
        { pt: "Scripts NSE em /usr/share/nmap/scripts/", en: "NSE scripts at /usr/share/nmap/scripts/" },
        { pt: "Atualizar scripts: sudo nmap --script-updatedb", en: "Update scripts: sudo nmap --script-updatedb" },
        { pt: "Perfis de scan: -T0 (paranoid) a -T5 (insane)", en: "Scan profiles: -T0 (paranoid) to -T5 (insane)" },
        { pt: "Output: -oN (normal), -oX (XML), -oG (grepable), -oA (todos)", en: "Output: -oN (normal), -oX (XML), -oG (grepable), -oA (all)" },
      ]},
    ],
  },
  {
    name: "Wireshark",
    cmdFile: "wireshark",
    descPt: "Analisador de protocolos de rede. Captura e analisa pacotes em tempo real.",
    descEn: "Network protocol analyzer. Captures and analyzes packets in real-time.",
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Linux: sudo apt install wireshark", en: "Linux: sudo apt install wireshark" },
        { pt: "Permissões: sudo usermod -aG wireshark $USER", en: "Permissions: sudo usermod -aG wireshark $USER" },
        { pt: "CLI: tshark (versão linha de comandos)", en: "CLI: tshark (command-line version)" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "Edit > Preferences > Protocols — configurar dissectors", en: "Edit > Preferences > Protocols — configure dissectors" },
        { pt: "Capture filters: definir antes da captura (BPF syntax)", en: "Capture filters: define before capture (BPF syntax)" },
        { pt: "Display filters: aplicar durante análise (ex: http.request)", en: "Display filters: apply during analysis (e.g., http.request)" },
        { pt: "Perfis: criar em Edit > Configuration Profiles", en: "Profiles: create in Edit > Configuration Profiles" },
      ]},
    ],
  },
  {
    name: "Burp Suite",
    cmdFile: "burpsuite",
    descPt: "Plataforma de testes de segurança web. Inclui proxy, scanner e diversas ferramentas.",
    descEn: "Web security testing platform. Includes proxy, scanner and various tools.",
    configSections: [
      { titlePt: "Instalação e Setup", titleEn: "Installation & Setup", items: [
        { pt: "Descarregar Community Edition em portswigger.net", en: "Download Community Edition from portswigger.net" },
        { pt: "Java necessário: sudo apt install default-jre", en: "Java required: sudo apt install default-jre" },
        { pt: "Proxy listener: 127.0.0.1:8080 (padrão)", en: "Proxy listener: 127.0.0.1:8080 (default)" },
      ]},
      { titlePt: "Configuração do Browser", titleEn: "Browser Configuration", items: [
        { pt: "Configurar proxy do browser para 127.0.0.1:8080", en: "Configure browser proxy to 127.0.0.1:8080" },
        { pt: "Instalar certificado CA: http://burp em browser com proxy ativo", en: "Install CA certificate: http://burp in browser with active proxy" },
        { pt: "FoxyProxy: extensão recomendada para alternar proxy", en: "FoxyProxy: recommended extension to toggle proxy" },
        { pt: "Scope: Target > Scope > Add para limitar análise", en: "Scope: Target > Scope > Add to limit analysis" },
      ]},
    ],
  },
  {
    name: "Metasploit",
    cmdFile: "metasploit",
    descPt: "Framework de penetration testing. Contém exploits, payloads e ferramentas auxiliares.",
    descEn: "Penetration testing framework. Contains exploits, payloads and auxiliary tools.",
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Kali: pré-instalado. Atualizar: sudo apt update && sudo apt install metasploit-framework", en: "Kali: pre-installed. Update: sudo apt update && sudo apt install metasploit-framework" },
        { pt: "Outros Linux: curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && chmod 755 msfinstall && ./msfinstall", en: "Other Linux: curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && chmod 755 msfinstall && ./msfinstall" },
        { pt: "Iniciar BD: sudo msfdb init", en: "Initialize DB: sudo msfdb init" },
      ]},
      { titlePt: "Configuração", titleEn: "Configuration", items: [
        { pt: "Iniciar consola: msfconsole", en: "Start console: msfconsole" },
        { pt: "Base de dados: db_status para verificar ligação PostgreSQL", en: "Database: db_status to check PostgreSQL connection" },
        { pt: "Workspaces: workspace -a <nome> para organizar projetos", en: "Workspaces: workspace -a <name> to organize projects" },
        { pt: "Atualizar: msfupdate", en: "Update: msfupdate" },
      ]},
    ],
  },
  {
    name: "Hashcat / John",
    cmdFile: "hashcat",
    descPt: "Ferramentas de cracking de passwords para testes de segurança.",
    descEn: "Password cracking tools for security testing.",
    configSections: [
      { titlePt: "Instalação", titleEn: "Installation", items: [
        { pt: "Hashcat: sudo apt install hashcat", en: "Hashcat: sudo apt install hashcat" },
        { pt: "John the Ripper: sudo apt install john", en: "John the Ripper: sudo apt install john" },
        { pt: "GPU drivers: instalar drivers NVIDIA/AMD para aceleração", en: "GPU drivers: install NVIDIA/AMD drivers for acceleration" },
      ]},
      { titlePt: "Configuração e Wordlists", titleEn: "Configuration & Wordlists", items: [
        { pt: "Wordlist padrão: /usr/share/wordlists/rockyou.txt", en: "Default wordlist: /usr/share/wordlists/rockyou.txt" },
        { pt: "Descomprimir rockyou: sudo gunzip /usr/share/wordlists/rockyou.txt.gz", en: "Decompress rockyou: sudo gunzip /usr/share/wordlists/rockyou.txt.gz" },
        { pt: "Hashcat: identificar tipo de hash com hashid ou hash-identifier", en: "Hashcat: identify hash type with hashid or hash-identifier" },
        { pt: "Regras: /usr/share/hashcat/rules/ para manipulação de wordlists", en: "Rules: /usr/share/hashcat/rules/ for wordlist manipulation" },
      ]},
    ],
  },
];

const toolsFlashcards: Flashcard[] = [
  { frontPt: "O que é um scan SYN?", frontEn: "What is a SYN scan?", backPt: "Scan 'stealth' que envia pacotes SYN sem completar o handshake TCP. Mais rápido e menos detetável.", backEn: "Stealth scan that sends SYN packets without completing the TCP handshake. Faster and less detectable." },
  { frontPt: "O que é um proxy de interceção?", frontEn: "What is an interception proxy?", backPt: "Ferramenta (ex: Burp Suite) entre browser e servidor, permitindo ver e modificar pedidos HTTP/HTTPS.", backEn: "Tool (e.g., Burp Suite) between browser and server, allowing to view and modify HTTP/HTTPS requests." },
  { frontPt: "O que é um exploit?", frontEn: "What is an exploit?", backPt: "Código ou técnica que tira partido de uma vulnerabilidade num sistema.", backEn: "Code or technique that takes advantage of a vulnerability in a system." },
];

export default function FerramentasPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  useEffect(() => {
    tools.forEach((tool) => {
      fetch(`/commands/${tool.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [tool.cmdFile]: data })));
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Ferramentas de Segurança", "Security Tools")}
        </h1>
        <p className="text-muted-foreground">
          {t("Ferramentas essenciais para o dia a dia em cibersegurança.", "Essential tools for daily cybersecurity work.")}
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
          {tools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-mono font-semibold text-warning text-lg">{tool.name}</h3>
                {commandsData[tool.cmdFile] && (
                  <ConfigPdfButton data={{
                    toolName: tool.name,
                    configSections: tool.configSections,
                    commands: commandsData[tool.cmdFile],
                  }} />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>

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
          {tools.map((tool) => (
            commandsData[tool.cmdFile] && (
              <CommandList
                key={tool.cmdFile}
                commands={commandsData[tool.cmdFile]}
                titlePt={`${tool.name} — 50 Comandos Mais Usados`}
                titleEn={`${tool.name} — 50 Most Used Commands`}
                showCount={50}
                pdfTitlePt={`${tool.name} — 100 Comandos Mais Usados`}
                pdfTitleEn={`${tool.name} — 100 Most Used Commands`}
              />
            )
          ))}
        </TabsContent>

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { file: "nmap", label: "Nmap" },
              { file: "wireshark", label: "Wireshark" },
              { file: "burpsuite", label: "Burp Suite" },
              { file: "metasploit", label: "Metasploit" },
              { file: "hashcat", label: "Hashcat / John" },
            ].map((t2) => (
              <div key={t2.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t2.label} — 50 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${t2.file}.json`} titlePt={`Quiz ${t2.label}`} titleEn={`${t2.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <QuizCard jsonPath="/quiz-data/ferramentas.json" titlePt="Quiz Ferramentas Completo" titleEn="Full Tools Quiz" sessionSize={20} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={toolsFlashcards} titlePt="Flashcards — Ferramentas" titleEn="Flashcards — Tools" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
