import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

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
  /** Path to JSON file in public/ (e.g. "/quiz-data/python.json") */
  jsonPath?: string;
  titlePt: string;
  titleEn: string;
  /** How many questions per session (default 10) */
  sessionSize?: number;
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function QuizCard({ questions: inlineQuestions, jsonPath, titlePt, titleEn, sessionSize = 20 }: QuizCardProps) {
  const { t } = useLang();
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>(inlineQuestions || []);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Load from JSON if needed
  useEffect(() => {
    if (jsonPath && (!inlineQuestions || inlineQuestions.length === 0)) {
      setLoading(true);
      fetch(jsonPath)
        .then(r => r.json())
        .then((data: QuizQuestion[]) => {
          setAllQuestions(data);
          setSessionQuestions(shuffleArray(data).slice(0, sessionSize));
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else if (inlineQuestions && inlineQuestions.length > 0) {
      setAllQuestions(inlineQuestions);
      setSessionQuestions(
        inlineQuestions.length > sessionSize
          ? shuffleArray(inlineQuestions).slice(0, sessionSize)
          : inlineQuestions
      );
    }
  }, [jsonPath, sessionSize]);

  // Sync inline questions changes
  useEffect(() => {
    if (inlineQuestions && inlineQuestions.length > 0) {
      setAllQuestions(inlineQuestions);
      if (sessionQuestions.length === 0) {
        setSessionQuestions(
          inlineQuestions.length > sessionSize
            ? shuffleArray(inlineQuestions).slice(0, sessionSize)
            : inlineQuestions
        );
      }
    }
  }, [inlineQuestions]);

  const questions = sessionQuestions;
  const q = questions[current];

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  };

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
      <div className="rounded-lg border border-border bg-card p-6 flex items-center justify-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-muted-foreground text-sm">{t("A carregar perguntas…", "Loading questions…")}</span>
      </div>
    );
  }

  if (questions.length === 0) return null;

  if (finished) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 glow-green">
        <h3 className="font-mono text-lg font-bold text-primary mb-3">
          {t("Resultado", "Result")}
        </h3>
        <p className="text-2xl font-bold text-foreground mb-2">
          {score}/{questions.length}
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          {allQuestions.length > sessionSize &&
            t(
              `Respondeste a ${sessionSize} de ${allQuestions.length} perguntas disponíveis.`,
              `You answered ${sessionSize} of ${allQuestions.length} available questions.`
            )}
        </p>
        <button onClick={reset} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          {t("Novo Quiz (perguntas aleatórias)", "New Quiz (random questions)")}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-sm font-semibold text-primary">{t(titlePt, titleEn)}</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="rounded-md border border-border px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            title={t("Baralhar perguntas", "Shuffle questions")}
          >
            🔀 {t("Baralhar", "Shuffle")}
          </button>
          {allQuestions.length > sessionSize && (
            <span className="text-xs text-muted-foreground">
              {t(`${allQuestions.length} perguntas`, `${allQuestions.length} questions`)}
            </span>
          )}
          <span className="text-xs text-muted-foreground">{current + 1}/{questions.length}</span>
        </div>
      </div>
      <p className="text-foreground font-medium mb-4">{t(q.questionPt, q.questionEn)}</p>
      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let cls = "w-full text-left rounded-md border px-4 py-2.5 text-sm transition-colors ";
          if (selected === null) {
            cls += "border-border hover:border-primary/50 hover:bg-secondary text-foreground";
          } else if (i === q.correctIndex) {
            cls += "border-primary bg-primary/10 text-primary";
          } else if (i === selected) {
            cls += "border-destructive bg-destructive/10 text-destructive";
          } else {
            cls += "border-border text-muted-foreground opacity-50";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} className={cls}>
              <span className="flex items-center gap-2">
                {selected !== null && i === q.correctIndex && <CheckCircle className="h-4 w-4" />}
                {selected !== null && i === selected && i !== q.correctIndex && <XCircle className="h-4 w-4" />}
                {t(opt.pt, opt.en)}
              </span>
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="mb-4 rounded-md bg-muted p-3 text-sm text-muted-foreground">
          {t(q.explanationPt, q.explanationEn)}
        </div>
      )}
      {selected !== null && (
        <button onClick={next} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          {current + 1 < questions.length ? t("Próxima", "Next") : t("Ver Resultado", "See Result")}
        </button>
      )}
    </div>
  );
}
