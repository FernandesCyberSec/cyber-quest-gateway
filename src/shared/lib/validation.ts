/**
 * Input validation utilities using Zod
 * @module validation
 */
import { z } from "zod";
import type { QuizQuestion, FlashcardItem, CommandEntry } from "@/shared/types";

/** Quiz question validation schema */
export const quizQuestionSchema = z.object({
  questionPt: z.string().min(1),
  questionEn: z.string().min(1),
  options: z.array(z.object({ pt: z.string(), en: z.string() })).min(2).max(6),
  correctIndex: z.number().int().min(0),
  explanationPt: z.string().min(1),
  explanationEn: z.string().min(1),
}).refine(
  (data) => data.correctIndex < data.options.length,
  { message: "correctIndex must be within options range" }
);

/** Flashcard validation schema */
export const flashcardSchema = z.object({
  frontPt: z.string().min(1),
  frontEn: z.string().min(1),
  backPt: z.string().min(1),
  backEn: z.string().min(1),
});

/** Command entry validation schema */
export const commandSchema = z.object({
  command: z.string().min(1),
  descriptionPt: z.string().min(1),
  descriptionEn: z.string().min(1),
});

/**
 * Validates an array of quiz questions, filtering out invalid entries
 */
export function validateQuizQuestions(data: unknown[]): QuizQuestion[] {
  return data.filter((item): item is QuizQuestion => {
    const result = quizQuestionSchema.safeParse(item);
    return result.success;
  });
}

/**
 * Validates an array of flashcards, filtering out invalid entries
 */
export function validateFlashcards(data: unknown[]): FlashcardItem[] {
  return data.filter((item): item is FlashcardItem => {
    const result = flashcardSchema.safeParse(item);
    return result.success;
  });
}

/**
 * Validates an array of commands, filtering out invalid entries
 */
export function validateCommands(data: unknown[]): CommandEntry[] {
  return data.filter((item): item is CommandEntry => {
    const result = commandSchema.safeParse(item);
    return result.success;
  });
}

/**
 * Sanitizes a string to prevent XSS in HTML contexts
 */
export function sanitizeHtml(str: string): string {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
