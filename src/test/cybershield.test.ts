import { describe, expect, it } from "vitest";
import { bestMatch, isSigmaRuleArray, matchRules, mitreUrl } from "@/pages/projects/cybershield/detection";
import { CS_QUIZ, SIM_EXAMPLES } from "@/pages/projects/cybershield/data";
import type { SigmaRule } from "@/pages/projects/cybershield/types";
import fixture from "./fixtures/cybershield-rules.json";
if (!isSigmaRuleArray(fixture)) throw new Error("Invalid GitHub test fixture");
const rules: SigmaRule[] = fixture;
const example = (label: string) => SIM_EXAMPLES.find(e => e.label === label)?.line ?? "";
const base: SigmaRule = { id: "test", title: "Test", platform: "linux", severity: "HIGH", cvss: 7.0, keyword_groups: [["sudo", "su"], ["COMMAND="]], keywords_exclude: ["benign"] };
describe("CyberShield single-line simulation", () => {
  it("matches the specified sudo sample to cs-lin-001", () => expect(bestMatch(example("sudo (positivo)"), rules)?.id).toBe("cs-lin-001"));
  it("respects the current failed-su exclusion", () => expect(bestMatch(example("su falhado (excluído)"), rules)).toBeNull());
  it("matches successful su to cs-lin-002", () => expect(bestMatch(example("su autorizado (positivo)"), rules)?.id).toBe("cs-lin-002"));
  it("does not alert for the specified benign cron sample", () => expect(bestMatch(example("cron (benigno)"), rules)).toBeNull());
  it("requires a match in every keyword group", () => expect(bestMatch("sudo session opened", [base])).toBeNull());
  it("accepts any keyword in a group without case sensitivity", () => expect(bestMatch("SU command=/bin/test", [base])?.id).toBe("test"));
  it("excludes a line if any exclusion keyword matches case-insensitively", () => expect(bestMatch("sudo COMMAND=BENIGN", [base])).toBeNull());
  it("never evaluates Windows rules", () => expect(bestMatch("sudo COMMAND=test", [{ ...base, platform: "windows" }])).toBeNull());
  it("chooses the highest score", () => expect(bestMatch("sudo COMMAND=test", [base, { ...base, id: "highest", cvss: 9.8 }])?.id).toBe("highest"));
  it("does not emit a brute-force correlation from one failed login", () => expect(bestMatch("Failed password for root from 192.0.2.1", rules)).toBeNull());
  it("does not evaluate threshold or escalation correlation rules", () => expect(matchRules("sudo COMMAND=test", [{ ...base, threshold: { count: 5, window_sec: 60 } }, { ...base, correlation_of: "test" }])).toEqual([]));
  it("does not alert on empty lines or rules without groups", () => { expect(bestMatch(" ", [base])).toBeNull(); expect(bestMatch("test", [{ ...base, keyword_groups: [] }])).toBeNull(); });
  it("maps MITRE subtechniques correctly", () => expect(mitreUrl("T1548.003 Sudo and Sudo Caching")).toBe("https://attack.mitre.org/techniques/T1548/003/"));
});
describe("CyberShield public rule input", () => {
  it("accepts the actual GitHub rule structure", () => expect(isSigmaRuleArray(fixture)).toBe(true));
  it.each([null, [], [{}], [{ ...base, title: null }], [{ ...base, cvss: 11 }], [{ ...base, cvss: NaN }], [{ ...base, keywords_exclude: [42] }], [{ ...base, keyword_groups: [null] }], [{ ...base, mitre: {} }]])("rejects malformed input %j", value => expect(isSigmaRuleArray(value)).toBe(false));
});
describe("CyberShield learning rules", () => {
  const correct = (fragment: string) => { const q = CS_QUIZ.find(q => q.questionPt.includes(fragment)); return q?.options[q.correctIndex]?.pt; };
  it("teaches 5 failures in 60 seconds per source", () => expect(correct("correlação de brute force")).toBe("5 falhas em 60 s pela mesma origem"));
  it("teaches the PROD threshold of 7.0 and all LAB alerts", () => expect(correct("perfis LAB e PROD")).toBe("LAB envia todos os alertas para triagem; PROD só scores ≥ 7.0"));
});
