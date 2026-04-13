/**
 * Core application types for CyberStart Student
 * @module types
 */

/** Supported languages */
export type Lang = "pt" | "en";

/** A bilingual text pair */
export interface BilingualText {
  pt: string;
  en: string;
}

/** Quiz question structure */
export interface QuizQuestion {
  questionPt: string;
  questionEn: string;
  options: BilingualText[];
  correctIndex: number;
  explanationPt: string;
  explanationEn: string;
}

/** Flashcard structure */
export interface FlashcardItem {
  frontPt: string;
  frontEn: string;
  backPt: string;
  backEn: string;
}

/** Command reference entry */
export interface CommandEntry {
  command: string;
  descriptionPt: string;
  descriptionEn: string;
}

/** Configuration section for tools */
export interface ConfigSection {
  titlePt: string;
  titleEn: string;
  items: BilingualText[];
}

/** Tool configuration data for PDF export */
export interface ToolConfigData {
  toolName: string;
  configSections: ConfigSection[];
  commands: CommandEntry[];
}

/** Navigation item */
export interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

/** Theme mode */
export type ThemeMode = "dark" | "light" | "system";

/** Feature flag keys */
export type FeatureFlag = "auth" | "progress" | "offline" | "analytics";
