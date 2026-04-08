import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tools = [
  { name: "Nmap", cmdFile: "nmap", descPt: "Scanner de rede open-source para descoberta de hosts, portas e serviços.", descEn: "Open-source network scanner for host, port and service discovery." },
  { name: "Wireshark", cmdFile: "wireshark", descPt: "Analisador de protocolos de rede. Captura e analisa pacotes em tempo real.", descEn: "Network protocol analyzer. Captures and analyzes packets in real-time." },
  { name: "Burp Suite", cmdFile: "burpsuite", descPt: "Plataforma de testes de segurança web. Inclui proxy, scanner e diversas ferramentas.", descEn: "Web security testing platform. Includes proxy, scanner and various tools." },
  { name: "Metasploit", cmdFile: "metasploit", descPt: "Framework de penetration testing. Contém exploits, payloads e ferramentas auxiliares.", descEn: "Penetration testing framework. Contains exploits, payloads and auxiliary tools." },
  { name: "Hashcat / John", cmdFile: "hashcat", descPt: "Ferramentas de cracking de passwords para testes de segurança.", descEn: "Password cracking tools for security testing." },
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
              <h3 className="font-mono font-semibold text-warning text-lg mb-2">{tool.name}</h3>
              <p className="text-sm text-muted-foreground">{t(tool.descPt, tool.descEn)}</p>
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
