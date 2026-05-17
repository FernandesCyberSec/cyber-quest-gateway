import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { RotateCcw, ChevronLeft, ChevronRight, FlipVertical, Shuffle } from "lucide-react";

export interface Flashcard {
  frontPt: string;
  frontEn: string;
  backPt: string;
  backEn: string;
}

interface FlashcardDeckProps {
  cards?: Flashcard[];
  jsonPath?: string;
  titlePt: string;
  titleEn: string;
  /** Optional progress key — emits `siem:card-seen` events when set. */
  progressKey?: string;
  /** When true, keep card order; do not shuffle on mount. */
  noShuffle?: boolean;
  /** Initial card index (default 0). */
  initialIndex?: number;
}

const flashcardDataCache = new Map<string, Promise<Flashcard[]>>();

function loadFlashcards(jsonPath: string) {
  const cached = flashcardDataCache.get(jsonPath);
  if (cached) return cached;
  const request = fetch(jsonPath).then((r) => r.json() as Promise<Flashcard[]>);
  flashcardDataCache.set(jsonPath, request);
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

export function FlashcardDeck({ cards: propCards, jsonPath, titlePt, titleEn, progressKey, noShuffle, initialIndex }: FlashcardDeckProps) {
  const { t, pick } = useLang();
  const [allCards, setAllCards] = useState<Flashcard[]>(propCards || []);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(initialIndex ?? 0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (jsonPath) {
      loadFlashcards(jsonPath)
        .then((data: Flashcard[]) => {
          setAllCards(data);
          setCards(noShuffle ? data : shuffleArray(data).slice(0, 20));
        })
        .catch(() => {});
    } else if (propCards) {
      setAllCards(propCards);
      setCards(noShuffle ? [...propCards] : propCards);
    }
  }, [jsonPath, propCards, noShuffle]);

  const handleShuffle = () => {
    setCards(shuffleArray(allCards).slice(0, 20));
    setIndex(0);
    setFlipped(false);
  };

  if (!cards || cards.length === 0) return null;
  const card = cards[index];
  if (!card) return null;

  return (
    <div className="rounded-xl border border-border/50 bg-card p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">{pick(titlePt, titleEn)}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground tabular-nums bg-muted rounded-md px-2 py-0.5">
            {index + 1}/{cards.length}
          </span>
          {allCards.length > 20 && (
            <span className="text-[10px] text-muted-foreground">
              ({allCards.length} {t("total", "total")})
            </span>
          )}
        </div>
      </div>
      
      <button
        onClick={() => {
          const next = !flipped;
          setFlipped(next);
          if (next && progressKey) {
            try {
              window.dispatchEvent(new CustomEvent("siem:card-seen", { detail: { toolKey: progressKey, index, cardKey: card.frontPt } }));
            } catch { /* ignore */ }
          }
        }}
        className="w-full min-h-[180px] rounded-xl border border-border/40 bg-gradient-to-br from-muted/50 to-secondary/50 flex flex-col items-center justify-center p-6 cursor-pointer hover:border-accent/40 transition-all duration-300 group"
      >
        <p className="text-center text-foreground font-medium leading-relaxed">
          {flipped ? pick(card.backPt, card.backEn) : pick(card.frontPt, card.frontEn)}
        </p>
        <div className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground group-hover:text-foreground transition-colors">
          <FlipVertical className="h-3 w-3" />
          {t("Clica para virar", "Click to flip")}
        </div>
      </button>

      <div className="flex items-center justify-center gap-3 mt-4">
        <button
          onClick={() => { setIndex(Math.max(0, index - 1)); setFlipped(false); }}
          disabled={index === 0}
          className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => { setIndex(0); setFlipped(false); }}
          className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
          title={t("Recomeçar", "Restart")}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          onClick={handleShuffle}
          className="rounded-lg p-2 text-primary hover:text-primary hover:bg-primary/10 transition-all"
          title={t("Baralhar", "Shuffle")}
        >
          <Shuffle className="h-4 w-4" />
        </button>
        <button
          onClick={() => { setIndex(Math.min(cards.length - 1, index + 1)); setFlipped(false); }}
          disabled={index === cards.length - 1}
          className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-all"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
