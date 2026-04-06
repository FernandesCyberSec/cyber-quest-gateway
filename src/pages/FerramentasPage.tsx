import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tools = [
  {
    name: "Nmap",
    descPt: "Scanner de rede open-source para descoberta de hosts, portas e serviços. Ferramenta fundamental de reconhecimento.",
    descEn: "Open-source network scanner for host, port and service discovery. Fundamental reconnaissance tool.",
    cmdsPt: ["nmap -sV <ip> — Deteção de versão de serviços", "nmap -sS <ip> — TCP SYN scan (stealth)", "nmap -O <ip> — Deteção de sistema operativo", "nmap -sC <ip> — Scripts NSE padrão", "nmap -A <ip> — Scan agressivo completo"],
    cmdsEn: ["nmap -sV <ip> — Service version detection", "nmap -sS <ip> — TCP SYN scan (stealth)", "nmap -O <ip> — OS detection", "nmap -sC <ip> — Default NSE scripts", "nmap -A <ip> — Aggressive full scan"],
  },
  {
    name: "Wireshark",
    descPt: "Analisador de protocolos de rede. Captura e analisa pacotes em tempo real. Essencial para análise de tráfego.",
    descEn: "Network protocol analyzer. Captures and analyzes packets in real-time. Essential for traffic analysis.",
    cmdsPt: ["Filtros: http, tcp.port==443, ip.addr==x.x.x.x", "Seguir streams TCP/HTTP para ver conversas", "Estatísticas > Endpoints para visão geral", "Exportar objetos HTTP para análise de ficheiros", "Colorir regras para identificar padrões"],
    cmdsEn: ["Filters: http, tcp.port==443, ip.addr==x.x.x.x", "Follow TCP/HTTP streams to see conversations", "Statistics > Endpoints for overview", "Export HTTP objects for file analysis", "Coloring rules to identify patterns"],
  },
  {
    name: "Burp Suite",
    descPt: "Plataforma de testes de segurança web. Inclui proxy, scanner e diversas ferramentas para análise de aplicações web.",
    descEn: "Web security testing platform. Includes proxy, scanner and various tools for web application analysis.",
    cmdsPt: ["Configurar proxy no browser (127.0.0.1:8080)", "Interceptar e modificar pedidos HTTP", "Usar Repeater para testar payloads", "Scanner automático de vulnerabilidades (Pro)", "Intruder para ataques de força bruta"],
    cmdsEn: ["Configure browser proxy (127.0.0.1:8080)", "Intercept and modify HTTP requests", "Use Repeater to test payloads", "Automatic vulnerability scanner (Pro)", "Intruder for brute force attacks"],
  },
  {
    name: "Metasploit",
    descPt: "Framework de penetration testing. Contém exploits, payloads e ferramentas auxiliares para testes de segurança.",
    descEn: "Penetration testing framework. Contains exploits, payloads and auxiliary tools for security testing.",
    cmdsPt: ["msfconsole — Iniciar o Metasploit", "search <termo> — Procurar módulos", "use <módulo> — Selecionar módulo", "show options — Ver opções configuráveis", "exploit / run — Executar o módulo"],
    cmdsEn: ["msfconsole — Start Metasploit", "search <term> — Search modules", "use <module> — Select module", "show options — View configurable options", "exploit / run — Execute module"],
  },
  {
    name: "Hashcat / John the Ripper",
    descPt: "Ferramentas de cracking de passwords. Usadas em testes de segurança para avaliar a força de palavras-passe.",
    descEn: "Password cracking tools. Used in security tests to assess password strength.",
    cmdsPt: ["hashcat -m 0 hash.txt wordlist.txt — MD5", "john --wordlist=rockyou.txt hash.txt", "hashcat -m 1000 — NTLM hashes", "Suporta GPU acceleration para velocidade", "Usar com permissão — apenas em testes autorizados"],
    cmdsEn: ["hashcat -m 0 hash.txt wordlist.txt — MD5", "john --wordlist=rockyou.txt hash.txt", "hashcat -m 1000 — NTLM hashes", "Supports GPU acceleration for speed", "Use with permission — authorized tests only"],
  },
];

const toolsQuiz: QuizQuestion[] = [
  {
    questionPt: "Qual ferramenta é usada para análise de pacotes de rede?",
    questionEn: "Which tool is used for network packet analysis?",
    options: [
      { pt: "Nmap", en: "Nmap" },
      { pt: "Wireshark", en: "Wireshark" },
      { pt: "Burp Suite", en: "Burp Suite" },
      { pt: "Metasploit", en: "Metasploit" },
    ],
    correctIndex: 1,
    explanationPt: "O Wireshark é o analisador de protocolos de rede mais popular, capturando e analisando pacotes em tempo real.",
    explanationEn: "Wireshark is the most popular network protocol analyzer, capturing and analyzing packets in real-time.",
  },
  {
    questionPt: "O que faz o comando 'nmap -sV'?",
    questionEn: "What does 'nmap -sV' do?",
    options: [
      { pt: "Scan de vulnerabilidades", en: "Vulnerability scan" },
      { pt: "Deteção de versão de serviços", en: "Service version detection" },
      { pt: "Scan de sistema operativo", en: "OS scan" },
      { pt: "Scan verboso", en: "Verbose scan" },
    ],
    correctIndex: 1,
    explanationPt: "O flag -sV ativa a deteção de versão, tentando determinar o serviço e versão a correr em cada porta aberta.",
    explanationEn: "The -sV flag enables version detection, trying to determine the service and version running on each open port.",
  },
];

const toolsFlashcards: Flashcard[] = [
  { frontPt: "O que é um scan SYN?", frontEn: "What is a SYN scan?", backPt: "Scan 'stealth' que envia pacotes SYN sem completar o handshake TCP. Mais rápido e menos detetável que um connect scan.", backEn: "Stealth scan that sends SYN packets without completing the TCP handshake. Faster and less detectable than a connect scan." },
  { frontPt: "O que é um proxy de interceção?", frontEn: "What is an interception proxy?", backPt: "Ferramenta (ex: Burp Suite) que se coloca entre o browser e o servidor, permitindo ver e modificar pedidos HTTP/HTTPS.", backEn: "Tool (e.g., Burp Suite) placed between browser and server, allowing to view and modify HTTP/HTTPS requests." },
  { frontPt: "O que é um exploit?", frontEn: "What is an exploit?", backPt: "Código ou técnica que tira partido de uma vulnerabilidade num sistema para executar ações não autorizadas.", backEn: "Code or technique that takes advantage of a vulnerability in a system to execute unauthorized actions." },
];

export default function FerramentasPage() {
  const { t } = useLang();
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
        <TabsList className="bg-secondary">
          <TabsTrigger value="tools">{t("Ferramentas", "Tools")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-6 mt-6">
          {tools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono font-semibold text-warning text-lg mb-2">{tool.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Comandos / Dicas", "Commands / Tips")}
              </h4>
              <div className="space-y-1.5">
                {(t(tool.cmdsPt.join("||"), tool.cmdsEn.join("||"))).split("||").map((cmd, i) => (
                  <div key={i} className="text-sm font-mono text-muted-foreground bg-muted rounded px-3 py-1.5">
                    {cmd}
                  </div>
                ))}
              </div>
            </div>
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
                <QuizCard jsonPath={`/quiz-data/${t2.file}.json`} titlePt={`Quiz ${t2.label}`} titleEn={`${t2.label} Quiz`} sessionSize={10} />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <QuizCard jsonPath="/quiz-data/ferramentas.json" titlePt="Quiz Ferramentas Completo" titleEn="Full Tools Quiz" sessionSize={15} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={toolsFlashcards} titlePt="Flashcards — Ferramentas" titleEn="Flashcards — Tools" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
