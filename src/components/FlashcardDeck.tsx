import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { RotateCcw, ChevronLeft, ChevronRight, FlipVertical } from "lucide-react";

export interface Flashcard {
  frontPt: string;
  frontEn: string;
  backPt: string;
  backEn: string;
}

interface FlashcardDeckProps {
  cards: Flashcard[];
  titlePt: string;
  titleEn: string;
}

export function FlashcardDeck({ cards, titlePt, titleEn }: FlashcardDeckProps) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!cards || cards.length === 0) return null;
  const card = cards[index];
  if (!card) return null;

  return (
    <div className="rounded-xl border border-border/50 bg-card p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">{t(titlePt, titleEn)}</h3>
        <span className="text-xs font-medium text-muted-foreground tabular-nums bg-muted rounded-md px-2 py-0.5">
          {index + 1}/{cards.length}
        </span>
      </div>
      
      <button
        onClick={() => setFlipped(!flipped)}
        className="w-full min-h-[180px] rounded-xl border border-border/40 bg-gradient-to-br from-muted/50 to-secondary/50 flex flex-col items-center justify-center p-6 cursor-pointer hover:border-accent/40 transition-all duration-300 group"
      >
        <p className="text-center text-foreground font-medium leading-relaxed">
          {flipped ? t(card.backPt, card.backEn) : t(card.frontPt, card.frontEn)}
        </p>
        <div className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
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
        >
          <RotateCcw className="h-4 w-4" />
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
