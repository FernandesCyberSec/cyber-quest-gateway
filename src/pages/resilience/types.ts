import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";

export type Standard = {
  code: string;
  titlePt: string; titleEn: string;
  scopePt: string; scopeEn: string;
  keyPt: string[]; keyEn: string[];
};

export type TemplateSection = { headingPt: string; headingEn: string; fieldsPt: string[]; fieldsEn: string[] };
export type ReportTemplate = {
  id: string;
  titlePt: string; titleEn: string;
  purposePt: string; purposeEn: string;
  basis: string;
  sections: TemplateSection[];
};

export type ScenarioItem = { pt: string; en: string };
export type Scenario = {
  id: string;
  titlePt: string; titleEn: string;
  contextPt: string; contextEn: string;
  phases: { titlePt: string; titleEn: string; items: ScenarioItem[] }[];
};

export type DomainConfig = {
  key: "risk" | "bcm" | "audit";
  base: string;
  namePt: string; nameEn: string;
  kickerPt: string; kickerEn: string;
  introPt: string; introEn: string;
  lifecycle: { pt: string; en: string; descPt: string; descEn: string }[];
  standards: Standard[];
  templates: ReportTemplate[];
  scenarios: Scenario[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
};

export const o = (pt: string, en = pt) => ({ pt, en });
