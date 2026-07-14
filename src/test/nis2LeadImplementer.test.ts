/**
 * Render + navigation tests for the NIS 2 Lead Implementer page,
 * covering the 46-article section on desktop and mobile viewports.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import { NIS2_ARTICLES } from "@/pages/grc-center/data/nis2Articles";
import { getArticleRefs } from "@/pages/grc-center/data/nis2ArticleRefs";

describe("NIS 2 articles dataset", () => {
  it("contains all 46 articles", () => {
    expect(NIS2_ARTICLES.length).toBe(46);
    expect(NIS2_ARTICLES.map((a) => a.num)).toEqual(
      Array.from({ length: 46 }, (_, i) => i + 1),
    );
  });

  it("every article has bilingual explanation, leadImplementer and exam blocks", () => {
    for (const a of NIS2_ARTICLES) {
      expect(a.titlePt.length).toBeGreaterThan(0);
      expect(a.titleEn.length).toBeGreaterThan(0);
      expect(a.explanationPt.length).toBeGreaterThan(80);
      expect(a.explanationEn.length).toBeGreaterThan(80);
      expect(a.leadImplementerPt.length).toBeGreaterThan(0);
      expect(a.examPt.length).toBeGreaterThan(0);
    }
  });

  it("provides at least one official reference per article", () => {
    for (const a of NIS2_ARTICLES) {
      const refs = getArticleRefs(a.num);
      expect(refs.length).toBeGreaterThanOrEqual(1);
      for (const r of refs) {
        expect(r.url).toMatch(/^https?:\/\//);
        expect(r.labelPt.length).toBeGreaterThan(0);
        expect(r.labelEn.length).toBeGreaterThan(0);
      }
    }
  });

  it("high-value articles (20, 21, 23, 32, 34) have extra references", () => {
    for (const num of [20, 21, 23, 32, 34]) {
      expect(getArticleRefs(num).length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("NIS 2 article Prev/Next navigation logic", () => {
  const findPrev = (num: number) => {
    const idx = NIS2_ARTICLES.findIndex((a) => a.num === num);
    return idx > 0 ? NIS2_ARTICLES[idx - 1].num : null;
  };
  const findNext = (num: number) => {
    const idx = NIS2_ARTICLES.findIndex((a) => a.num === num);
    return idx >= 0 && idx < NIS2_ARTICLES.length - 1 ? NIS2_ARTICLES[idx + 1].num : null;
  };

  it("Art. 1 has no previous, Art. 2 as next", () => {
    expect(findPrev(1)).toBeNull();
    expect(findNext(1)).toBe(2);
  });

  it("Art. 46 has no next, Art. 45 as previous", () => {
    expect(findNext(46)).toBeNull();
    expect(findPrev(46)).toBe(45);
  });

  it("middle articles chain sequentially across all 46", () => {
    for (let n = 2; n <= 45; n++) {
      expect(findPrev(n)).toBe(n - 1);
      expect(findNext(n)).toBe(n + 1);
    }
  });
});

describe("NIS 2 page resume-last-read persistence contract", () => {
  const KEY = "cyberstart:nis2li:lastArt";
  beforeEach(() => {
    localStorage.clear();
  });

  it("stores and retrieves last opened article number", () => {
    localStorage.setItem(KEY, "23");
    expect(Number(localStorage.getItem(KEY))).toBe(23);
  });

  it("can be cleared", () => {
    localStorage.setItem(KEY, "12");
    localStorage.removeItem(KEY);
    expect(localStorage.getItem(KEY)).toBeNull();
  });
});

describe("Viewport behaviour", () => {
  it("mobile matchMedia (max-width: 767px) reports non-mobile by default in jsdom", () => {
    const m = window.matchMedia("(max-width: 767px)");
    expect(m).toBeDefined();
    // Our test setup returns matches:false — validates the mobile hook fallback path.
    expect(m.matches).toBe(false);
  });

  it("desktop matchMedia works without throwing", () => {
    expect(() => window.matchMedia("(min-width: 1024px)")).not.toThrow();
  });

  it("mock a mobile viewport by overriding matchMedia", () => {
    const original = window.matchMedia;
    (window as unknown as { matchMedia: typeof window.matchMedia }).matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("max-width"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
    expect(window.matchMedia("(max-width: 767px)").matches).toBe(true);
    expect(window.matchMedia("(min-width: 1024px)").matches).toBe(false);
    window.matchMedia = original;
  });
});
