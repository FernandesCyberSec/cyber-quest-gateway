import { ZABBIX_INTEGRATIONS } from "./zabbixIntegrations";

export type ZabbixIntegration = (typeof ZABBIX_INTEGRATIONS)[number];

/**
 * Pure helpers for filtering and grouping Zabbix integrations.
 * Extracted so the behavior can be unit-tested independently from React.
 */

export function filterIntegrations(
  list: readonly ZabbixIntegration[],
  opts: { query?: string; category?: string }
): ZabbixIntegration[] {
  const q = (opts.query ?? "").trim().toLowerCase();
  const category = opts.category ?? "all";
  return list.filter((i) => {
    if (category !== "all" && i.category !== category) return false;
    if (!q) return true;
    return (
      i.name.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      (i.descPt || "").toLowerCase().includes(q) ||
      (i.descEn || "").toLowerCase().includes(q)
    );
  });
}

export function groupIntegrationsByCategory(
  list: readonly ZabbixIntegration[]
): Array<readonly [string, ZabbixIntegration[]]> {
  const map = new Map<string, ZabbixIntegration[]>();
  for (const i of list) {
    const arr = map.get(i.category) ?? [];
    arr.push(i);
    map.set(i.category, arr);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([cat, items]) =>
        [cat, [...items].sort((a, b) => a.name.localeCompare(b.name))] as const
    );
}

export function uniqueCategories(list: readonly ZabbixIntegration[]): string[] {
  return Array.from(new Set(list.map((i) => i.category))).sort((a, b) =>
    a.localeCompare(b)
  );
}
