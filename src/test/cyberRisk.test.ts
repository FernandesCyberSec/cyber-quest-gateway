import { describe, expect, it } from "vitest";
import { calculateAle, riskLevel, riskScore } from "@/pages/cyber-risk/riskMath";
import { assessmentQuiz } from "@/pages/cyber-risk/riskAssessment";
import { managementQuiz } from "@/pages/cyber-risk/riskManagement";

describe("Cyber risk rules", () => {
  it("multiplies likelihood by impact across all 25 cells", () => {
    for (let p = 1; p <= 5; p++) for (let i = 1; i <= 5; i++) expect(riskScore(p, i)).toBe(p * i);
  });
  it("classifies low scores 1–4", () => { for (const n of [1, 2, 3, 4]) expect(riskLevel(n)).toBe("Baixo"); });
  it("classifies medium scores 5–9", () => { for (const n of [5, 6, 8, 9]) expect(riskLevel(n)).toBe("Médio"); });
  it("classifies high scores 10–16", () => { for (const n of [10, 12, 15, 16]) expect(riskLevel(n)).toBe("Alto"); });
  it("classifies critical scores 20–25", () => { for (const n of [20, 25]) expect(riskLevel(n)).toBe("Crítico"); });
  it("calculates SLE from value and exposure percentage", () => expect(calculateAle(100000, 40, 1).sle).toBe(40000));
  it("calculates ALE from SLE and ARO including fractional frequencies", () => expect(calculateAle(100000, 40, 0.5).ale).toBe(20000));
  it("rejects out of range and fractional matrix inputs", () => { for (const n of [0, 6, 1.5, NaN, Infinity]) expect(() => riskScore(n, 3)).toThrow(); });
  it("rejects impossible matrix scores", () => { for (const n of [0, 7, 17, 18, 19, 26, NaN]) expect(() => riskLevel(n)).toThrow(); });
  it("rejects negative, nonfinite and excessive exposure inputs", () => {
    for (const values of [[-1, 40, 1], [100, -1, 1], [100, 101, 1], [100, 50, -1], [Infinity, 40, 1], [100, NaN, 1], [Number.MAX_VALUE, 100, 2]]) expect(() => calculateAle(...values as [number, number, number])).toThrow();
    expect(calculateAle(0, 0, 0)).toEqual({ sle: 0, ale: 0 });
  });
  it.each([{ quiz: assessmentQuiz }, { quiz: managementQuiz }])("provides ten valid questions per module", ({ quiz }) => {
    expect(quiz).toHaveLength(10);
    for (const q of quiz) { expect(q.correctIndex).toBeGreaterThanOrEqual(0); expect(q.correctIndex).toBeLessThan(q.options.length); }
  });
});