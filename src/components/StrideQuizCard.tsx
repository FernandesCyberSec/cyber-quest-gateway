import { useState, useEffect, useMemo, useCallback } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle, XCircle, Loader2, Shuffle, Trophy, Medal, Award, RotateCcw } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

interface StrideQuestion {
  questionPt: string;
  questionEn: string;
  options: { pt: string; en: string }[];
  correctIndex: number;
  explanationPt: string;
  explanationEn: string;
  difficulty?: Difficulty;
}

interface Progress {
  attempts: number;
  bestPctOverall: number;
  bestByDifficulty: Record<Difficulty | "all", number>;
}

const STORAGE_KEY = "stride-quiz-progress-v1";
const JSON_PATH = "/quiz-data/stride.json";

const DIFFS: Array<{ key: Difficulty | "all"; pt: string; en: string; color: string }> = [
  { key: "all", pt: "Todas", en: "All", color: "text-foreground" },
  { key: "easy", pt: "Fácil", en: "Easy", color: "text-emerald-400" },
  { key: "medium", pt: "Médio", en: "Medium", color: "text-amber-400" },
  { key: "hard", pt: "Difícil", en: "Hard", color: "text-rose-400" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { attempts: 0, bestPctOverall: 0, bestByDifficulty: { all: 0, easy: 0, medium: 0, hard: 0 } };
}

function saveProgress(p: Progress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch { /* ignore */ }
}

function medalFor(pct: number): { icon: typeof Trophy; labelPt: string; labelEn: string; cls: string } | null {
  if (pct === 100) return { icon: Trophy, labelPt: "Ouro perfeito", labelEn: "Perfect Gold", cls: "text-amber-300" };
  if (pct >= 80) return { icon: Medal, labelPt: "Prata", labelEn: "Silver", cls: "text-slate-300" };
  if (pct >= 60) return { icon: Award, labelPt: "Bronze", labelEn: "Bronze", cls: "text-amber-600" };
  return null;
}

export function StrideQuizCard() {
  const { t, pick } = useLang();
  const [allQuestions, setAllQuestions] = useState<StrideQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [session, setSession] = useState<StrideQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  useEffect(() => {
    fetch(JSON_PATH)
      .then((r) => r.json() as Promise<StrideQuestion[]>)
      .then((data) => { setAllQuestions(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: allQuestions.length, easy: 0, medium: 0, hard: 0 };
    allQuestions.forEach((q) => { if (q.difficulty) c[q.difficulty]++; });
    return c;
  }, [allQuestions]);

  const startSession = useCallback((diff: Difficulty | "all") => {
    const pool = diff === "all" ? allQuestions : allQuestions.filter((q) => q.difficulty === diff);
    setSession(shuffle(pool));
    setDifficulty(diff);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, [allQuestions]);

  useEffect(() => {
    if (allQuestions.length > 0 && session.length === 0) startSession("all");
  }, [allQuestions, session.length, startSession]);

  const q = session[current];

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (q && i === q.correctIndex) {
      setScore((s) => s + 1);
      try { window.dispatchEvent(new CustomEvent("kordelio:correct")); } catch { /* ignore */ }
    }
  };

  const next = () => {
    if (current + 1 >= session.length) {
      const pct = Math.round((score / session.length) * 100);
      const updated: Progress = {
        attempts: progress.attempts + 1,
        bestPctOverall: Math.max(progress.bestPctOverall, pct),
        bestByDifficulty: {
          ...progress.bestByDifficulty,
          [difficulty]: Math.max(progress.bestByDifficulty[difficulty] ?? 0, pct),
        },
      };
      setProgress(updated);
      saveProgress(updated);
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const resetProgress = () => {
    const fresh: Progress = { attempts: 0, bestPctOverall: 0, bestByDifficulty: { all: 0, easy: 0, medium: 0, hard: 0 } };
    setProgress(fresh);
    saveProgress(fresh);
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-border/50 bg-card p-8 flex items-center justify-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-muted-foreground text-sm">{t("A carregar perguntas…", "Loading questions…")}</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-300" />
            <h4 className="text-sm font-semibold text-foreground">
              {t("Progresso", "Progress")}
            </h4>
            <span className="text-[11px] text-muted-foreground">
              · {progress.attempts} {t("tentativas", "attempts")}
            </span>
          </div>
          <button
            onClick={resetProgress}
            className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            title={t("Repor progresso", "Reset progress")}
          >
            <RotateCcw className="h-3 w-3" />
            {t("Repor", "Reset")}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DIFFS.map((d) => {
            const best = progress.bestByDifficulty[d.key] ?? 0;
            const med = medalFor(best);
            const Icon = med?.icon;
            return (
              <div key={d.key} className="rounded-lg border border-border/40 bg-secondary/30 p-2.5">
                <div className={`text-[10px] uppercase tracking-wider font-mono ${d.color}`}>{pick(d.pt, d.en)}</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-lg font-bold tabular-nums text-foreground">{best}%</span>
                  {Icon && med && <Icon className={`h-4 w-4 ${med.cls}`} />}
                </div>
                <div className="mt-1.5 h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all" style={{ width: `${best}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Difficulty selector */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{t("Dificuldade", "Difficulty")}:</span>
        {DIFFS.map((d) => {
          const active = difficulty === d.key;
          const count = counts[d.key] ?? 0;
          return (
            <button
              key={d.key}
              onClick={() => startSession(d.key)}
              disabled={count === 0}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
                active
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <span className={d.color}>{pick(d.pt, d.en)}</span>
              <span className="ml-1.5 text-[10px] opacity-70 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Quiz card */}
      {session.length === 0 ? (
        <div className="rounded-xl border border-border/50 bg-card p-6 text-sm text-muted-foreground text-center">
          {t("Sem perguntas para esta dificuldade.", "No questions for this difficulty.")}
        </div>
      ) : finished ? (
        (() => {
          const pct = Math.round((score / session.length) * 100);
          const med = medalFor(pct);
          const Icon = med?.icon ?? Award;
          return (
            <div className="rounded-xl border border-border/50 bg-card p-8 text-center">
              <div className={`inline-flex items-center justify-center h-20 w-20 rounded-full mb-4 ${pct >= 70 ? "bg-primary/10" : "bg-destructive/10"}`}>
                <span className={`text-3xl font-bold ${pct >= 70 ? "text-primary" : "text-destructive"}`}>{pct}%</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{score}/{session.length}</h3>
              {med ? (
                <div className={`inline-flex items-center gap-2 mt-2 px-3 py-1.5 rounded-full bg-secondary/60 ${med.cls}`}>
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-semibold">{pick(med.labelPt, med.labelEn)}</span>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground mt-2">{t("Continua a praticar para conquistar Bronze (≥60%)!", "Keep practicing to earn Bronze (≥60%)!")}</p>
              )}
              <div className="mt-6 flex gap-2 justify-center">
                <button onClick={() => startSession(difficulty)} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all">
                  {t("Nova tentativa", "Try again")}
                </button>
              </div>
            </div>
          );
        })()
      ) : (
        <div className="rounded-xl border border-border/50 bg-card p-5 md:p-6">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground">Quiz STRIDE</h3>
              {q?.difficulty && (
                <span className={`text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded border border-border/60 ${
                  q.difficulty === "easy" ? "text-emerald-400" : q.difficulty === "medium" ? "text-amber-400" : "text-rose-400"
                }`}>
                  {q.difficulty === "easy" ? t("Fácil","Easy") : q.difficulty === "medium" ? t("Médio","Medium") : t("Difícil","Hard")}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => startSession(difficulty)} className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
                <Shuffle className="h-3 w-3" />{t("Baralhar", "Shuffle")}
              </button>
              <span className="text-xs font-medium text-muted-foreground tabular-nums bg-muted rounded-md px-2 py-0.5">
                {current + 1}/{session.length}
              </span>
            </div>
          </div>

          <p className="text-foreground font-medium mb-5 leading-relaxed">{pick(q.questionPt, q.questionEn)}</p>

          <div className="space-y-2 mb-5">
            {q.options.map((opt, i) => {
              let cls = "w-full text-left rounded-lg border px-4 py-3 text-sm transition-all duration-200 ";
              if (selected === null) cls += "border-border/60 hover:border-primary/40 hover:bg-muted/50 text-foreground cursor-pointer";
              else if (i === q.correctIndex) cls += "border-primary/60 bg-primary/10 text-primary";
              else if (i === selected) cls += "border-destructive/60 bg-destructive/10 text-destructive";
              else cls += "border-border/30 text-muted-foreground/50";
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
            <>
              <div className="mb-5 rounded-lg bg-muted/50 border border-border/30 p-4 text-sm text-muted-foreground leading-relaxed">
                {pick(q.explanationPt, q.explanationEn)}
              </div>
              <button onClick={next} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all">
                {current + 1 < session.length ? t("Próxima", "Next") : t("Ver Resultado", "See Result")}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
