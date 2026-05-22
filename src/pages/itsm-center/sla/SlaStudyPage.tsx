import { useState } from "react";
import { ItsmShell } from "../ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { GraduationCap } from "lucide-react";

const TOOLS = [
  { id: "nis2", labelPt: "NIS2 (janelas)", labelEn: "NIS2 (windows)", flash: "/flashcard-data/nis2.json", quiz: "/quiz-data/nis2.json" },
  { id: "cvss", labelPt: "CVSS → prazo", labelEn: "CVSS → deadline", flash: "/flashcard-data/cvss.json", quiz: "/quiz-data/cvss.json" },
  { id: "soc", labelPt: "Triagem SOC", labelEn: "SOC triage", flash: "/flashcard-data/soc-triage.json", quiz: "/quiz-data/soc-triage.json" },
  { id: "phish", labelPt: "Phishing takedown", labelEn: "Phishing takedown", flash: "/flashcard-data/phishing.json", quiz: "/quiz-data/phishing-takedown.json" },
  { id: "patch", labelPt: "Patching", labelEn: "Patching", flash: "/flashcard-data/patch-mgmt.json", quiz: "/quiz-data/patch-mgmt.json" },
];

export default function SlaStudyPage() {
  const { t, pick } = useLang();
  const [tool, setTool] = useState(TOOLS[0].id);
  const current = TOOLS.find((x) => x.id === tool)!;

  return (
    <ItsmShell>
      <header className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-cyan-500/15 p-2.5 ring-1 ring-cyan-500/30">
          <GraduationCap className="h-5 w-5 text-cyan-400" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono">ITSM · SLA · Aprender</div>
          <h1 className="text-2xl font-bold">{t("Estudar Ferramentas SLA", "Study SLA Tools")}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t("Flashcards e quizzes para dominar cada calculadora.", "Flashcards and quizzes to master each calculator.")}
          </p>
        </div>
      </header>

      <Tabs value={tool} onValueChange={setTool} className="w-full">
        <TabsList className="bg-secondary flex-wrap h-auto">
          {TOOLS.map((x) => (
            <TabsTrigger key={x.id} value={x.id}>{pick(x.labelPt, x.labelEn)}</TabsTrigger>
          ))}
        </TabsList>
        {TOOLS.map((x) => (
          <TabsContent key={x.id} value={x.id} className="mt-4 space-y-6">
            <FlashcardDeck
              jsonPath={x.flash}
              titlePt={`Flashcards — ${x.labelPt}`}
              titleEn={`Flashcards — ${x.labelEn}`}
            />
            <QuizCard
              jsonPath={x.quiz}
              titlePt={`Quiz — ${x.labelPt}`}
              titleEn={`Quiz — ${x.labelEn}`}
              sessionSize={20}
            />
          </TabsContent>
        ))}
      </Tabs>

      <p className="mt-6 text-xs text-muted-foreground">
        {t(
          "Conteúdo educativo. Calibra com o teu playbook e contexto regulatório antes de aplicar.",
          "Educational content. Calibrate with your playbook and regulatory context before applying.",
        )}{" "}
        — <span className="font-mono">/itsm-center/sla/study</span>
      </p>

      <p className="text-xs text-muted-foreground mt-2">
        {t("Última atualização", "Last updated")}: {current.labelPt}
      </p>
    </ItsmShell>
  );
}
