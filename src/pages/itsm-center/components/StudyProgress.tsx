import { useEffect, useState, useCallback } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Brain, RotateCcw, CheckCircle2 } from "lucide-react";

interface StudyProgressProps {
  toolKey: string;
  toolName: string;
  flashcardsTotal: number;
  quizTotal: number;
}

interface ProgressState {
  cardsSeen: number[];
  quizCorrect: number;
  quizAnswered: number;
  lastUpdated: number;
}

const empty = (): ProgressState => ({ cardsSeen: [], quizCorrect: 0, quizAnswered: 0, lastUpdated: 0 });

function storageKey(toolKey: string) {
  return `siem-study-progress::${toolKey}`;
}

function load(toolKey: string): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey(toolKey));
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as ProgressState;
    if (!Array.isArray(parsed.cardsSeen)) return empty();
    return parsed;
  } catch {
    return empty();
  }
}

function save(toolKey: string, state: ProgressState) {
  try {
    localStorage.setItem(storageKey(toolKey), JSON.stringify(state));
  } catch { /* ignore */ }
}

/**
 * Per-SIEM study progress: tracks flashcards seen and quiz answers
 * (correct + total answered) via global custom events emitted by
 * FlashcardDeck and QuizCard, persisting to localStorage.
 */
export function StudyProgress({ toolKey, toolName, flashcardsTotal, quizTotal }: StudyProgressProps) {
  const { t } = useLang();
  const [state, setState] = useState<ProgressState>(() => load(toolKey));

  useEffect(() => { setState(load(toolKey)); }, [toolKey]);

  useEffect(() => {
    const onCardSeen = (e: Event) => {
      const detail = (e as CustomEvent).detail as { toolKey?: string; index?: number } | undefined;
      if (!detail || detail.toolKey !== toolKey || typeof detail.index !== "number") return;
      setState((prev) => {
        if (prev.cardsSeen.includes(detail.index!)) return prev;
        const next = { ...prev, cardsSeen: [...prev.cardsSeen, detail.index!], lastUpdated: Date.now() };
        save(toolKey, next);
        return next;
      });
    };
    const onQuizAnswer = (e: Event) => {
      const detail = (e as CustomEvent).detail as { toolKey?: string; correct?: boolean } | undefined;
      if (!detail || detail.toolKey !== toolKey) return;
      setState((prev) => {
        const next = {
          ...prev,
          quizAnswered: prev.quizAnswered + 1,
          quizCorrect: prev.quizCorrect + (detail.correct ? 1 : 0),
          lastUpdated: Date.now(),
        };
        save(toolKey, next);
        return next;
      });
    };
    window.addEventListener("siem:card-seen", onCardSeen);
    window.addEventListener("siem:quiz-answer", onQuizAnswer);
    return () => {
      window.removeEventListener("siem:card-seen", onCardSeen);
      window.removeEventListener("siem:quiz-answer", onQuizAnswer);
    };
  }, [toolKey]);

  const reset = useCallback(() => {
    const next = empty();
    setState(next);
    save(toolKey, next);
  }, [toolKey]);

  const cardsPct = flashcardsTotal > 0 ? Math.min(100, Math.round((state.cardsSeen.length / flashcardsTotal) * 100)) : 0;
  const quizPct = quizTotal > 0 ? Math.min(100, Math.round((state.quizAnswered / quizTotal) * 100)) : 0;
  const accuracy = state.quizAnswered > 0 ? Math.round((state.quizCorrect / state.quizAnswered) * 100) : 0;
  const completed = cardsPct >= 100 && quizPct >= 100;

  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-4">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">
            {t("Progresso de estudo", "Study progress")} · {toolName}
          </span>
          {completed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
              <CheckCircle2 className="h-3 w-3" /> {t("Concluído", "Completed")}
            </span>
          )}
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          title={t("Reiniciar progresso", "Reset progress")}
        >
          <RotateCcw className="h-3 w-3" />
          {t("Reiniciar", "Reset")}
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <BookOpen className="h-3.5 w-3.5 text-primary" /> {t("Flashcards vistos", "Flashcards seen")}
            </span>
            <span className="tabular-nums text-muted-foreground">{state.cardsSeen.length}/{flashcardsTotal} · {cardsPct}%</span>
          </div>
          <Progress value={cardsPct} className="h-2" />
        </div>
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <Brain className="h-3.5 w-3.5 text-primary" /> {t("Perguntas respondidas", "Questions answered")}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {state.quizAnswered}/{quizTotal} · {quizPct}%
              {state.quizAnswered > 0 && (
                <span className="ml-2 text-[11px]">{t("acerto", "accuracy")}: {accuracy}%</span>
              )}
            </span>
          </div>
          <Progress value={quizPct} className="h-2" />
        </div>
      </div>

      <p className="mt-3 text-[11px] text-muted-foreground">
        {t(
          "O progresso é guardado neste dispositivo (localStorage).",
          "Progress is stored on this device (localStorage).",
        )}
      </p>
    </div>
  );
}
