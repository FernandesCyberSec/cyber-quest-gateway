import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, ChevronDown, ChevronUp, ExternalLink, Map, Code, FileText, Link2 } from "lucide-react";

interface ResourceData {
  roadmap: { pt: string[]; en: string[] };
  examples: { titlePt: string; titleEn: string; code: string }[];
  cheatsheet: { label: string; code: string }[];
  links: { title: string; url: string }[];
}

const languages = [
  {
    name: "Python", color: "text-primary", cmdFile: "python",
    descPt: "A linguagem mais usada em cibersegurança. Essencial para automação, scripting, análise de malware e ferramentas de segurança.",
    descEn: "The most used language in cybersecurity. Essential for automation, scripting, malware analysis and security tools.",
    usesPt: ["Automação de tarefas de segurança", "Scripting para pentesting", "Análise de malware", "Desenvolvimento de ferramentas (Scapy, Requests, Paramiko)", "Machine Learning para deteção de anomalias"],
    usesEn: ["Security task automation", "Pentesting scripting", "Malware analysis", "Tool development (Scapy, Requests, Paramiko)", "ML for anomaly detection"],
  },
  {
    name: "Go", color: "text-cyan-400", cmdFile: "go",
    descPt: "Linguagem compilada criada pela Google. Ideal para ferramentas de segurança de alto desempenho, networking e concorrência.",
    descEn: "Compiled language created by Google. Ideal for high-performance security tools, networking and concurrency.",
    usesPt: ["Ferramentas de segurança de alto desempenho", "Scanners de rede concorrentes", "APIs e microserviços seguros", "Reverse engineering e análise binária", "Container security (Docker, K8s)"],
    usesEn: ["High-performance security tools", "Concurrent network scanners", "Secure APIs and microservices", "Reverse engineering and binary analysis", "Container security (Docker, K8s)"],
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
  const { t, lang } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});
  const [expandedCmds, setExpandedCmds] = useState<string | null>(null);
  const [resources, setResources] = useState<Record<string, ResourceData> | null>(null);
  const [selectedLang, setSelectedLang] = useState("python");

  useEffect(() => {
    languages.forEach((l) => {
      fetch(`/commands/${l.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [l.cmdFile]: data })));
    });
    fetch("/programming-resources.json")
      .then((r) => r.json())
      .then(setResources)
      .catch(() => {});
  }, []);

  const toggleCmds = (cmdFile: string) => {
    setExpandedCmds(expandedCmds === cmdFile ? null : cmdFile);
  };

  const currentRes = resources?.[selectedLang];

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

      <Tabs defaultValue="recursos" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="recursos">{t("Recursos", "Resources")}</TabsTrigger>
          <TabsTrigger value="overview">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quiz">{t("Quiz", "Quiz")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        {/* Resources Tab (now first) */}
        <TabsContent value="recursos" className="space-y-6 mt-6">
          {/* Language selector */}
          <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-6">
            {languages.map((l) => (
              <button
                key={l.cmdFile}
                onClick={() => setSelectedLang(l.cmdFile)}
                className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                  selectedLang === l.cmdFile
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border/50 bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>

          {currentRes && (
            <div className="space-y-6">
              {/* Roadmap */}
              <div className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Map className="h-4 w-4 text-primary" />
                  <h3 className="font-mono font-semibold text-foreground">
                    {t("Roadmap de Aprendizagem", "Learning Roadmap")}
                  </h3>
                </div>
                <ol className="space-y-2">
                  {(lang === "pt" ? currentRes.roadmap.pt : currentRes.roadmap.en).map((step, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary font-mono text-xs mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <span>{step.replace(/^\d+\.\s*/, "")}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Practical Examples */}
              <div className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Code className="h-4 w-4 text-cyber-blue" />
                  <h3 className="font-mono font-semibold text-foreground">
                    {t("Exemplos Práticos", "Practical Examples")}
                  </h3>
                </div>
                <div className="space-y-4">
                  {currentRes.examples.map((ex, i) => (
                    <div key={i}>
                      <h4 className="text-sm font-medium text-foreground mb-1.5">
                        {t(ex.titlePt, ex.titleEn)}
                      </h4>
                      <pre className="rounded-md bg-background border border-border p-3 text-xs font-mono text-primary overflow-x-auto">
                        <code>{ex.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cheat Sheet */}
              <div className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-warning" />
                  <h3 className="font-mono font-semibold text-foreground">Cheat Sheet</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {currentRes.cheatsheet.map((item, i) => (
                    <div key={i} className="rounded-md bg-background border border-border p-3">
                      <span className="text-xs font-semibold text-foreground block mb-1.5">{item.label}</span>
                      <pre className="text-xs font-mono text-primary whitespace-pre-wrap">
                        <code>{item.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Link2 className="h-4 w-4 text-cyber-purple" />
                  <h3 className="font-mono font-semibold text-foreground">
                    {t("Recursos Úteis", "Useful Resources")}
                  </h3>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {currentRes.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-2.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors"
                      aria-label={link.title}
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      {link.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Commands Tab (was Overview) */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          {languages.map((l) => (
            <div key={l.name} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className={`font-mono font-semibold text-lg ${l.color}`}>{l.name}</h3>
                <button
                  onClick={() => toggleCmds(l.cmdFile)}
                  className="flex items-center gap-1.5 rounded-md bg-cyber-blue/20 border border-cyber-blue/30 px-3 py-1.5 text-xs font-medium text-cyber-blue hover:bg-cyber-blue/30 transition-colors shrink-0"
                  aria-label={`${t("Comandos", "Commands")}: ${l.name}`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  {t("Comandos", "Commands")}
                  {expandedCmds === l.cmdFile ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{t(l.descPt, l.descEn)}</p>
              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Usos em Cibersegurança", "Cybersecurity Uses")}
              </h4>
              <ul className="space-y-1">
                {(t(l.usesPt.join("||"), l.usesEn.join("||"))).split("||").map((use, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">›</span>{use}
                  </li>
                ))}
              </ul>
              {expandedCmds === l.cmdFile && commandsData[l.cmdFile] && (
                <div className="mt-4 pt-4 border-t border-border">
                  <CommandList
                    commands={commandsData[l.cmdFile]}
                    titlePt={`${l.name} — 50 Comandos Mais Usados`}
                    titleEn={`${l.name} — 50 Most Used Commands`}
                    showCount={50}
                    pdfTitlePt={`${l.name} — Todos os Comandos`}
                    pdfTitleEn={`${l.name} — All Commands`}
                  />
                </div>
              )}
            </div>
          ))}
        </TabsContent>

        {/* Quiz Tab */}
        <TabsContent value="quiz" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { file: "python", label: "Python" },
              { file: "go", label: "Go" },
              { file: "sql", label: "SQL" },
              { file: "bash", label: "Bash" },
              { file: "rust", label: "Rust" },
              { file: "powershell", label: "PowerShell" },
            ].map((l) => (
              <div key={l.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{l.label} — 1000 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${l.file}.json`} titlePt={`Quiz ${l.label}`} titleEn={`${l.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Flashcards Tab */}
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
