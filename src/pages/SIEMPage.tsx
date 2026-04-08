import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { CommandList, Command } from "@/components/CommandList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const siemTools = [
  {
    name: "Splunk",
    descPt: "Plataforma líder de mercado para análise de dados de segurança. Oferece pesquisa, monitorização e análise em tempo real.",
    descEn: "Market-leading platform for security data analysis. Offers real-time search, monitoring and analysis.",
    stepsPt: ["Instalar via Docker ou pacote oficial", "Configurar inputs (syslog, ficheiros, APIs)", "Criar índices para diferentes fontes", "Usar SPL (Search Processing Language) para queries", "Configurar alertas e dashboards"],
    stepsEn: ["Install via Docker or official package", "Configure inputs (syslog, files, APIs)", "Create indexes for different sources", "Use SPL (Search Processing Language) for queries", "Configure alerts and dashboards"],
    cmdFile: "splunk",
  },
  {
    name: "Wazuh",
    descPt: "Plataforma open-source de deteção de ameaças, monitorização de integridade e resposta a incidentes. Gratuito e muito usado.",
    descEn: "Open-source platform for threat detection, integrity monitoring and incident response. Free and widely used.",
    stepsPt: ["Instalar Wazuh Server (pode ser via Docker)", "Instalar agentes nos endpoints", "Configurar regras de deteção", "Integrar com Elastic Stack para visualização", "Configurar Active Response para ações automáticas"],
    stepsEn: ["Install Wazuh Server (can use Docker)", "Install agents on endpoints", "Configure detection rules", "Integrate with Elastic Stack for visualization", "Configure Active Response for automated actions"],
    cmdFile: "wazuh",
  },
  {
    name: "IBM QRadar",
    descPt: "SIEM empresarial da IBM com correlação avançada de eventos e análise de comportamento.",
    descEn: "IBM enterprise SIEM with advanced event correlation and behavior analysis.",
    stepsPt: ["Disponível como Community Edition gratuita", "Configurar log sources", "Criar regras de correlação", "Analisar offenses (incidentes correlacionados)", "Usar AQL (Ariel Query Language) para pesquisas"],
    stepsEn: ["Available as free Community Edition", "Configure log sources", "Create correlation rules", "Analyze offenses (correlated incidents)", "Use AQL (Ariel Query Language) for searches"],
    cmdFile: "qradar",
  },
  {
    name: "Elastic SIEM (ELK)",
    descPt: "Stack open-source (Elasticsearch, Logstash, Kibana) muito usado para SIEM. Flexível e extensível.",
    descEn: "Open-source stack (Elasticsearch, Logstash, Kibana) widely used for SIEM. Flexible and extensible.",
    stepsPt: ["Instalar Elasticsearch, Logstash e Kibana", "Configurar Beats para recolha de logs", "Criar index patterns no Kibana", "Usar KQL para pesquisas", "Ativar Security app para funcionalidades SIEM"],
    stepsEn: ["Install Elasticsearch, Logstash and Kibana", "Configure Beats for log collection", "Create index patterns in Kibana", "Use KQL for searches", "Enable Security app for SIEM features"],
    cmdFile: "elastic",
  },
];

const siemFlashcards: Flashcard[] = [
  { frontPt: "O que é um SIEM?", frontEn: "What is a SIEM?", backPt: "Sistema que recolhe, normaliza e correlaciona logs de múltiplas fontes para detetar ameaças de segurança em tempo real.", backEn: "System that collects, normalizes and correlates logs from multiple sources to detect security threats in real-time." },
  { frontPt: "O que é SPL?", frontEn: "What is SPL?", backPt: "Search Processing Language — linguagem do Splunk. Exemplo: index=main sourcetype=syslog | stats count by host", backEn: "Search Processing Language — Splunk's language. Example: index=main sourcetype=syslog | stats count by host" },
  { frontPt: "O que é correlação de eventos?", frontEn: "What is event correlation?", backPt: "Processo de analisar múltiplos eventos de diferentes fontes para identificar padrões que indiquem um incidente de segurança.", backEn: "Process of analyzing multiple events from different sources to identify patterns indicating a security incident." },
  { frontPt: "O que são Beats (ELK)?", frontEn: "What are Beats (ELK)?", backPt: "Agentes leves de recolha de dados: Filebeat (logs), Metricbeat (métricas), Packetbeat (rede), Winlogbeat (Windows).", backEn: "Lightweight data collection agents: Filebeat (logs), Metricbeat (metrics), Packetbeat (network), Winlogbeat (Windows)." },
];

export default function SIEMPage() {
  const { t } = useLang();
  const [commandsData, setCommandsData] = useState<Record<string, Command[]>>({});

  useEffect(() => {
    siemTools.forEach((tool) => {
      fetch(`/commands/${tool.cmdFile}.json`)
        .then((r) => r.json())
        .then((data) => setCommandsData((prev) => ({ ...prev, [tool.cmdFile]: data })));
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
          {t("Ferramentas SIEM", "SIEM Tools")}
        </h1>
        <p className="text-muted-foreground">
          {t("Aprende a trabalhar com as ferramentas SIEM mais utilizadas no mercado.", "Learn to work with the most used SIEM tools in the market.")}
        </p>
      </div>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          <TabsTrigger value="tools">{t("Ferramentas", "Tools")}</TabsTrigger>
          <TabsTrigger value="commands">{t("Comandos", "Commands")}</TabsTrigger>
          <TabsTrigger value="quizzes">{t("Quizzes", "Quizzes")}</TabsTrigger>
          <TabsTrigger value="flashcards">{t("Flashcards", "Flashcards")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-6 mt-6">
          {siemTools.map((tool) => (
            <div key={tool.name} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono font-semibold text-cyber-blue text-lg mb-2">{tool.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(tool.descPt, tool.descEn)}</p>
              <h4 className="font-mono text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                {t("Como começar", "Getting started")}
              </h4>
              <ol className="space-y-1.5">
                {(t(tool.stepsPt.join("||"), tool.stepsEn.join("||"))).split("||").map((step, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary font-mono text-xs mt-0.5">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="commands" className="space-y-6 mt-6">
          {siemTools.map((tool) => (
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

        <TabsContent value="quizzes" className="space-y-6 mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { file: "splunk", label: "Splunk" },
              { file: "wazuh", label: "Wazuh" },
              { file: "qradar", label: "QRadar" },
              { file: "elastic", label: "Elastic SIEM" },
            ].map((t2) => (
              <div key={t2.file} className="p-4 rounded-lg border border-border bg-card">
                <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t2.label} — 50 {t("Perguntas", "Questions")}</h3>
                <QuizCard jsonPath={`/quiz-data/${t2.file}.json`} titlePt={`Quiz ${t2.label}`} titleEn={`${t2.label} Quiz`} sessionSize={20} />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h3 className="font-mono text-sm font-semibold text-primary mb-2">{t("Quiz Completo — 1000 Perguntas", "Full Quiz — 1000 Questions")}</h3>
            <QuizCard jsonPath="/quiz-data/siem.json" titlePt="Quiz SIEM Completo" titleEn="Full SIEM Quiz" sessionSize={20} />
          </div>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-6">
          <FlashcardDeck cards={siemFlashcards} titlePt="Flashcards — SIEM" titleEn="Flashcards — SIEM" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
