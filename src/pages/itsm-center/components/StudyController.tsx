import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  BookOpen, Brain, RotateCcw, CheckCircle2, Download, Upload, Filter, PlayCircle, Sparkles, Cloud, CloudOff,
  TrendingUp, TrendingDown, Minus, BarChart3, AlertTriangle,
} from "lucide-react";
import { FlashcardDeck, type Flashcard } from "@/components/FlashcardDeck";
import { QuizCard, type QuizQuestion } from "@/components/QuizCard";
import { useAuth } from "@/shared/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { downloadCsv, rowsToCsv } from "@/shared/lib/csvExport";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  ResponsiveContainer, AreaChart, Area, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip as RTooltip,
} from "recharts";

interface Props {
  toolKey: string;
  toolName: string;
  flashcards: readonly Flashcard[];
  quizQuestions: readonly QuizQuestion[];
}

interface HistoryEvent {
  ts: number;
  k: "c" | "q";       // card | quiz
  ok?: boolean;       // quiz only
}

interface ProgressState {
  seenCards: string[];
  questionStats: Record<string, { c: number; t: number }>;
  history: HistoryEvent[];
  lastCardKey?: string;
  lastQuestionKey?: string;
  lastUpdated: number;
}

type Mode = "all" | "todo" | "review";

const HISTORY_LIMIT = 500;
const empty = (): ProgressState => ({ seenCards: [], questionStats: {}, history: [], lastUpdated: 0 });
const lsKey = (k: string) => `siem-study-progress::${k}`;

function loadLocal(k: string): ProgressState {
  try {
    const raw = localStorage.getItem(lsKey(k));
    if (!raw) return empty();
    const p = JSON.parse(raw) as Partial<ProgressState>;
    return {
      seenCards: Array.isArray(p.seenCards) ? p.seenCards : [],
      questionStats: (p.questionStats && typeof p.questionStats === "object") ? p.questionStats as ProgressState["questionStats"] : {},
      history: Array.isArray(p.history) ? (p.history as HistoryEvent[]).slice(-HISTORY_LIMIT) : [],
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
  // Merge history by timestamp, dedupe identical events
  const seenTs = new Set<string>();
  const hist: HistoryEvent[] = [];
  for (const h of [...a.history, ...b.history].sort((x, y) => x.ts - y.ts)) {
    const sig = `${h.ts}|${h.k}|${h.ok ?? ""}`;
    if (seenTs.has(sig)) continue;
    seenTs.add(sig);
    hist.push(h);
  }
  const newer = b.lastUpdated > a.lastUpdated ? b : a;
  return {
    seenCards: seen,
    questionStats: stats,
    history: hist.slice(-HISTORY_LIMIT),
    lastCardKey: newer.lastCardKey,
    lastQuestionKey: newer.lastQuestionKey,
    lastUpdated: Math.max(a.lastUpdated, b.lastUpdated),
  };
}

function hasMeaningfulProgress(s: ProgressState): boolean {
  return s.seenCards.length > 0 || Object.keys(s.questionStats).length > 0;
}

// ---------- Dashboard helpers ----------

function bucketByDay(events: HistoryEvent[]): Array<{ day: string; cards: number; quiz: number; accuracy: number | null }> {
  if (events.length === 0) return [];
  const byDay = new Map<string, { cards: number; quiz: number; correct: number }>();
  for (const e of events) {
    const d = new Date(e.ts);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const cur = byDay.get(key) ?? { cards: 0, quiz: 0, correct: 0 };
    if (e.k === "c") cur.cards += 1;
    else { cur.quiz += 1; if (e.ok) cur.correct += 1; }
    byDay.set(key, cur);
  }
  return Array.from(byDay.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, v]) => ({
      day: day.slice(5),
      cards: v.cards,
      quiz: v.quiz,
      accuracy: v.quiz > 0 ? Math.round((v.correct / v.quiz) * 100) : null,
    }));
}

function computeTrend(events: HistoryEvent[]): { trend: number; label: "up" | "down" | "flat" } {
  const quiz = events.filter(e => e.k === "q");
  if (quiz.length < 6) return { trend: 0, label: "flat" };
  const half = Math.floor(quiz.length / 2);
  const a = quiz.slice(0, half);
  const b = quiz.slice(half);
  const accA = a.length ? a.filter(x => x.ok).length / a.length : 0;
  const accB = b.length ? b.filter(x => x.ok).length / b.length : 0;
  const diff = Math.round((accB - accA) * 100);
  return { trend: diff, label: diff > 2 ? "up" : diff < -2 ? "down" : "flat" };
}

// ---------- Import parsing ----------

function parseImport(text: string, fileName: string): ProgressState | null {
  const isJson = fileName.toLowerCase().endsWith(".json") || text.trim().startsWith("{");
  try {
    if (isJson) {
      const j = JSON.parse(text);
      const seen = Array.isArray(j.seenCards) ? (j.seenCards as unknown[]).filter((x): x is string => typeof x === "string") : [];
      const qs: ProgressState["questionStats"] = {};
      if (j.questionStats && typeof j.questionStats === "object") {
        for (const [k, v] of Object.entries(j.questionStats as Record<string, { c?: number; t?: number }>)) {
          if (v && typeof v.c === "number" && typeof v.t === "number") qs[k] = { c: v.c, t: v.t };
        }
      }
      const hist: HistoryEvent[] = Array.isArray(j.history)
        ? (j.history as HistoryEvent[]).filter(h => h && typeof h.ts === "number" && (h.k === "c" || h.k === "q"))
        : [];
      return { seenCards: seen, questionStats: qs, history: hist, lastUpdated: Date.now() };
    }
    // CSV: type,key,status,correct,total
    const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length === 0) return null;
    const start = lines[0].toLowerCase().startsWith("type,") ? 1 : 0;
    const seen: string[] = [];
    const qs: ProgressState["questionStats"] = {};
    for (let i = start; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("#") || line.startsWith('"#')) continue;
      const cols = parseCsvRow(line);
      if (cols.length < 3) continue;
      const [type, key, status, correct, total] = cols;
      if (type === "flashcard" && status === "seen" && key) seen.push(key);
      else if (type === "quiz" && key) {
        const c = Number(correct ?? 0), t = Number(total ?? 0);
        if (t > 0) qs[key] = { c: isNaN(c) ? 0 : c, t: isNaN(t) ? 0 : t };
      }
    }
    return { seenCards: seen, questionStats: qs, history: [], lastUpdated: Date.now() };
  } catch { return null; }
}

function parseCsvRow(line: string): string[] {
  const out: string[] = [];
  let cur = "", inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else {
      if (ch === '"') inQ = true;
      else if (ch === ",") { out.push(cur); cur = ""; }
      else cur += ch;
    }
  }
  out.push(cur);
  return out;
}

// ============================================================

export function StudyController({ toolKey, toolName, flashcards, quizQuestions }: Props) {
  const { t } = useLang();
  const { user } = useAuth();
  const { toast } = useToast();
  const [state, setState] = useState<ProgressState>(() => loadLocal(toolKey));
  const [mode, setMode] = useState<Mode>("all");
  const [deckEpoch, setDeckEpoch] = useState(0);
  const [quizEpoch, setQuizEpoch] = useState(0);
  const [deckStart, setDeckStart] = useState(0);
  const [quizStart, setQuizStart] = useState(0);
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "synced" | "offline">("idle");
  const [resetOpen, setResetOpen] = useState(false);
  const [conflict, setConflict] = useState<{ local: ProgressState; remote: ProgressState } | null>(null);
  const remoteLoadedRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => { setState(loadLocal(toolKey)); remoteLoadedRef.current = false; }, [toolKey]);

  // Progress event listeners
  useEffect(() => {
    const onCard = (e: Event) => {
      const d = (e as CustomEvent).detail as { toolKey?: string; cardKey?: string } | undefined;
      if (!d || d.toolKey !== toolKey || !d.cardKey) return;
      setState((prev) => {
        const seen = prev.seenCards.includes(d.cardKey!) ? prev.seenCards : [...prev.seenCards, d.cardKey!];
        const history = [...prev.history, { ts: Date.now(), k: "c" as const }].slice(-HISTORY_LIMIT);
        const next = { ...prev, seenCards: seen, history, lastCardKey: d.cardKey, lastUpdated: Date.now() };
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
        const history = [...prev.history, { ts: Date.now(), k: "q" as const, ok: !!d.correct }].slice(-HISTORY_LIMIT);
        const next = { ...prev, questionStats: stats, history, lastQuestionKey: d.questionKey, lastUpdated: Date.now() };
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

  // Cloud load with conflict detection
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
        const normalized: ProgressState = {
          seenCards: Array.isArray(remote.seenCards) ? remote.seenCards : [],
          questionStats: remote.questionStats ?? {},
          history: Array.isArray(remote.history) ? remote.history : [],
          lastCardKey: remote.lastCardKey,
          lastQuestionKey: remote.lastQuestionKey,
          lastUpdated: remote.lastUpdated ?? 0,
        };
        const local = loadLocal(toolKey);
        const localHas = hasMeaningfulProgress(local);
        const remoteHas = hasMeaningfulProgress(normalized);
        const diverged =
          localHas && remoteHas &&
          Math.abs((local.lastUpdated || 0) - (normalized.lastUpdated || 0)) > 60_000 &&
          (local.seenCards.length !== normalized.seenCards.length ||
            JSON.stringify(local.questionStats) !== JSON.stringify(normalized.questionStats));

        if (diverged) {
          setConflict({ local, remote: normalized });
          setSyncStatus("synced");
          // wait for user resolution before marking loaded
          return;
        }
        const merged = mergeStates(local, normalized);
        saveLocal(toolKey, merged);
        setState(merged);
      }
      remoteLoadedRef.current = true;
      setSyncStatus("synced");
    })();
    return () => { cancelled = true; };
  }, [user, toolKey]);

  // Cloud debounced upsert
  useEffect(() => {
    if (!user || !remoteLoadedRef.current) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(async () => {
      setSyncStatus("syncing");
      const { error } = await (supabase as any)
        .from("study_progress")
        .upsert({ user_id: user.id, tool_key: toolKey, state }, { onConflict: "user_id,tool_key" });
      setSyncStatus(error ? "offline" : "synced");
    }, 800);
    return () => { if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current); };
  }, [state, user, toolKey]);

  // ----- Conflict resolution -----
  const resolveConflict = (strategy: "remote" | "local" | "merge") => {
    if (!conflict) return;
    const next =
      strategy === "remote" ? conflict.remote :
      strategy === "local" ? conflict.local :
      mergeStates(conflict.local, conflict.remote);
    next.lastUpdated = Date.now();
    saveLocal(toolKey, next);
    setState(next);
    setConflict(null);
    remoteLoadedRef.current = true;
    toast({
      title: t("Conflito resolvido", "Conflict resolved"),
      description:
        strategy === "remote" ? t("A usar progresso da cloud.", "Using cloud progress.") :
        strategy === "local" ? t("A manter progresso local.", "Keeping local progress.") :
        t("Progresso combinado.", "Progress merged."),
    });
  };

  // Derived
  const filteredCards = useMemo<Flashcard[]>(() => {
    if (mode === "todo") return flashcards.filter(c => !state.seenCards.includes(c.frontPt));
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
        return !s || s.c === 0;
      });
    }
    if (mode === "review") {
      const scored = quizQuestions.map(q => {
        const s = state.questionStats[q.questionPt];
        const acc = s && s.t > 0 ? s.c / s.t : -1;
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
      await (supabase as any).from("study_progress").delete().eq("user_id", user.id).eq("tool_key", toolKey);
    }
    setDeckEpoch(e => e + 1); setQuizEpoch(e => e + 1);
    setResetOpen(false);
    toast({ title: t("Progresso reiniciado", "Progress reset") });
  }, [toolKey, user, t, toast]);

  const exportJson = () => {
    const payload = {
      tool: toolKey, toolName, exportedAt: new Date().toISOString(),
      flashcardsTotal: flashcards.length, quizTotal: quizQuestions.length,
      seenCards: state.seenCards,
      questionStats: state.questionStats,
      history: state.history,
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

  const handleImport = async (file: File) => {
    const text = await file.text();
    const imported = parseImport(text, file.name);
    if (!imported) {
      toast({ title: t("Falha ao importar", "Import failed"), description: t("Ficheiro inválido.", "Invalid file."), variant: "destructive" });
      return;
    }
    const merged = mergeStates(state, imported);
    merged.lastUpdated = Date.now();
    setState(merged);
    saveLocal(toolKey, merged);
    toast({
      title: t("Progresso importado", "Progress imported"),
      description: t(
        `${imported.seenCards.length} flashcards + ${Object.keys(imported.questionStats).length} perguntas combinados.`,
        `${imported.seenCards.length} flashcards + ${Object.keys(imported.questionStats).length} questions merged.`,
      ),
    });
  };

  // Derived metrics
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

  const dailyData = useMemo(() => bucketByDay(state.history), [state.history]);
  const trend = useMemo(() => computeTrend(state.history), [state.history]);
  const activityData = dailyData.map(d => ({ day: d.day, activity: d.cards + d.quiz }));
  const accuracyData = dailyData.filter(d => d.accuracy !== null).map(d => ({ day: d.day, accuracy: d.accuracy as number }));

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
            <Button size="sm" variant="outline" className="h-7 gap-1.5" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-3 w-3" /> {t("Importar", "Import")}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,application/json,text/csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleImport(f);
                e.target.value = "";
              }}
            />
            <Button size="sm" variant="outline" className="h-7 gap-1.5" onClick={() => setResetOpen(true)}>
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

      {/* Dashboard */}
      <div className="rounded-xl border border-border/60 bg-card/60 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <BarChart3 className="h-4 w-4 text-primary" /> {t("Painel de progresso", "Progress dashboard")}
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            trend.label === "up" ? "bg-primary/10 text-primary" :
            trend.label === "down" ? "bg-destructive/10 text-destructive" :
            "bg-muted text-muted-foreground"
          }`}>
            {trend.label === "up" ? <TrendingUp className="h-3 w-3" /> :
             trend.label === "down" ? <TrendingDown className="h-3 w-3" /> :
             <Minus className="h-3 w-3" />}
            {t("Tendência", "Trend")}: {trend.trend > 0 ? "+" : ""}{trend.trend}%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <Stat label={t("Flashcards", "Flashcards")} value={`${cardsPct}%`} sub={`${cardsSeenCount}/${flashcards.length}`} />
          <Stat label={t("Quiz cobertura", "Quiz coverage")} value={`${quizPct}%`} sub={`${quizAnsweredCount}/${quizQuestions.length}`} />
          <Stat label={t("Acerto", "Accuracy")} value={`${accuracy}%`} sub={`${quizCorrectCount}/${quizAnsweredCount || 0}`} />
        </div>

        {dailyData.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-[11px] font-medium text-muted-foreground mb-1">{t("Atividade diária", "Daily activity")}</div>
              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                    <RTooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                    <Area type="monotone" dataKey="activity" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-muted-foreground mb-1">{t("Acerto ao longo do tempo", "Accuracy over time")}</div>
              <div className="h-36">
                {accuracyData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={accuracyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                      <RTooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                      <Line type="monotone" dataKey="accuracy" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                    {t("Sem respostas de quiz ainda.", "No quiz answers yet.")}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {t("Estuda alguns flashcards ou responde a perguntas para ver gráficos aqui.", "Study some flashcards or answer questions to see charts here.")}
          </p>
        )}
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

      {/* Reset confirmation */}
      <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              {t("Reiniciar progresso?", "Reset progress?")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                `Vais apagar permanentemente o teu progresso de ${toolName}: ${cardsSeenCount} flashcards e ${quizAnsweredCount} respostas. Esta ação não pode ser desfeita.`,
                `You will permanently delete your ${toolName} progress: ${cardsSeenCount} flashcards and ${quizAnsweredCount} answers. This action cannot be undone.`,
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Cancelar", "Cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={reset} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {t("Reiniciar", "Reset")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Conflict resolution */}
      <Dialog open={!!conflict} onOpenChange={(o) => { if (!o) setConflict(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              {t("Conflito de sincronização", "Sync conflict")}
            </DialogTitle>
            <DialogDescription>
              {t(
                "O teu progresso local difere do progresso na cloud. Como queres resolver?",
                "Your local progress differs from the cloud. How would you like to resolve?",
              )}
            </DialogDescription>
          </DialogHeader>

          {conflict && (
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-border/60 p-3">
                <div className="font-semibold mb-1">{t("Local", "Local")}</div>
                <div>{conflict.local.seenCards.length} {t("flashcards", "flashcards")}</div>
                <div>{Object.values(conflict.local.questionStats).reduce((a, v) => a + v.t, 0)} {t("respostas", "answers")}</div>
                <div className="text-muted-foreground mt-1">
                  {conflict.local.lastUpdated ? new Date(conflict.local.lastUpdated).toLocaleString() : "—"}
                </div>
              </div>
              <div className="rounded-lg border border-border/60 p-3">
                <div className="font-semibold mb-1">{t("Cloud", "Cloud")}</div>
                <div>{conflict.remote.seenCards.length} {t("flashcards", "flashcards")}</div>
                <div>{Object.values(conflict.remote.questionStats).reduce((a, v) => a + v.t, 0)} {t("respostas", "answers")}</div>
                <div className="text-muted-foreground mt-1">
                  {conflict.remote.lastUpdated ? new Date(conflict.remote.lastUpdated).toLocaleString() : "—"}
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => resolveConflict("local")}>
              {t("Manter local", "Keep local")}
            </Button>
            <Button variant="outline" onClick={() => resolveConflict("remote")}>
              {t("Usar cloud (mais recente)", "Use cloud (latest)")}
            </Button>
            <Button onClick={() => resolveConflict("merge")}>
              {t("Combinar tudo", "Merge both")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-lg border border-border/50 bg-background/40 p-3">
      <div className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="text-xl font-bold text-foreground tabular-nums">{value}</div>
      {sub && <div className="text-[10px] text-muted-foreground tabular-nums">{sub}</div>}
    </div>
  );
}
