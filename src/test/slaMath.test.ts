import { describe, it, expect } from "vitest";
import { cvssTier, pct, patchStatus, nis2Deadlines, phishStatus, parseNum, requireNonNegative } from "@/pages/itsm-center/sla/calculators/slaMath";

describe("slaMath", () => {
  describe("cvssTier", () => {
    it("classifies severity tiers from CVSS v3.1", () => {
      expect(cvssTier(9.8).severity).toBe("Critical");
      expect(cvssTier(9.8).days).toBe(7);
      expect(cvssTier(7.5).severity).toBe("High");
      expect(cvssTier(7.5).days).toBe(30);
      expect(cvssTier(5.4).severity).toBe("Medium");
      expect(cvssTier(5.4).days).toBe(90);
      expect(cvssTier(3.1).severity).toBe("Low");
      expect(cvssTier(3.1).days).toBe(180);
      expect(cvssTier(0).severity).toBe("None");
    });
    it("KEV (CISA BOD 22-01) caps Critical/High at 14 days", () => {
      expect(cvssTier(9.8, { kev: true }).days).toBe(7); // already below
      expect(cvssTier(7.5, { kev: true }).days).toBe(14); // capped from 30
      expect(cvssTier(5.0, { kev: true }).days).toBe(90); // KEV doesn't cap Medium
    });
    it("rejects out-of-range or invalid scores", () => {
      expect(() => cvssTier(11)).toThrow();
      expect(() => cvssTier(-1)).toThrow();
      expect(() => cvssTier(NaN)).toThrow();
    });
  });

  describe("pct", () => {
    it("computes percentage", () => {
      expect(pct(50, 200)).toBe(25);
      expect(pct(0, 10)).toBe(0);
      expect(pct(10, 0)).toBe(0); // empty bucket → 0%
    });
    it("rejects bad inputs", () => {
      expect(() => pct(-1, 10)).toThrow();
      expect(() => pct(15, 10)).toThrow();
      expect(() => pct(NaN, 10)).toThrow();
    });
  });

  describe("patchStatus", () => {
    it("classifies overall compliance", () => {
      expect(patchStatus(96, 97)).toBe("GOOD");
      expect(patchStatus(90, 92)).toBe("WARN");
      expect(patchStatus(70, 80)).toBe("POOR");
    });
  });

  describe("nis2Deadlines", () => {
    it("computes 24h / 72h / 1 month windows", () => {
      const start = Date.UTC(2026, 0, 1, 12, 0, 0);
      const d = nis2Deadlines(start);
      expect(d.earlyWarning - start).toBe(24 * 3600_000);
      expect(d.incidentNotification - start).toBe(72 * 3600_000);
      expect(d.finalReport - start).toBe(30 * 24 * 3600_000);
    });
  });

  describe("phishStatus", () => {
    it("buckets avg takedown time", () => {
      expect(phishStatus(2)).toBe("GOOD");
      expect(phishStatus(8)).toBe("WARN");
      expect(phishStatus(24)).toBe("POOR");
      expect(() => phishStatus(-1)).toThrow();
    });
  });

  describe("helpers", () => {
    it("parseNum handles blank, comma decimals, junk", () => {
      expect(parseNum("3,14")).toBeCloseTo(3.14);
      expect(parseNum("")).toBeNaN();
      expect(parseNum("abc")).toBeNaN();
    });
    it("requireNonNegative guards", () => {
      expect(requireNonNegative(0, "x")).toBe(0);
      expect(() => requireNonNegative(-1, "x")).toThrow();
      expect(() => requireNonNegative(NaN, "x")).toThrow();
    });
  });
});
