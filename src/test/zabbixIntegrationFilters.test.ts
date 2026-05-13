import { describe, it, expect } from "vitest";
import {
  filterIntegrations,
  groupIntegrationsByCategory,
  uniqueCategories,
} from "@/pages/itsm-center/zabbixIntegrationFilters";
import { ZABBIX_INTEGRATIONS } from "@/pages/itsm-center/zabbixIntegrations";

describe("zabbixIntegrationFilters", () => {
  it("returns the full list when no filters are provided", () => {
    expect(filterIntegrations(ZABBIX_INTEGRATIONS, {})).toHaveLength(
      ZABBIX_INTEGRATIONS.length
    );
  });

  it('treats category "all" as no category filter', () => {
    expect(
      filterIntegrations(ZABBIX_INTEGRATIONS, { category: "all" })
    ).toHaveLength(ZABBIX_INTEGRATIONS.length);
  });

  it("filters by exact category", () => {
    const cat = ZABBIX_INTEGRATIONS[0].category;
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, { category: cat });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((i) => i.category === cat)).toBe(true);
  });

  it("matches case-insensitive name search", () => {
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, { query: "GMAIL" });
    expect(r.some((i) => i.name === "Gmail")).toBe(true);
  });

  it("matches description search in PT and EN", () => {
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, { query: "alert" });
    expect(r.length).toBeGreaterThan(0);
  });

  it("trims whitespace in the query", () => {
    const r1 = filterIntegrations(ZABBIX_INTEGRATIONS, { query: "  Slack  " });
    const r2 = filterIntegrations(ZABBIX_INTEGRATIONS, { query: "Slack" });
    expect(r1).toEqual(r2);
  });

  it("returns no duplicates when filtering", () => {
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, { query: "a" });
    const names = r.map((i) => i.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("combines category + query intersect", () => {
    const cat = ZABBIX_INTEGRATIONS[0].category;
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, {
      category: cat,
      query: "z",
    });
    expect(r.every((i) => i.category === cat)).toBe(true);
  });

  it("returns an empty array when nothing matches", () => {
    const r = filterIntegrations(ZABBIX_INTEGRATIONS, {
      query: "__no_match_xyz_123__",
    });
    expect(r).toEqual([]);
  });

  it("groups results alphabetically by category and name", () => {
    const grouped = groupIntegrationsByCategory(ZABBIX_INTEGRATIONS);
    const cats = grouped.map(([c]) => c);
    expect(cats).toEqual([...cats].sort((a, b) => a.localeCompare(b)));
    for (const [, items] of grouped) {
      const names = items.map((i) => i.name);
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    }
  });

  it("uniqueCategories returns sorted unique values", () => {
    const cats = uniqueCategories(ZABBIX_INTEGRATIONS);
    expect(cats).toEqual([...cats].sort((a, b) => a.localeCompare(b)));
    expect(new Set(cats).size).toBe(cats.length);
  });
});
