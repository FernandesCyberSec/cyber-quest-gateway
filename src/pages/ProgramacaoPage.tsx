import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, ChevronDown, ChevronUp } from "lucide-react";

const languages = [
  {
    name: "Python", color: "text-primary", cmdFile: "python",
    descPt: "A linguagem mais usada em cibersegurança. Essencial para automação, scripting, análise de malware e ferramentas de segurança.",
    descEn: "The most used language in cybersecurity. Essential for automation, scripting, malware analysis and security tools.",
    usesPt: ["Automação de tarefas de segurança", "Scripting para pentesting", "Análise de malware", "Desenvolvimento de ferramentas (Scapy, Requests, Paramiko)", "Machine Learning para deteção de anomalias"],
    usesEn: ["Security task automation", "Pentesting scripting", "Malware analysis", "Tool development (Scapy, Requests, Paramiko)", "ML for anomaly detection"],
  },
  {
    name: "SQL", color: "text-cyber-blue", cmdFile: "sql",
    descPt: "Fundamental para análise de logs em SIEMs, investigação forense e compreensão de vulnerabilidades como SQL Injection.",
    descEn: "Fundamental for SIEM log analysis, forensic investigation and understanding vulnerabilities like SQL Injection.",
    usesPt: ["Queries em SIEMs (Splunk SPL, QRadar AQL)", "Análise forense de bases de dados", "Compreensão de SQL Injection", "Gestão de bases de dados de vulnerabilidades"],
    usesEn: ["SIEM queries (Splunk SPL, QRadar AQL)", "Database forensic analysis", "Understanding SQL Injection", "Vulnerability database management"],
  },
  {
    name: "Bash / Shell Scripting", color: "text-warning", cmdFile: "bash",
    descPt: "Indispensável para trabalhar em Linux. Automação de tarefas, gestão de sistemas e scripting rápido.",
    descEn: "Indispensable for working in Linux. Task automation, system management and quick scripting.",
    usesPt: ["Automação em Linux/Unix", "Análise rápida de logs", "Configuração de firewalls (iptables)", "Scripting para incident response"],
    usesEn: ["Linux/Unix automation", "Quick log analysis", "Firewall configuration (iptables)", "Incident response scripting"],
  },
  {
    name: "Rust", color: "text-cyber-purple", cmdFile: "rust",
    descPt: "Linguagem moderna com foco em segurança de memória. Cada vez mais usada em ferramentas de segurança e sistemas seguros.",
    descEn: "Modern language focused on memory safety. Increasingly used in security tools and secure systems.",
    usesPt: ["Ferramentas de segurança de alto desempenho", "Substituição de C/C++ em software crítico", "Memory safety sem garbage collector"],
    usesEn: ["High-performance security tool development", "Replacing C/C++ in critical software", "Memory safety without garbage collector"],
  },
  {
    name: "PowerShell", color: "text-foreground", cmdFile: "powershell",
    descPt: "Essencial para ambientes Windows. Usado em administração de sistemas, Active Directory e resposta a incidentes.",
    descEn: "Essential for Windows environments. Used in system administration, Active Directory and incident response.",
    usesPt: ["Gestão de Active Directory", "Análise forense em Windows", "Automação de tarefas Windows", "Incident response e threat hunting"],
    usesEn: ["Active Directory management", "Windows forensic analysis", "Windows task automation", "Incident response and threat hunting"],
  },
];

export default function ProgramacaoPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});
  const [expandedCmds, setExpandedCmds] = useState<string | null>(null);

  useEffect(() => {
    languages.forEach((lang) => {
      fetch(`/commands/${lang.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [lang.cmdFile]: data })));
    });
  }, []);

  const toggleCmds = (cmdFile: string) => {
    setExpandedCmds(expandedCmds === cmdFile ? null : cmdFile);
  };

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
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="overview">{t("Resumo", "Overview")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {languages.map((lang) => (
            <div key={lang.name} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className={`font-mono font-semibold text-lg ${lang.color}`}>{lang.name}</h3>
                <button
                  onClick={() => toggleCmds(lang.cmdFile)}
                  className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors shrink-0"
                  aria-label={`${t("Comandos", "Commands")}: ${lang.name}`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  {t("Comandos", "Commands")}
                  {expandedCmds === lang.cmdFile
                    ? <ChevronUp className="h-3 w-3" />
                    : <ChevronDown className="h-3 w-3" />
                  }
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{t(lang.descPt, lang.descEn)}</p>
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
              {expandedCmds === lang.cmdFile && commandsData[lang.cmdFile] && (
                <div className="mt-4 pt-4 border-t border-border">
                  <CommandList
                    commands={commandsData[lang.cmdFile]}
                    titlePt={`${lang.name} — 50 Comandos Mais Usados`}
                    titleEn={`${lang.name} — 50 Most Used Commands`}
                    showCount={50}
                    pdfTitlePt={`${lang.name} — Todos os Comandos`}
                    pdfTitleEn={`${lang.name} — All Commands`}
                  />
                </div>
              )}
            </div>
          ))}
        </TabsContent>

        <TabsContent value="quiz" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { file: "python", label: "Python" },
              { file: "sql", label: "SQL" },
              { file: "bash", label: "Bash" },
              { file: "rust", label: "Rust" },
              { file: "powershell", label: "PowerShell" },
            ].map((lang) => (
              <div key={lang.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{lang.label} — 1000 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${lang.file}.json`} titlePt={`Quiz ${lang.label}`} titleEn={`${lang.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck jsonPath="/flashcard-data/programacao.json" titlePt="Flashcards — Programação (1000)" titleEn="Flashcards — Programming (1000)" />
        </TabsContent>
      </Tabs>

      <p className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
        {t(
          "Conteúdo exclusivamente para fins educativos. Em conformidade com os direitos de autor e legislação em vigor.",
          "Content exclusively for educational purposes. In compliance with copyright and applicable legislation."
        )}
      </p>
    </div>
  );
}