import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  BookOpen, Brain, RotateCcw, CheckCircle2, Download, Filter, PlayCircle, Sparkles, Cloud, CloudOff,
} from "lucide-react";
import { FlashcardDeck, type Flashcard } from "@/components/FlashcardDeck";
import { QuizCard, type QuizQuestion } from "@/components/QuizCard";
import { useAuth } from "@/shared/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { downloadCsv, rowsToCsv } from "@/shared/lib/csvExport";

interface Props {
  toolKey: string;
  toolName: string;
  flashcards: readonly Flashcard[];
  quizQuestions: readonly QuizQuestion[];
}

/** Per-item tracking, keyed by canonical PT text so it survives shuffles. */
interface ProgressState {
  seenCards: string[];                                // frontPt of seen flashcards
  questionStats: Record<string, { c: number; t: number }>; // questionPt → {correct, total}
  lastCardKey?: string;
  lastQuestionKey?: string;
  lastUpdated: number;
}

type Mode = "all" | "todo" | "review";

const empty = (): ProgressState => ({ seenCards: [], questionStats: {}, lastUpdated: 0 });
const lsKey = (k: string) => `siem-study-progress::${k}`;

function loadLocal(k: string): ProgressState {
  try {
    const raw = localStorage.getItem(lsKey(k));
    if (!raw) return empty();
    const p = JSON.parse(raw) as Partial<ProgressState>;
    return {
      seenCards: Array.isArray(p.seenCards) ? p.seenCards : [],
      questionStats: (p.questionStats && typeof p.questionStats === "object") ? p.questionStats as ProgressState["questionStats"] : {},
      lastCardKey: p.lastCardKey,
      lastQuestionKey: p.lastQuestionKey,
      lastUpdated: typeof p.lastUpdated === "number" ? p.lastUpdated : 0,
    };
  } catch { return empty(); }
}
function saveLocal(k: string, s: ProgressState) {
  try { localStorage.setItem(lsKey(k), JSON.stringify(s)); } catch { /* ignore */ }
}

function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const seen = Array.from(new Set([...a.seenCards, ...b.seenCards]));
  const stats: ProgressState["questionStats"] = { ...a.questionStats };
  for (const [k, v] of Object.entries(b.questionStats)) {
    const prev = stats[k];
    stats[k] = prev ? { c: prev.c + v.c, t: prev.t + v.t } : { ...v };
  }
  const newer = b.lastUpdated > a.lastUpdated ? b : a;
  return {
    seenCards: seen,
    questionStats: stats,
    lastCardKey: newer.lastCardKey,
    lastQuestionKey: newer.lastQuestionKey,
    lastUpdated: Math.max(a.lastUpdated, b.lastUpdated),
  };
}

export function StudyController({ toolKey, toolName, flashcards, quizQuestions }: Props) {
  const { t } = useLang();
  const { user } = useAuth();
  const [state, setState] = useState<ProgressState>(() => loadLocal(toolKey));
  const [mode, setMode] = useState<Mode>("all");
  // bump these to force remount of deck/quiz when mode/continue changes
  const [deckEpoch, setDeckEpoch] = useState(0);
  const [quizEpoch, setQuizEpoch] = useState(0);
  const [deckStart, setDeckStart] = useState(0);
  const [quizStart, setQuizStart] = useState(0);
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "synced" | "offline">("idle");
  const remoteLoadedRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  useEffect(() => { setState(loadLocal(toolKey)); remoteLoadedRef.current = false; }, [toolKey]);

  // Listen for progress events
  useEffect(() => {
    const onCard = (e: Event) => {
      const d = (e as CustomEvent).detail as { toolKey?: string; cardKey?: string } | undefined;
      if (!d || d.toolKey !== toolKey || !d.cardKey) return;
      setState((prev) => {
        const seen = prev.seenCards.includes(d.cardKey!) ? prev.seenCards : [...prev.seenCards, d.cardKey!];
        const next = { ...prev, seenCards: seen, lastCardKey: d.cardKey, lastUpdated: Date.now() };
        saveLocal(toolKey, next);
        return next;
      });
    };
    const onQuiz = (e: Event) => {
      const d = (e as CustomEvent).detail as { toolKey?: string; correct?: boolean; questionKey?: string } | undefined;
      if (!d || d.toolKey !== toolKey || !d.questionKey) return;
      setState((prev) => {
        const cur = prev.questionStats[d.questionKey!] ?? { c: 0, t: 0 };
        const stats = { ...prev.questionStats, [d.questionKey!]: { c: cur.c + (d.correct ? 1 : 0), t: cur.t + 1 } };
        const next = { ...prev, questionStats: stats, lastQuestionKey: d.questionKey, lastUpdated: Date.now() };
        saveLocal(toolKey, next);
        return next;
      });
    };
    window.addEventListener("siem:card-seen", onCard);
    window.addEventListener("siem:quiz-answer", onQuiz);
    return () => {
      window.removeEventListener("siem:card-seen", onCard);
      window.removeEventListener("siem:quiz-answer", onQuiz);
    };
  }, [toolKey]);

  // Cloud: load on auth
  useEffect(() => {
    if (!user) { setSyncStatus("idle"); remoteLoadedRef.current = false; return; }
    let cancelled = false;
    (async () => {
      setSyncStatus("syncing");
      const { data, error } = await (supabase as any)
        .from("study_progress")
        .select("state, updated_at")
        .eq("user_id", user.id)
        .eq("tool_key", toolKey)
        .maybeSingle();
      if (cancelled) return;
      if (error) { setSyncStatus("offline"); return; }
      const remote = (data?.state as ProgressState | undefined) ?? null;
      if (remote) {
        setState((local) => {
          const merged = mergeStates(local, remote);
          saveLocal(toolKey, merged);
          return merged;
        });
      }
      remoteLoadedRef.current = true;
      setSyncStatus("synced");
    })();
    return () => { cancelled = true; };
  }, [user, toolKey]);

  // Cloud: debounced upsert
  useEffect(() => {
    if (!user || !remoteLoadedRef.current) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(async () => {
      setSyncStatus("syncing");
      const { error } = await supabase
        .from("study_progress" as never)
        .upsert({ user_id: user.id, tool_key: toolKey, state: state as unknown as object } as never, { onConflict: "user_id,tool_key" } as never);
      setSyncStatus(error ? "offline" : "synced");
    }, 800);
    return () => { if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current); };
  }, [state, user, toolKey]);

  // Derived: filtered datasets per mode
  const filteredCards = useMemo<Flashcard[]>(() => {
    if (mode === "todo") return flashcards.filter(c => !state.seenCards.includes(c.frontPt));
    // review: cards corresponding to lowest-accuracy questions don't exist; for cards we approximate
    // by surfacing seen cards (so user can re-review) — fall back to all.
    if (mode === "review") {
      const seenOnes = flashcards.filter(c => state.seenCards.includes(c.frontPt));
      return seenOnes.length > 0 ? seenOnes : [...flashcards];
    }
    return [...flashcards];
  }, [mode, flashcards, state.seenCards]);

  const filteredQuestions = useMemo<QuizQuestion[]>(() => {
    if (mode === "todo") {
      return quizQuestions.filter(q => {
        const s = state.questionStats[q.questionPt];
        return !s || s.c === 0; // unanswered or never correct
      });
    }
    if (mode === "review") {
      const scored = quizQuestions.map(q => {
        const s = state.questionStats[q.questionPt];
        const acc = s && s.t > 0 ? s.c / s.t : -1; // unanswered first
        return { q, acc };
      });
      scored.sort((a, b) => a.acc - b.acc);
      const half = Math.max(1, Math.ceil(scored.length / 2));
      return scored.slice(0, half).map(x => x.q);
    }
    return [...quizQuestions];
  }, [mode, quizQuestions, state.questionStats]);

  const applyMode = (m: Mode) => {
    setMode(m);
    setDeckStart(0); setQuizStart(0);
    setDeckEpoch(e => e + 1); setQuizEpoch(e => e + 1);
  };

  const handleContinue = () => {
    // Next unseen card / next unanswered (or weakest) question
    const nextCardIdx = flashcards.findIndex(c => !state.seenCards.includes(c.frontPt));
    const nextQuestionIdx = quizQuestions.findIndex(q => {
      const s = state.questionStats[q.questionPt];
      return !s || s.c === 0;
    });
    setMode("all");
    setDeckStart(nextCardIdx >= 0 ? nextCardIdx : 0);
    setQuizStart(nextQuestionIdx >= 0 ? nextQuestionIdx : 0);
    setDeckEpoch(e => e + 1); setQuizEpoch(e => e + 1);
  };

  const reset = useCallback(async () => {
    const next = empty();
    setState(next);
    saveLocal(toolKey, next);
    if (user) {
      await supabase.from("study_progress" as never).delete().eq("user_id", user.id).eq("tool_key", toolKey);
    }
    setDeckEpoch(e => e + 1); setQuizEpoch(e => e + 1);
  }, [toolKey, user]);

  const exportJson = () => {
    const payload = {
      tool: toolKey, toolName, exportedAt: new Date().toISOString(),
      flashcardsTotal: flashcards.length, quizTotal: quizQuestions.length,
      seenCards: state.seenCards,
      questionStats: state.questionStats,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `study-progress-${toolKey}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportCsv = () => {
    const rows: string[][] = [];
    for (const c of flashcards) rows.push(["flashcard", c.frontPt, state.seenCards.includes(c.frontPt) ? "seen" : "unseen", "", ""]);
    for (const q of quizQuestions) {
      const s = state.questionStats[q.questionPt];
      rows.push(["quiz", q.questionPt, s ? "answered" : "unanswered", String(s?.c ?? 0), String(s?.t ?? 0)]);
    }
    downloadCsv(`study-progress-${toolKey}.csv`,
      rowsToCsv(["type", "key", "status", "correct", "total"], rows));
  };

  const cardsSeenCount = useMemo(
    () => flashcards.filter(c => state.seenCards.includes(c.frontPt)).length,
    [flashcards, state.seenCards],
  );
  const quizAnsweredCount = useMemo(
    () => Object.values(state.questionStats).reduce((acc, v) => acc + v.t, 0),
    [state.questionStats],
  );
  const quizCorrectCount = useMemo(
    () => Object.values(state.questionStats).reduce((acc, v) => acc + v.c, 0),
    [state.questionStats],
  );
  const cardsPct = flashcards.length ? Math.min(100, Math.round((cardsSeenCount / flashcards.length) * 100)) : 0;
  const quizPct = quizQuestions.length ? Math.min(100, Math.round((quizAnsweredCount / quizQuestions.length) * 100)) : 0;
  const accuracy = quizAnsweredCount ? Math.round((quizCorrectCount / quizAnsweredCount) * 100) : 0;
  const completed = cardsPct >= 100 && quizPct >= 100;

  return (
    <div className="space-y-4">
      {/* Progress panel */}
      <div className="rounded-xl border border-border/60 bg-card/60 p-4">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-foreground">
              {t("Progresso de estudo", "Study progress")} · {toolName}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                <CheckCircle2 className="h-3 w-3" /> {t("Concluído", "Completed")}
              </span>
            )}
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              syncStatus === "synced" ? "bg-primary/10 text-primary" :
              syncStatus === "syncing" ? "bg-muted text-muted-foreground" :
              syncStatus === "offline" ? "bg-destructive/10 text-destructive" :
              "bg-muted text-muted-foreground"
            }`}>
              {syncStatus === "offline" ? <CloudOff className="h-3 w-3" /> : <Cloud className="h-3 w-3" />}
              {!user ? t("Local", "Local") :
                syncStatus === "synced" ? t("Sincronizado", "Synced") :
                syncStatus === "syncing" ? t("A sincronizar…", "Syncing…") :
                t("Sem ligação", "Offline")}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Button size="sm" variant="outline" className="h-7 gap-1.5" onClick={exportJson}>
              <Download className="h-3 w-3" /> JSON
            </Button>
            <Button size="sm" variant="outline" className="h-7 gap-1.5" onClick={exportCsv}>
              <Download className="h-3 w-3" /> CSV
            </Button>
            <Button size="sm" variant="outline" className="h-7 gap-1.5" onClick={reset}>
              <RotateCcw className="h-3 w-3" /> {t("Reiniciar", "Reset")}
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="inline-flex items-center gap-1.5 text-foreground/80">
                <BookOpen className="h-3.5 w-3.5 text-primary" /> {t("Flashcards vistos", "Flashcards seen")}
              </span>
              <span className="tabular-nums text-muted-foreground">{cardsSeenCount}/{flashcards.length} · {cardsPct}%</span>
            </div>
            <Progress value={cardsPct} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="inline-flex items-center gap-1.5 text-foreground/80">
                <Brain className="h-3.5 w-3.5 text-primary" /> {t("Perguntas respondidas", "Questions answered")}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {quizAnsweredCount}/{quizQuestions.length} · {quizPct}%
                {quizAnsweredCount > 0 && (
                  <span className="ml-2 text-[11px]">{t("acerto", "accuracy")}: {accuracy}%</span>
                )}
              </span>
            </div>
            <Progress value={quizPct} className="h-2" />
          </div>
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground">
          {user
            ? t("O progresso é sincronizado com a tua conta entre dispositivos.", "Progress syncs with your account across devices.")
            : t("Inicia sessão para sincronizar o progresso entre dispositivos.", "Sign in to sync progress across devices.")}
        </p>
      </div>

      {/* Mode + Continue toolbar */}
      <div className="rounded-xl border border-border/60 bg-card/60 p-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground mr-1">
          <Filter className="h-3.5 w-3.5" /> {t("Modo", "Mode")}:
        </span>
        <Button size="sm" variant={mode === "all" ? "default" : "outline"} className="h-7" onClick={() => applyMode("all")}>
          {t("Tudo", "All")}
        </Button>
        <Button size="sm" variant={mode === "todo" ? "default" : "outline"} className="h-7" onClick={() => applyMode("todo")}>
          {t("Por completar", "To do")}
          <span className="ml-1.5 text-[10px] opacity-70 tabular-nums">
            {(flashcards.length - cardsSeenCount)}c · {quizQuestions.filter(q => { const s = state.questionStats[q.questionPt]; return !s || s.c === 0; }).length}q
          </span>
        </Button>
        <Button size="sm" variant={mode === "review" ? "default" : "outline"} className="h-7 gap-1.5" onClick={() => applyMode("review")}>
          <Sparkles className="h-3 w-3" /> {t("Revisão (pior acerto)", "Review (weakest)")}
        </Button>
        <div className="ml-auto">
          <Button size="sm" className="h-7 gap-1.5" onClick={handleContinue}>
            <PlayCircle className="h-3.5 w-3.5" /> {t("Continuar", "Continue")}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filteredCards.length > 0 ? (
          <FlashcardDeck
            key={`deck-${mode}-${deckEpoch}`}
            cards={filteredCards}
            titlePt={`Flashcards · ${toolName}`}
            titleEn={`Flashcards · ${toolName}`}
            progressKey={toolKey}
            noShuffle={mode !== "all"}
            initialIndex={Math.min(deckStart, Math.max(0, filteredCards.length - 1))}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">
            {t("Sem flashcards para este modo.", "No flashcards for this mode.")}
          </div>
        )}
        {filteredQuestions.length > 0 ? (
          <QuizCard
            key={`quiz-${mode}-${quizEpoch}`}
            questions={filteredQuestions}
            titlePt={`Quiz · ${toolName}`}
            titleEn={`Quiz · ${toolName}`}
            sessionSize={Math.min(filteredQuestions.length, 10)}
            progressKey={toolKey}
            noShuffle={mode !== "all"}
            initialIndex={Math.min(quizStart, Math.max(0, filteredQuestions.length - 1))}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">
            {t("Sem perguntas para este modo.", "No questions for this mode.")}
          </div>
        )}
      </div>
    </div>
  );
}
