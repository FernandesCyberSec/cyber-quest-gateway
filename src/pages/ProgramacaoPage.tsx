import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const languages = [
  {
    name: "Python",
    color: "text-primary",
    descPt: "A linguagem mais usada em cibersegurança. Essencial para automação, scripting, análise de malware e ferramentas de segurança.",
    descEn: "The most used language in cybersecurity. Essential for automation, scripting, malware analysis and security tools.",
    usesPt: ["Automação de tarefas de segurança", "Scripting para pentesting", "Análise de malware", "Desenvolvimento de ferramentas (Scapy, Requests, Paramiko)", "Machine Learning para deteção de anomalias"],
    usesEn: ["Security task automation", "Pentesting scripting", "Malware analysis", "Tool development (Scapy, Requests, Paramiko)", "ML for anomaly detection"],
    resourcesPt: ["docs.python.org — Documentação oficial", "Automate the Boring Stuff with Python (gratuito online)", "Black Hat Python — livro de referência", "TryHackMe — Python for Pentesters"],
    resourcesEn: ["docs.python.org — Official docs", "Automate the Boring Stuff with Python (free online)", "Black Hat Python — reference book", "TryHackMe — Python for Pentesters"],
  },
  {
    name: "SQL",
    color: "text-cyber-blue",
    descPt: "Fundamental para análise de logs em SIEMs, investigação forense e compreensão de vulnerabilidades como SQL Injection.",
    descEn: "Fundamental for SIEM log analysis, forensic investigation and understanding vulnerabilities like SQL Injection.",
    usesPt: ["Queries em SIEMs (Splunk SPL, QRadar AQL)", "Análise forense de bases de dados", "Compreensão de SQL Injection", "Gestão de bases de dados de vulnerabilidades", "Reporting e compliance"],
    usesEn: ["SIEM queries (Splunk SPL, QRadar AQL)", "Database forensic analysis", "Understanding SQL Injection", "Vulnerability database management", "Reporting and compliance"],
    resourcesPt: ["SQLZoo — tutorial interativo gratuito", "W3Schools SQL — referência rápida", "OWASP — SQL Injection Prevention", "PortSwigger — SQL Injection labs"],
    resourcesEn: ["SQLZoo — free interactive tutorial", "W3Schools SQL — quick reference", "OWASP — SQL Injection Prevention", "PortSwigger — SQL Injection labs"],
  },
  {
    name: "Bash / Shell Scripting",
    color: "text-warning",
    descPt: "Indispensável para trabalhar em Linux. Automação de tarefas, gestão de sistemas e scripting rápido.",
    descEn: "Indispensable for working in Linux. Task automation, system management and quick scripting.",
    usesPt: ["Automação em Linux/Unix", "Análise rápida de logs", "Configuração de firewalls (iptables)", "Scripting para incident response", "Cron jobs e monitorização"],
    usesEn: ["Linux/Unix automation", "Quick log analysis", "Firewall configuration (iptables)", "Incident response scripting", "Cron jobs and monitoring"],
    resourcesPt: ["Linux Command Line — William Shotts (gratuito)", "explainshell.com — explica comandos", "OverTheWire Bandit — wargame para aprender Linux"],
    resourcesEn: ["Linux Command Line — William Shotts (free)", "explainshell.com — explains commands", "OverTheWire Bandit — wargame to learn Linux"],
  },
  {
    name: "Rust",
    color: "text-cyber-purple",
    descPt: "Linguagem moderna com foco em segurança de memória. Cada vez mais usada em ferramentas de segurança e sistemas seguros.",
    descEn: "Modern language focused on memory safety. Increasingly used in security tools and secure systems.",
    usesPt: ["Desenvolvimento de ferramentas de segurança de alto desempenho", "Substituição de C/C++ em software crítico", "Memory safety sem garbage collector", "Projetos como Firecracker (AWS) e Servo"],
    usesEn: ["High-performance security tool development", "Replacing C/C++ in critical software", "Memory safety without garbage collector", "Projects like Firecracker (AWS) and Servo"],
    resourcesPt: ["The Rust Book (doc.rust-lang.org) — gratuito", "Rustlings — exercícios interativos", "Rust by Example"],
    resourcesEn: ["The Rust Book (doc.rust-lang.org) — free", "Rustlings — interactive exercises", "Rust by Example"],
  },
  {
    name: "PowerShell",
    color: "text-foreground",
    descPt: "Essencial para ambientes Windows. Usado em administração de sistemas, Active Directory e resposta a incidentes.",
    descEn: "Essential for Windows environments. Used in system administration, Active Directory and incident response.",
    usesPt: ["Gestão de Active Directory", "Análise forense em Windows", "Automação de tarefas Windows", "Incident response e threat hunting", "Configuração de Group Policies"],
    usesEn: ["Active Directory management", "Windows forensic analysis", "Windows task automation", "Incident response and threat hunting", "Group Policy configuration"],
    resourcesPt: ["Microsoft Learn — PowerShell gratuito", "PowerShell in a Month of Lunches", "SANS PowerShell Cheat Sheet"],
    resourcesEn: ["Microsoft Learn — free PowerShell", "PowerShell in a Month of Lunches", "SANS PowerShell Cheat Sheet"],
  },
];

const progQuiz: QuizQuestion[] = [
  {
    questionPt: "Qual linguagem é mais usada para automação em cibersegurança?",
    questionEn: "Which language is most used for cybersecurity automation?",
    options: [
      { pt: "Java", en: "Java" },
      { pt: "Python", en: "Python" },
      { pt: "C#", en: "C#" },
      { pt: "Ruby", en: "Ruby" },
    ],
    correctIndex: 1,
    explanationPt: "Python é a linguagem mais popular em cibersegurança pela sua simplicidade, bibliotecas e versatilidade.",
    explanationEn: "Python is the most popular language in cybersecurity for its simplicity, libraries and versatility.",
  },
  {
    questionPt: "Que tipo de vulnerabilidade está diretamente relacionada com SQL?",
    questionEn: "What type of vulnerability is directly related to SQL?",
    options: [
      { pt: "XSS", en: "XSS" },
      { pt: "SQL Injection", en: "SQL Injection" },
      { pt: "Buffer Overflow", en: "Buffer Overflow" },
      { pt: "CSRF", en: "CSRF" },
    ],
    correctIndex: 1,
    explanationPt: "SQL Injection permite que um atacante manipule queries SQL para aceder ou modificar dados não autorizados.",
    explanationEn: "SQL Injection allows an attacker to manipulate SQL queries to access or modify unauthorized data.",
  },
  {
    questionPt: "Qual a principal vantagem do Rust para cibersegurança?",
    questionEn: "What is Rust's main advantage for cybersecurity?",
    options: [
      { pt: "É mais rápido que Assembly", en: "Faster than Assembly" },
      { pt: "Segurança de memória sem garbage collector", en: "Memory safety without garbage collector" },
      { pt: "Tem mais bibliotecas que Python", en: "Has more libraries than Python" },
      { pt: "É mais fácil de aprender", en: "Easier to learn" },
    ],
    correctIndex: 1,
    explanationPt: "O sistema de ownership do Rust previne bugs de memória como buffer overflows e use-after-free em tempo de compilação.",
    explanationEn: "Rust's ownership system prevents memory bugs like buffer overflows and use-after-free at compile time.",
  },
];

export default function ProgramacaoPage() {
  const { t } = useLang();
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Linguagens de Programação", "Programming Languages")}
        </h1>
        <p className="text-muted-foreground">
          {t("Linguagens essenciais para uma carreira em cibersegurança.", "Essential languages for a cybersecurity career.")}
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary">
          <TabsTrigger value="overview">{t("Resumo", "Overview")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {languages.map((lang) => (
            <div key={lang.name} className="rounded-lg border border-border bg-card p-5">
              <h3 className={`font-mono font-semibold text-lg mb-2 ${lang.color}`}>{lang.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(lang.descPt, lang.descEn)}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                    {t("Usos em Cibersegurança", "Cybersecurity Uses")}
                  </h4>
                  <ul className="space-y-1">
                    {(t(lang.usesPt.join("||"), lang.usesEn.join("||"))).split("||").map((use, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary">›</span>{use}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-cyber-blue font-semibold mb-2 uppercase tracking-wider">
                    {t("Recursos", "Resources")}
                  </h4>
                  <ul className="space-y-1">
                    {(t(lang.resourcesPt.join("||"), lang.resourcesEn.join("||"))).split("||").map((res, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-cyber-blue">›</span>{res}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <QuizCard questions={progQuiz} titlePt="Quiz — Programação" titleEn="Quiz — Programming" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { file: "python", labelPt: "Python", labelEn: "Python" },
              { file: "sql", labelPt: "SQL", labelEn: "SQL" },
              { file: "bash", labelPt: "Bash", labelEn: "Bash" },
              { file: "rust", labelPt: "Rust", labelEn: "Rust" },
              { file: "powershell", labelPt: "PowerShell", labelEn: "PowerShell" },
            ].map((lang) => (
              <div key={lang.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{lang.labelPt} — 1000 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${lang.file}.json`} titlePt={`Quiz ${lang.labelPt}`} titleEn={`${lang.labelEn} Quiz`} sessionSize={10} />
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
