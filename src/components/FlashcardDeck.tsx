import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";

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
  const card = cards[index];

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-sm font-semibold text-cyber-blue">{t(titlePt, titleEn)}</h3>
        <span className="text-xs text-muted-foreground">{index + 1}/{cards.length}</span>
      </div>
      <button
        onClick={() => setFlipped(!flipped)}
        className="w-full min-h-[160px] rounded-lg border border-border bg-secondary flex items-center justify-center p-6 cursor-pointer hover:border-cyber-blue/50 transition-colors"
      >
        <p className="text-center text-foreground font-medium">
          {flipped ? t(card.backPt, card.backEn) : t(card.frontPt, card.frontEn)}
        </p>
      </button>
      <p className="text-xs text-muted-foreground text-center mt-2">
        {t("Clica para virar", "Click to flip")}
      </p>
      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          onClick={() => { setIndex(Math.max(0, index - 1)); setFlipped(false); }}
          disabled={index === 0}
          className="rounded-md p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => { setIndex(0); setFlipped(false); }}
          className="rounded-md p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          onClick={() => { setIndex(Math.min(cards.length - 1, index + 1)); setFlipped(false); }}
          disabled={index === cards.length - 1}
          className="rounded-md p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
