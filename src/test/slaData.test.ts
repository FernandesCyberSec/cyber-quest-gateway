import { describe, it, expect } from "vitest";
import { NIS2_SLA_META } from "@/pages/itsm-center/data/sla/nis2";
import { SOC_SLA_META } from "@/pages/itsm-center/data/sla/soc";
import { PHISH_SLA_META } from "@/pages/itsm-center/data/sla/phish";
import { PATCH_SLA_META } from "@/pages/itsm-center/data/sla/patch";
import { VULN_SLA_META } from "@/pages/itsm-center/data/sla/vuln";

/**
 * Guard test: every SLA module must ship 15 rules with bilingual PT/EN
 * step-by-step explanations. The "Explicação" dialog in
 * MetricToolCenterPage renders these arrays directly, so missing entries
 * would silently strip the button from the UI.
 */
const MODULES = [
  { name: "NIS2", meta: NIS2_SLA_META },
  { name: "SOC", meta: SOC_SLA_META },
  { name: "Phish", meta: PHISH_SLA_META },
  { name: "Patch", meta: PATCH_SLA_META },
  { name: "Vuln", meta: VULN_SLA_META },
] as const;

describe("SLA data — Explicação coverage", () => {
  for (const { name, meta } of MODULES) {
    describe(name, () => {
      it("has exactly 15 rules", () => {
        expect(meta.rules.length).toBe(15);
      });

      it("each rule has a unique PT/EN title and description", () => {
        const ptSet = new Set<string>();
        const enSet = new Set<string>();
        for (const r of meta.rules) {
          expect(r.pt.trim().length).toBeGreaterThan(0);
          expect(r.en.trim().length).toBeGreaterThan(0);
          expect(r.descPt.trim().length).toBeGreaterThan(0);
          expect(r.descEn.trim().length).toBeGreaterThan(0);
          ptSet.add(r.pt);
          enSet.add(r.en);
        }
        expect(ptSet.size).toBe(meta.rules.length);
        expect(enSet.size).toBe(meta.rules.length);
      });

      it.each(Array.from({ length: 15 }, (_, i) => i))(
        "rule %i ships PT and EN steps (>=3, non-empty)",
        (i) => {
          const r = meta.rules[i];
          expect(r.stepsPt, `rule ${i + 1} missing stepsPt`).toBeDefined();
          expect(r.stepsEn, `rule ${i + 1} missing stepsEn`).toBeDefined();
          expect(r.stepsPt!.length).toBeGreaterThanOrEqual(3);
          expect(r.stepsEn!.length).toBeGreaterThanOrEqual(3);
          expect(r.stepsPt!.length).toBe(r.stepsEn!.length);
          for (const s of r.stepsPt!) expect(s.trim().length).toBeGreaterThan(0);
          for (const s of r.stepsEn!) expect(s.trim().length).toBeGreaterThan(0);
        },
      );
    });
  }
});
