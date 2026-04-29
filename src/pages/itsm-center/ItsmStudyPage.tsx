import { useParams } from "react-router-dom";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";
import { ClipboardList, GraduationCap } from "lucide-react";
import { QuizCard } from "@/components/QuizCard";
import { FlashcardDeck } from "@/components/FlashcardDeck";

export default function ItsmStudyPage() {
  const { mode = "quizzes" } = useParams();
  const { t } = useLang();
  const isFlash = mode === "flashcards";
  const Icon = isFlash ? GraduationCap : ClipboardList;

  return (
    <ItsmShell>
      <header className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-cyan-500/15 p-2.5 ring-1 ring-cyan-500/30">
          <Icon className="h-5 w-5 text-cyan-400" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono">ITSM Center</div>
          <h1 className="text-2xl font-bold">
            {isFlash ? t("Flashcards ITSM", "ITSM Flashcards") : t("Quizzes ITSM", "ITSM Quizzes")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isFlash
              ? t("Cartões bilingues sobre ISO 20000 e ITIL 5.", "Bilingual cards on ISO 20000 and ITIL 5.")
              : t("40 perguntas por sessão · sem repetição.", "40 questions per session · no repetition.")}
          </p>
        </div>
      </header>

      {isFlash ? (
        <div className="grid gap-4 md:grid-cols-2">
          <FlashcardDeck jsonPath="/flashcard-data/iso20000.json" titlePt="Flashcards — ISO 20000" titleEn="Flashcards — ISO 20000" />
          <FlashcardDeck jsonPath="/flashcard-data/itil.json" titlePt="Flashcards — ITIL 5" titleEn="Flashcards — ITIL 5" />
        </div>
      ) : (
        <div className="space-y-6">
          <QuizCard jsonPath="/quiz-data/iso20000.json" titlePt="Quiz ISO 20000" titleEn="ISO 20000 Quiz" sessionSize={40} />
          <QuizCard jsonPath="/quiz-data/itil.json" titlePt="Quiz ITIL 5" titleEn="ITIL 5 Quiz" sessionSize={40} />
        </div>
      )}
    </ItsmShell>
  );
}
