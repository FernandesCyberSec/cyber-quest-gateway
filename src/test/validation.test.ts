import { describe, it, expect } from "vitest";
import { validateQuizQuestions, validateFlashcards, sanitizeHtml } from "@/shared/lib/validation";

describe("validateQuizQuestions", () => {
  it("should accept valid questions", () => {
    const valid = [{
      questionPt: "Pergunta?",
      questionEn: "Question?",
      options: [{ pt: "A", en: "A" }, { pt: "B", en: "B" }],
      correctIndex: 0,
      explanationPt: "Explicação",
      explanationEn: "Explanation",
    }];
    expect(validateQuizQuestions(valid)).toHaveLength(1);
  });

  it("should reject invalid questions", () => {
    const invalid = [
      { questionPt: "", questionEn: "Q", options: [], correctIndex: 0, explanationPt: "E", explanationEn: "E" },
      { questionPt: "Q", questionEn: "Q", options: [{ pt: "A", en: "A" }], correctIndex: 5, explanationPt: "E", explanationEn: "E" },
      null,
      42,
      "string",
    ];
    expect(validateQuizQuestions(invalid)).toHaveLength(0);
  });
});

describe("validateFlashcards", () => {
  it("should accept valid flashcards", () => {
    const valid = [{ frontPt: "F", frontEn: "F", backPt: "B", backEn: "B" }];
    expect(validateFlashcards(valid)).toHaveLength(1);
  });

  it("should reject empty strings", () => {
    const invalid = [{ frontPt: "", frontEn: "F", backPt: "B", backEn: "B" }];
    expect(validateFlashcards(invalid)).toHaveLength(0);
  });
});

describe("sanitizeHtml", () => {
  it("should escape HTML entities", () => {
    expect(sanitizeHtml("<script>alert('xss')</script>")).not.toContain("<script>");
  });

  it("should preserve normal text", () => {
    expect(sanitizeHtml("Hello World")).toBe("Hello World");
  });
});
