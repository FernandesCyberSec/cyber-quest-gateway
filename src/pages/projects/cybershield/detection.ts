import type { SigmaRule } from "./types";

export const RULES_URL =
  "https://raw.githubusercontent.com/FernandesCyberSec/cybershield-dfir/main/rules/sigma_rules.json";
export const RULES_GITHUB_URL =
  "https://github.com/FernandesCyberSec/cybershield-dfir/blob/main/rules/sigma_rules.json";

/** Same logic as the real engine: linux rules only; every keyword group needs
 *  at least one case-insensitive hit and no exclude keyword may appear; the
 *  highest cvss wins. */
export function matchRules(line: string, rules: readonly SigmaRule[]): SigmaRule[] {
  const text = line.toLowerCase();
  if (!text.trim()) return [];
  return rules
    .filter((r) => r.platform === "linux")
    .filter((r) => {
      const groups = r.keyword_groups ?? [];
      if (groups.length === 0) return false;
      const allGroups = groups.every((g) => g.some((k) => text.includes(k.toLowerCase())));
      const excluded = (r.keywords_exclude ?? []).some((k) => text.includes(k.toLowerCase()));
      return allGroups && !excluded;
    })
    .sort((a, b) => b.cvss - a.cvss);
}

export function bestMatch(line: string, rules: readonly SigmaRule[]): SigmaRule | null {
  return matchRules(line, rules)[0] ?? null;
}

/** "T1548.003 Sudo..." → https://attack.mitre.org/techniques/T1548/003/ */
export function mitreUrl(mitre?: string): string | null {
  const m = mitre?.match(/T(\d{4})(?:\.(\d{3}))?/);
  if (!m) return null;
  return `https://attack.mitre.org/techniques/T${m[1]}/${m[2] ? m[2] + "/" : ""}`;
}

export function isSigmaRuleArray(v: unknown): v is SigmaRule[] {
  return Array.isArray(v) && v.every((r) => r && typeof r === "object" && typeof (r as SigmaRule).id === "string" && typeof (r as SigmaRule).cvss === "number");
}
