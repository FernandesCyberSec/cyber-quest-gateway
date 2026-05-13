import { describe, it, expect } from "vitest";
import { GRAFANA_INTEGRATIONS, GRAFANA_SWITCHES } from "@/pages/itsm-center/grafanaIntegrations";
import {
  filterIntegrations,
  groupIntegrationsByCategory,
  uniqueCategories,
} from "@/pages/itsm-center/zabbixIntegrationFilters";

describe("GRAFANA_INTEGRATIONS catalogue", () => {
  it("contains exactly 200 unique integrations", () => {
    const names = GRAFANA_INTEGRATIONS.map((i) => i.name);
    expect(names.length).toBe(200);
    expect(new Set(names).size).toBe(200);
  });

  it.each(GRAFANA_INTEGRATIONS.map((i) => [i.name, i] as const))(
    "%s has parallel PT/EN content with matching step counts",
    (_name, item) => {
      expect(item.descPt.trim().length).toBeGreaterThan(0);
      expect(item.descEn.trim().length).toBeGreaterThan(0);
      expect(item.linuxPt.length).toBe(item.linuxEn.length);
      expect(item.windowsPt.length).toBe(item.windowsEn.length);
      expect(item.linuxPt.length).toBeGreaterThan(0);
      expect(item.windowsPt.length).toBeGreaterThan(0);
    }
  );
});

describe("Grafana integrations search/filters", () => {
  it("filters by category and query in PT/EN", () => {
    const cats = uniqueCategories(GRAFANA_INTEGRATIONS as any);
    expect(cats.length).toBeGreaterThan(1);
    const sample = GRAFANA_INTEGRATIONS[0];
    const r = filterIntegrations(GRAFANA_INTEGRATIONS as any, {
      category: sample.category,
      query: sample.name.slice(0, 2),
    });
    expect(r.every((i) => i.category === sample.category)).toBe(true);
  });

  it("groups results alphabetically", () => {
    const grouped = groupIntegrationsByCategory(GRAFANA_INTEGRATIONS as any);
    const cats = grouped.map(([c]) => c);
    expect(cats).toEqual([...cats].sort((a, b) => a.localeCompare(b)));
  });
});

describe("GRAFANA_SWITCHES", () => {
  it("has unique models with parallel step counts", () => {
    const models = GRAFANA_SWITCHES.map((s) => s.model);
    expect(new Set(models).size).toBe(models.length);
    for (const sw of GRAFANA_SWITCHES) {
      expect(sw.stepsPt.length).toBe(sw.stepsEn.length);
      expect(sw.stepsPt.length).toBeGreaterThan(0);
    }
  });
});
