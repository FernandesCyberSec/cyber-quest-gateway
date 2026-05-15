import { describe, it, expect } from "vitest";
import * as splunk from "@/pages/itsm-center/data/splunk";
import * as wazuh from "@/pages/itsm-center/data/wazuh";
import * as qradar from "@/pages/itsm-center/data/qradar";
import * as elasticSiem from "@/pages/itsm-center/data/elastic-siem";
import * as elasticSec from "@/pages/itsm-center/data/elastic-security";
import * as ossec from "@/pages/itsm-center/data/ossec";
import * as openxdr from "@/pages/itsm-center/data/openxdr";
import { SIEM_DECKS } from "@/pages/itsm-center/data/siemStudy";

const SUITES = [
  ["splunk", splunk],
  ["wazuh", wazuh],
  ["qradar", qradar],
  ["elastic-siem", elasticSiem],
  ["elastic-security", elasticSec],
  ["ossec", ossec],
  ["openxdr", openxdr],
] as const;

describe.each(SUITES)("SIEM data parity · %s", (key, mod) => {
  const m = mod as any;

  it("TOOL_META has matching PT/EN intros", () => {
    expect(m.TOOL_META.introPt.trim().length).toBeGreaterThan(0);
    expect(m.TOOL_META.introEn.trim().length).toBeGreaterThan(0);
    expect(m.TOOL_META.officialUrl).toMatch(/^https?:\/\//);
  });

  it("RULES are bilingual with parallel explanation steps", () => {
    expect(m.RULES.length).toBeGreaterThan(0);
    for (const r of m.RULES) {
      expect(r.pt.trim().length).toBeGreaterThan(0);
      expect(r.en.trim().length).toBeGreaterThan(0);
      expect(r.descPt.trim().length).toBeGreaterThan(0);
      expect(r.descEn.trim().length).toBeGreaterThan(0);
      expect(r.explain.stepsPt.length).toBe(r.explain.stepsEn.length);
      expect(r.explain.stepsPt.length).toBeGreaterThan(0);
    }
  });

  it("EXAMPLES are bilingual with parallel step counts", () => {
    expect(m.EXAMPLES.length).toBeGreaterThan(0);
    for (const e of m.EXAMPLES) {
      expect(e.purposePt.trim().length).toBeGreaterThan(0);
      expect(e.purposeEn.trim().length).toBeGreaterThan(0);
      expect(e.stepsPt.length).toBe(e.stepsEn.length);
    }
  });

  it("INTEGRATIONS have unique names and parallel Linux/Windows steps", () => {
    const names = m.INTEGRATIONS.map((i: any) => i.name);
    expect(new Set(names).size).toBe(names.length);
    for (const i of m.INTEGRATIONS) {
      expect(i.descPt.trim().length).toBeGreaterThan(0);
      expect(i.descEn.trim().length).toBeGreaterThan(0);
      expect(i.linuxPt.length).toBe(i.linuxEn.length);
      expect(i.windowsPt.length).toBe(i.windowsEn.length);
      expect(i.linuxPt.length).toBeGreaterThan(0);
      expect(i.windowsPt.length).toBeGreaterThan(0);
    }
  });

  it("SWITCHES include the new Huawei S6730/S5735 with parallel steps", () => {
    const models = m.SWITCHES.map((s: any) => s.model);
    expect(models).toContain("Huawei S6730");
    expect(models).toContain("Huawei S5735");
    for (const s of m.SWITCHES) {
      expect(s.stepsPt.length).toBe(s.stepsEn.length);
      expect(s.stepsPt.length).toBeGreaterThan(0);
    }
  });

  it(`has a study deck under SIEM_DECKS["${key}"] with bilingual flashcards/quiz`, () => {
    const deck = (SIEM_DECKS as any)[key];
    expect(deck).toBeTruthy();
    expect(deck.flashcards.length).toBeGreaterThan(0);
    expect(deck.quiz.length).toBeGreaterThan(0);
    for (const c of deck.flashcards) {
      expect(c.frontPt.length).toBeGreaterThan(0);
      expect(c.frontEn.length).toBeGreaterThan(0);
      expect(c.backPt.length).toBeGreaterThan(0);
      expect(c.backEn.length).toBeGreaterThan(0);
    }
    for (const q of deck.quiz) {
      expect(q.questionPt.length).toBeGreaterThan(0);
      expect(q.questionEn.length).toBeGreaterThan(0);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      for (const opt of q.options) {
        expect(opt.pt.length).toBeGreaterThan(0);
        expect(opt.en.length).toBeGreaterThan(0);
      }
    }
  });
});
