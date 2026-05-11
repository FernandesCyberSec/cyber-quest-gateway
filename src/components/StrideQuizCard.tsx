import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import {
  CheckCircle, XCircle, Loader2, Shuffle, Trophy, Medal, Award, RotateCcw,
  Timer, GraduationCap, ListChecks, ExternalLink, ArrowLeft, Download, FileText, RefreshCcw,
} from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";
type Mode = "scored" | "training";

interface StrideQuestion {
  questionPt: string;
  questionEn: string;
  options: { pt: string; en: string }[];
  correctIndex: number;
  explanationPt: string;
  explanationEn: string;
  difficulty?: Difficulty;
}

interface DiffStats {
  best: number;       // best % score
  bestTimeMs: number; // best (lowest) time for a perfect-or-not run, ms
  avgTimeMs: number;  // running average time, ms
  attempts: number;
}

interface Progress {
  attempts: number;
  bestPctOverall: number;
  byDifficulty: Record<Difficulty | "all", DiffStats>;
}

const STORAGE_KEY = "stride-quiz-progress-v2";
const JSON_PATH = "/quiz-data/stride.json";

const DIFFS: Array<{ key: Difficulty | "all"; pt: string; en: string; color: string }> = [
  { key: "all", pt: "Todas", en: "All", color: "text-foreground" },
  { key: "easy", pt: "Fácil", en: "Easy", color: "text-emerald-400" },
  { key: "medium", pt: "Médio", en: "Medium", color: "text-amber-400" },
  { key: "hard", pt: "Difícil", en: "Hard", color: "text-rose-400" },
];

const SESSION_SIZES = [5, 10, 15, 0]; // 0 = all

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function emptyStats(): DiffStats {
  return { best: 0, bestTimeMs: 0, avgTimeMs: 0, attempts: 0 };
}

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Progress;
      // ensure shape
      (["all","easy","medium","hard"] as const).forEach((k) => {
        if (!p.byDifficulty[k]) p.byDifficulty[k] = emptyStats();
      });
      return p;
    }
  } catch { /* ignore */ }
  return {
    attempts: 0,
    bestPctOverall: 0,
    byDifficulty: { all: emptyStats(), easy: emptyStats(), medium: emptyStats(), hard: emptyStats() },
  };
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

function fmtTime(ms: number): string {
  if (!ms || ms < 0) return "—";
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}m ${r.toString().padStart(2, "0")}s` : `${r}s`;
}

// Extract MITRE ATT&CK technique IDs (e.g. T1566, T1070.001) from a text.
function extractAttack(text: string): string[] {
  const matches = text.match(/T\d{4}(?:\.\d{3})?/g) ?? [];
  return Array.from(new Set(matches));
}

function attackUrl(id: string): string {
  const [base, sub] = id.split(".");
  return sub
    ? `https://attack.mitre.org/techniques/${base}/${sub}/`
    : `https://attack.mitre.org/techniques/${base}/`;
}

interface AnswerRecord {
  q: StrideQuestion;
  selected: number;
  correct: boolean;
  timeMs: number;
}

export function StrideQuizCard() {
  const { t, pick } = useLang();
  const [allQuestions, setAllQuestions] = useState<StrideQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [mode, setMode] = useState<Mode>("scored");
  const [sessionSize, setSessionSize] = useState<number>(10);
  const [session, setSession] = useState<StrideQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  // timer
  const startedAtRef = useRef<number>(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [finalMs, setFinalMs] = useState(0);
  // per-question timer
  const questionStartedAtRef = useRef<number>(0);
  const [qElapsedMs, setQElapsedMs] = useState(0);

  useEffect(() => {
    fetch(JSON_PATH)
      .then((r) => r.json() as Promise<StrideQuestion[]>)
      .then((data) => { setAllQuestions(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // tick timer while playing
  useEffect(() => {
    if (finished || reviewing || session.length === 0) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      setElapsedMs(now - startedAtRef.current);
      if (selected === null) setQElapsedMs(now - questionStartedAtRef.current);
    }, 250);
    return () => window.clearInterval(id);
  }, [finished, reviewing, session.length, selected]);

  // reset per-question timer when question changes
  useEffect(() => {
    if (finished || reviewing || session.length === 0) return;
    questionStartedAtRef.current = Date.now();
    setQElapsedMs(0);
  }, [current, session, finished, reviewing]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: allQuestions.length, easy: 0, medium: 0, hard: 0 };
    allQuestions.forEach((q) => { if (q.difficulty) c[q.difficulty]++; });
    return c;
  }, [allQuestions]);

  const startSession = useCallback((diff: Difficulty | "all", size: number, m: Mode) => {
    const pool = diff === "all" ? allQuestions : allQuestions.filter((q) => q.difficulty === diff);
    const shuffled = shuffle(pool);
    const limited = size > 0 ? shuffled.slice(0, size) : shuffled;
    setSession(limited);
    setDifficulty(diff);
    setSessionSize(size);
    setMode(m);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
    setReviewing(false);
    startedAtRef.current = Date.now();
    setElapsedMs(0);
    setFinalMs(0);
  }, [allQuestions]);

  useEffect(() => {
    if (allQuestions.length > 0 && session.length === 0) startSession("all", 10, "scored");
  }, [allQuestions, session.length, startSession]);

  const q = session[current];

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    const tMs = Date.now() - questionStartedAtRef.current;
    setQElapsedMs(tMs);
    setSelected(i);
    const ok = !!q && i === q.correctIndex;
    if (ok && mode === "scored") {
      setScore((s) => s + 1);
      try { window.dispatchEvent(new CustomEvent("kordelio:correct")); } catch { /* ignore */ }
    } else if (ok && mode === "training") {
      try { window.dispatchEvent(new CustomEvent("kordelio:correct")); } catch { /* ignore */ }
    }
    if (q) setAnswers((prev) => [...prev, { q, selected: i, correct: ok, timeMs: tMs }]);
  };

  const next = () => {
    if (current + 1 >= session.length) {
      const totalMs = Date.now() - startedAtRef.current;
      setFinalMs(totalMs);
      if (mode === "scored") {
        const pct = Math.round((score / session.length) * 100);
        const prevStats = progress.byDifficulty[difficulty] ?? emptyStats();
        const newAttempts = prevStats.attempts + 1;
        const newAvg = Math.round(((prevStats.avgTimeMs * prevStats.attempts) + totalMs) / newAttempts);
        const newBestTime = prevStats.bestTimeMs === 0 ? totalMs : Math.min(prevStats.bestTimeMs, totalMs);
        const updated: Progress = {
          attempts: progress.attempts + 1,
          bestPctOverall: Math.max(progress.bestPctOverall, pct),
          byDifficulty: {
            ...progress.byDifficulty,
            [difficulty]: {
              best: Math.max(prevStats.best, pct),
              bestTimeMs: newBestTime,
              avgTimeMs: newAvg,
              attempts: newAttempts,
            },
          },
        };
        setProgress(updated);
        saveProgress(updated);
      }
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const resetProgress = () => {
    const fresh: Progress = {
      attempts: 0, bestPctOverall: 0,
      byDifficulty: { all: emptyStats(), easy: emptyStats(), medium: emptyStats(), hard: emptyStats() },
    };
    setProgress(fresh);
    saveProgress(fresh);
  };

  const restudyMistakes = useCallback(() => {
    const wrongs = answers.filter((a) => !a.correct).map((a) => a.q);
    if (wrongs.length === 0) return;
    setSession(shuffle(wrongs));
    setSessionSize(wrongs.length);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
    setReviewing(false);
    startedAtRef.current = Date.now();
    questionStartedAtRef.current = Date.now();
    setElapsedMs(0);
    setQElapsedMs(0);
    setFinalMs(0);
  }, [answers]);

  const exportCsv = () => {
    const rows: string[][] = [
      ["Difficulty", "Best %", "Best time", "Avg time", "Attempts"],
    ];
    (["all", "easy", "medium", "hard"] as const).forEach((k) => {
      const s = progress.byDifficulty[k] ?? emptyStats();
      rows.push([k, `${s.best}`, fmtTime(s.bestTimeMs), fmtTime(s.avgTimeMs), `${s.attempts}`]);
    });
    rows.push([]);
    rows.push(["Total scored attempts", `${progress.attempts}`]);
    rows.push(["Best overall %", `${progress.bestPctOverall}`]);
    const csv = rows.map((r) => r.map((c) => `"${(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `stride-stats-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  const exportPdf = () => {
    const rowsHtml = (["all", "easy", "medium", "hard"] as const).map((k) => {
      const s = progress.byDifficulty[k] ?? emptyStats();
      return `<tr><td>${k}</td><td>${s.best}%</td><td>${fmtTime(s.bestTimeMs)}</td><td>${fmtTime(s.avgTimeMs)}</td><td>${s.attempts}</td></tr>`;
    }).join("");
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>STRIDE Quiz Stats</title>
      <style>
        body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,sans-serif;color:#0f172a;padding:32px;}
        h1{font-size:20px;margin:0 0 4px;}h2{font-size:13px;color:#64748b;font-weight:500;margin:0 0 24px;}
        table{border-collapse:collapse;width:100%;font-size:13px;}
        th,td{border:1px solid #e2e8f0;padding:8px 10px;text-align:left;}
        th{background:#f1f5f9;text-transform:uppercase;font-size:11px;letter-spacing:.05em;}
        .meta{margin-top:18px;font-size:12px;color:#475569;}
      </style></head><body>
      <h1>STRIDE Quiz — Estatísticas / Stats</h1>
      <h2>${new Date().toLocaleString()}</h2>
      <table><thead><tr><th>Dificuldade</th><th>Melhor %</th><th>Melhor tempo</th><th>Tempo médio</th><th>Tentativas</th></tr></thead>
      <tbody>${rowsHtml}</tbody></table>
      <p class="meta">Total de tentativas pontuadas: <b>${progress.attempts}</b> · Melhor % global: <b>${progress.bestPctOverall}%</b></p>
      <script>window.onload=()=>{setTimeout(()=>window.print(),200);}</script>
      </body></html>`;
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.open(); w.document.write(html); w.document.close();
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-border/50 bg-card p-8 flex items-center justify-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="text-muted-foreground text-sm">{t("A carregar perguntas…", "Loading questions…")}</span>
      </div>
    );
  }

  const wrongAnswers = answers.filter((a) => !a.correct);

  return (
    <div className="space-y-4">
      {/* Progress panel */}
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-300" />
            <h4 className="text-sm font-semibold text-foreground">{t("Progresso", "Progress")}</h4>
            <span className="text-[11px] text-muted-foreground">
              · {progress.attempts} {t("tentativas pontuadas", "scored attempts")}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              title={t("Exportar estatísticas em CSV", "Export stats as CSV")}
            >
              <Download className="h-3 w-3" />CSV
            </button>
            <button
              onClick={exportPdf}
              className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              title={t("Exportar / imprimir como PDF", "Export / print as PDF")}
            >
              <FileText className="h-3 w-3" />PDF
            </button>
            <button
              onClick={resetProgress}
              className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              title={t("Repor progresso", "Reset progress")}
            >
              <RotateCcw className="h-3 w-3" />{t("Repor", "Reset")}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DIFFS.map((d) => {
            const s = progress.byDifficulty[d.key] ?? emptyStats();
            const med = medalFor(s.best);
            const Icon = med?.icon;
            return (
              <div key={d.key} className="rounded-lg border border-border/40 bg-secondary/30 p-2.5">
                <div className={`text-[10px] uppercase tracking-wider font-mono ${d.color}`}>{pick(d.pt, d.en)}</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-lg font-bold tabular-nums text-foreground">{s.best}%</span>
                  {Icon && med && <Icon className={`h-4 w-4 ${med.cls}`} />}
                </div>
                <div className="mt-1.5 h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all" style={{ width: `${s.best}%` }} />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-muted-foreground font-mono">
                  <div title={t("Melhor tempo","Best time")}>
                    <span className="opacity-60">{t("Melhor","Best")}:</span> <span className="text-foreground">{fmtTime(s.bestTimeMs)}</span>
                  </div>
                  <div title={t("Tempo médio","Average time")}>
                    <span className="opacity-60">{t("Média","Avg")}:</span> <span className="text-foreground">{fmtTime(s.avgTimeMs)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mode + Size + Difficulty controls */}
      <div className="rounded-xl border border-border/50 bg-card p-3 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{t("Modo", "Mode")}:</span>
          <button
            onClick={() => startSession(difficulty, sessionSize, "scored")}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
              mode === "scored" ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Trophy className="h-3 w-3" />{t("Pontuado", "Scored")}
          </button>
          <button
            onClick={() => startSession(difficulty, sessionSize, "training")}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
              mode === "training" ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"
            }`}
            title={t("Sem pontuação nem medalhas — só feedback", "No score or medals — feedback only")}
          >
            <GraduationCap className="h-3 w-3" />{t("Treino", "Training")}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{t("Perguntas", "Questions")}:</span>
          {SESSION_SIZES.map((n) => {
            const active = sessionSize === n;
            const label = n === 0 ? t("Todas", "All") : String(n);
            return (
              <button
                key={n}
                onClick={() => startSession(difficulty, n, mode)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
                  active ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{t("Dificuldade", "Difficulty")}:</span>
          {DIFFS.map((d) => {
            const active = difficulty === d.key;
            const count = counts[d.key] ?? 0;
            return (
              <button
                key={d.key}
                onClick={() => startSession(d.key, sessionSize, mode)}
                disabled={count === 0}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
                  active ? "border-primary bg-primary/10 text-primary" : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                } disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <span className={d.color}>{pick(d.pt, d.en)}</span>
                <span className="ml-1.5 text-[10px] opacity-70 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiz / Result / Review */}
      {session.length === 0 ? (
        <div className="rounded-xl border border-border/50 bg-card p-6 text-sm text-muted-foreground text-center">
          {t("Sem perguntas para esta dificuldade.", "No questions for this difficulty.")}
        </div>
      ) : reviewing ? (
        <div className="rounded-xl border border-border/50 bg-card p-5 md:p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">
                {t("Revisão de erros", "Review of mistakes")} ({wrongAnswers.length})
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              {wrongAnswers.length > 0 && (
                <button
                  onClick={restudyMistakes}
                  className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/50 bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-amber-200 hover:bg-amber-400/20"
                  title={t("Reestudar apenas as perguntas que errei", "Restudy only the questions I got wrong")}
                >
                  <RefreshCcw className="h-3 w-3" />{t("Reestudar erros", "Restudy mistakes")}
                </button>
              )}
              <button
                onClick={() => setReviewing(false)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <ArrowLeft className="h-3 w-3" />{t("Voltar", "Back")}
              </button>
            </div>
          </div>

          {wrongAnswers.length === 0 ? (
            <div className="text-sm text-muted-foreground">{t("Sem erros nesta tentativa. 🎉", "No mistakes in this attempt. 🎉")}</div>
          ) : (
            <div className="space-y-4">
              {wrongAnswers.map((a, idx) => {
                const techniques = extractAttack(`${a.q.explanationPt} ${a.q.explanationEn} ${a.q.questionPt} ${a.q.questionEn}`);
                return (
                  <div key={idx} className="rounded-lg border border-border/40 bg-secondary/20 p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-foreground">{pick(a.q.questionPt, a.q.questionEn)}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground tabular-nums font-mono shrink-0" title={t("Tempo nesta pergunta","Time on this question")}>
                        <Timer className="h-3 w-3" />{fmtTime(a.timeMs)}
                      </span>
                    </div>
                    <div className="ml-6 space-y-1 text-xs">
                      <div className="text-destructive">
                        <span className="opacity-70">{t("A tua resposta", "Your answer")}:</span> {pick(a.q.options[a.selected].pt, a.q.options[a.selected].en)}
                      </div>
                      <div className="text-primary">
                        <span className="opacity-70">{t("Correta", "Correct")}:</span> {pick(a.q.options[a.q.correctIndex].pt, a.q.options[a.q.correctIndex].en)}
                      </div>
                    </div>
                    <div className="ml-6 mt-3 rounded-md bg-muted/40 border border-border/30 p-3 text-xs text-muted-foreground leading-relaxed">
                      {pick(a.q.explanationPt, a.q.explanationEn)}
                    </div>
                    {techniques.length > 0 && (
                      <div className="ml-6 mt-2">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-mono mb-1.5">MITRE ATT&CK</p>
                        <div className="flex flex-wrap gap-1.5">
                          {techniques.map((id) => (
                            <a
                              key={id}
                              href={attackUrl(id)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-cyber-blue/30 bg-cyber-blue/10 px-2 py-0.5 text-[11px] font-mono text-cyber-blue hover:bg-cyber-blue/20 hover:border-cyber-blue/50 transition-colors"
                            >
                              {id} <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
            <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider self-center mr-1">
              {t("Reestudar por dificuldade", "Restudy by difficulty")}:
            </span>
            {DIFFS.map((d) => (
              <button
                key={d.key}
                onClick={() => startSession(d.key, sessionSize, "training")}
                disabled={(counts[d.key] ?? 0) === 0}
                className="rounded-md border border-border/60 px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 disabled:opacity-40"
              >
                <span className={d.color}>{pick(d.pt, d.en)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : finished ? (
        (() => {
          const pct = mode === "scored" ? Math.round((score / session.length) * 100) : 0;
          const med = mode === "scored" ? medalFor(pct) : null;
          const Icon = med?.icon ?? Award;
          return (
            <div className="rounded-xl border border-border/50 bg-card p-8 text-center">
              {mode === "scored" ? (
                <>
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
                </>
              ) : (
                <>
                  <div className="inline-flex items-center justify-center h-20 w-20 rounded-full mb-4 bg-secondary/60">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{t("Sessão de treino concluída", "Training session complete")}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {answers.filter((a) => a.correct).length}/{session.length} {t("corretas (sem pontuação)", "correct (not scored)")}
                  </p>
                </>
              )}

              <div className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground bg-secondary/40 rounded-full px-3 py-1.5">
                <Timer className="h-4 w-4" />
                <span className="font-mono tabular-nums">{fmtTime(finalMs)}</span>
              </div>

              <div className="mt-6 flex gap-2 justify-center flex-wrap">
                <button onClick={() => startSession(difficulty, sessionSize, mode)} className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition-all">
                  {t("Nova tentativa", "Try again")}
                </button>
                {wrongAnswers.length > 0 && (
                  <button
                    onClick={restudyMistakes}
                    className="rounded-lg border border-amber-400/50 bg-amber-400/10 px-5 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-400/20 transition-all inline-flex items-center gap-2"
                    title={t("Reestudar apenas as perguntas que errei (mantém modo e dificuldade)", "Restudy only the questions I got wrong (keeps mode and difficulty)")}
                  >
                    <RefreshCcw className="h-4 w-4" />
                    {t("Reestudar erros", "Restudy mistakes")} ({wrongAnswers.length})
                  </button>
                )}
                <button
                  onClick={() => setReviewing(true)}
                  className="rounded-lg border border-border/60 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition-all inline-flex items-center gap-2"
                >
                  <ListChecks className="h-4 w-4" />
                  {t("Rever erros", "Review mistakes")} ({wrongAnswers.length})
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
              {mode === "training" && (
                <span className="text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded border border-primary/40 text-primary inline-flex items-center gap-1">
                  <GraduationCap className="h-3 w-3" />{t("Treino","Training")}
                </span>
              )}
              {q?.difficulty && (
                <span className={`text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded border border-border/60 ${
                  q.difficulty === "easy" ? "text-emerald-400" : q.difficulty === "medium" ? "text-amber-400" : "text-rose-400"
                }`}>
                  {q.difficulty === "easy" ? t("Fácil","Easy") : q.difficulty === "medium" ? t("Médio","Medium") : t("Difícil","Hard")}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-primary tabular-nums bg-primary/10 border border-primary/30 rounded-md px-2 py-0.5" title={t("Tempo nesta pergunta","Time on this question")}>
                <Timer className="h-3 w-3" />{fmtTime(qElapsedMs)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground tabular-nums bg-muted rounded-md px-2 py-0.5" title={t("Tempo total decorrido","Total elapsed time")}>
                <Timer className="h-3 w-3" />{fmtTime(elapsedMs)}
              </span>
              <button onClick={() => startSession(difficulty, sessionSize, mode)} className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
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
              <div className="mb-3 rounded-lg bg-muted/50 border border-border/30 p-4 text-sm text-muted-foreground leading-relaxed">
                {pick(q.explanationPt, q.explanationEn)}
              </div>
              {(() => {
                const techs = extractAttack(`${q.explanationPt} ${q.explanationEn} ${q.questionPt} ${q.questionEn}`);
                if (techs.length === 0) return null;
                return (
                  <div className="mb-5">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-mono mb-1.5">MITRE ATT&CK</p>
                    <div className="flex flex-wrap gap-1.5">
                      {techs.map((id) => (
                        <a
                          key={id}
                          href={attackUrl(id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-cyber-blue/30 bg-cyber-blue/10 px-2 py-0.5 text-[11px] font-mono text-cyber-blue hover:bg-cyber-blue/20 hover:border-cyber-blue/50 transition-colors"
                        >
                          {id} <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })()}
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
