import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle, XCircle } from "lucide-react";

export interface QuizQuestion {
  questionPt: string;
  questionEn: string;
  options: { pt: string; en: string }[];
  correctIndex: number;
  explanationPt: string;
  explanationEn: string;
}

interface QuizCardProps {
  questions: QuizQuestion[];
  titlePt: string;
  titleEn: string;
}

export function QuizCard({ questions, titlePt, titleEn }: QuizCardProps) {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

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
  };

  if (finished) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 glow-green">
        <h3 className="font-mono text-lg font-bold text-primary mb-3">
          {t("Resultado", "Result")}
        </h3>
        <p className="text-2xl font-bold text-foreground mb-4">
          {score}/{questions.length}
        </p>
        <button onClick={reset} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          {t("Repetir Quiz", "Retry Quiz")}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-sm font-semibold text-primary">{t(titlePt, titleEn)}</h3>
        <span className="text-xs text-muted-foreground">{current + 1}/{questions.length}</span>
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
