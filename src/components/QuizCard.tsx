import { useState, useEffect, useCallback } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle, XCircle, Loader2, Shuffle } from "lucide-react";

export interface QuizQuestion {
  questionPt: string;
  questionEn: string;
  options: { pt: string; en: string }[];
  correctIndex: number;
  explanationPt: string;
  explanationEn: string;
}

interface QuizCardProps {
  questions?: QuizQuestion[];
  jsonPath?: string;
  titlePt: string;
  titleEn: string;
  sessionSize?: number;
  /** Optional progress key — emits `siem:quiz-answer` events when set. */
  progressKey?: string;
  /** When true, keep order (don't shuffle / don't slice). */
  noShuffle?: boolean;
  /** Initial question index (default 0). */
  initialIndex?: number;
}

const quizDataCache = new Map<string, Promise<QuizQuestion[]>>();

function loadQuestions(jsonPath: string) {
  const cached = quizDataCache.get(jsonPath);
  if (cached) return cached;
  const request = fetch(jsonPath).then(async (r) => {
    if (!r.ok) throw new Error("Failed to load");
    return r.json() as Promise<QuizQuestion[]>;
  });
  quizDataCache.set(jsonPath, request);
  return request;
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function validateQuestion(q: unknown): q is QuizQuestion {
  if (!q || typeof q !== "object") return false;
  const o = q as Record<string, unknown>;
  return (
    typeof o.questionPt === "string" &&
    typeof o.questionEn === "string" &&
    Array.isArray(o.options) &&
    o.options.length >= 2 &&
    typeof o.correctIndex === "number" &&
    o.correctIndex >= 0 &&
    o.correctIndex < (o.options as unknown[]).length
  );
}

export function QuizCard({ questions: inlineQuestions, jsonPath, titlePt, titleEn, sessionSize = 40, progressKey, noShuffle, initialIndex }: QuizCardProps) {
  const { t, pick } = useLang();
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>(inlineQuestions || []);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(initialIndex ?? 0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (jsonPath && (!inlineQuestions || inlineQuestions.length === 0)) {
      setLoading(true);
      loadQuestions(jsonPath)
        .then((data: unknown[]) => {
          const valid = data.filter(validateQuestion) as QuizQuestion[];
          setAllQuestions(valid);
          setSessionQuestions(noShuffle ? valid : shuffleArray(valid).slice(0, sessionSize));
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else if (inlineQuestions && inlineQuestions.length > 0) {
      const valid = inlineQuestions.filter(validateQuestion);
      setAllQuestions(valid);
      setSessionQuestions(
        noShuffle ? valid : (valid.length > sessionSize ? shuffleArray(valid).slice(0, sessionSize) : valid)
      );
    }
  }, [jsonPath, sessionSize, noShuffle]);

  useEffect(() => {
    if (inlineQuestions && inlineQuestions.length > 0) {
      const valid = inlineQuestions.filter(validateQuestion);
      setAllQuestions(valid);
      if (sessionQuestions.length === 0) {
        setSessionQuestions(
          noShuffle ? valid : (valid.length > sessionSize ? shuffleArray(valid).slice(0, sessionSize) : valid)
        );
      }
    }
  }, [inlineQuestions]);

  const questions = sessionQuestions;
  const q = questions[current];

  const handleSelect = useCallback((i: number) => {
    if (selected !== null) return;
    setSelected(i);
    const correct = !!q && i === q.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
      // Notify global UI (e.g. KordelioWink) that the user got it right.
      try {
        window.dispatchEvent(new CustomEvent("kordelio:correct"));
      } catch { /* ignore */ }
    }
    if (progressKey) {
      try {
        window.dispatchEvent(new CustomEvent("siem:quiz-answer", { detail: { toolKey: progressKey, correct, questionKey: q?.questionPt } }));
      } catch { /* ignore */ }
    }
  }, [selected, q, progressKey]);

  const next = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setSessionQuestions(shuffleArray(allQuestions).slice(0, sessionSize));
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-border/50 bg-card p-8 flex items-center justify-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-muted-foreground text-sm">{t("A carregar perguntas…", "Loading questions…")}</span>
      </div>
    );
  }

  if (questions.length === 0) return null;

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-xl border border-border/50 bg-card p-8 text-center">
        <div className={`inline-flex items-center justify-center h-20 w-20 rounded-full mb-4 ${pct >= 70 ? "bg-primary/10" : "bg-destructive/10"}`}>
          <span className={`text-3xl font-bold ${pct >= 70 ? "text-primary" : "text-destructive"}`}>{pct}%</span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          {score}/{questions.length}
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          {allQuestions.length > sessionSize &&
            t(
              `Respondeste a ${sessionSize} de ${allQuestions.length} perguntas disponíveis.`,
              `You answered ${sessionSize} of ${allQuestions.length} available questions.`
            )}
        </p>
        <button onClick={reset} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all">
          {t("Novo Quiz", "New Quiz")}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card p-5 md:p-6">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-foreground">{t(titlePt, titleEn)}</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
            title={t("Baralhar perguntas", "Shuffle questions")}
          >
            <Shuffle className="h-3 w-3" />
            {t("Baralhar", "Shuffle")}
          </button>
          {allQuestions.length > sessionSize && (
            <span className="text-[11px] text-muted-foreground/70 tabular-nums">
              {allQuestions.length} {t("perguntas", "questions")}
            </span>
          )}
          <span className="text-xs font-medium text-muted-foreground tabular-nums bg-muted rounded-md px-2 py-0.5">
            {current + 1}/{questions.length}
          </span>
        </div>
      </div>

      <p className="text-foreground font-medium mb-5 leading-relaxed">{pick(q.questionPt, q.questionEn)}</p>

      <div className="space-y-2 mb-5">
        {q.options.map((opt, i) => {
          let cls = "w-full text-left rounded-lg border px-4 py-3 text-sm transition-all duration-200 ";
          if (selected === null) {
            cls += "border-border/60 hover:border-primary/40 hover:bg-muted/50 text-foreground cursor-pointer";
          } else if (i === q.correctIndex) {
            cls += "border-primary/60 bg-primary/10 text-primary";
          } else if (i === selected) {
            cls += "border-destructive/60 bg-destructive/10 text-destructive";
          } else {
            cls += "border-border/30 text-muted-foreground/50";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} className={cls} disabled={selected !== null}>
              <span className="flex items-center gap-2.5">
                <span className="flex-shrink-0 h-5 w-5 rounded-full border border-current/20 flex items-center justify-center text-[10px] font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                {selected !== null && i === q.correctIndex && <CheckCircle className="h-4 w-4 flex-shrink-0" />}
                {selected !== null && i === selected && i !== q.correctIndex && <XCircle className="h-4 w-4 flex-shrink-0" />}
                <span>{pick(opt.pt, opt.en)}</span>
              </span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mb-5 rounded-lg bg-muted/50 border border-border/30 p-4 text-sm text-muted-foreground leading-relaxed">
          {pick(q.explanationPt, q.explanationEn)}
        </div>
      )}
      {selected !== null && (
        <button onClick={next} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all">
          {current + 1 < questions.length ? t("Próxima", "Next", "Suivant") : t("Ver Resultado", "See Result")}
        </button>
      )}
    </div>
  );
}
