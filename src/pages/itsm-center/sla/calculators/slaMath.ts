/**
 * Pure SLA calculation functions used by the ITSM SLA calculators.
 * Designed to be unit-testable and to surface invalid inputs as errors
 * instead of silently returning NaN.
 */

export type Severity = "Critical" | "High" | "Medium" | "Low" | "None";

export interface CvssTier {
  severity: Severity;
  /** Maximum days to remediate (CISA BOD 22-01 + ENISA aligned). */
  days: number;
}

/** Parse a numeric input safely. Returns NaN for blank / invalid. */
export function parseNum(v: string | number | null | undefined): number {
  if (v === null || v === undefined || v === "") return NaN;
  const n = typeof v === "number" ? v : Number(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

/** Validate a non-negative integer count, throws Error if invalid. */
export function requireNonNegative(n: number, label: string): number {
  if (!Number.isFinite(n)) throw new Error(`${label}: valor inválido`);
  if (n < 0) throw new Error(`${label}: não pode ser negativo`);
  return n;
}

/**
 * CVSS v3.1 → remediation SLA tier.
 * KEV (CISA Known Exploited Vulnerabilities) overrides to 14 days max
 * when severity is High or Critical (BOD 22-01).
 */
export function cvssTier(score: number, opts: { kev?: boolean } = {}): CvssTier {
  if (!Number.isFinite(score)) throw new Error("CVSS score inválido");
  if (score < 0 || score > 10) throw new Error("CVSS score deve estar entre 0 e 10");
  const s = score;
  let tier: CvssTier;
  if (s >= 9) tier = { severity: "Critical", days: 7 };
  else if (s >= 7) tier = { severity: "High", days: 30 };
  else if (s >= 4) tier = { severity: "Medium", days: 90 };
  else if (s > 0) tier = { severity: "Low", days: 180 };
  else tier = { severity: "None", days: 365 };
  if (opts.kev && (tier.severity === "Critical" || tier.severity === "High")) {
    return { severity: tier.severity, days: Math.min(tier.days, 14) };
  }
  return tier;
}

/** Percentage helper that rejects invalid totals. */
export function pct(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total)) {
    throw new Error("Valores inválidos");
  }
  if (part < 0 || total < 0) throw new Error("Valores não podem ser negativos");
  if (part > total) throw new Error("Parte > total");
  if (total === 0) return 0;
  return (part / total) * 100;
}

/** Patch SLA compliance classification. */
export function patchStatus(critPct: number, highPct: number): "GOOD" | "WARN" | "POOR" {
  if (critPct >= 95 && highPct >= 95) return "GOOD";
  if (critPct >= 85 && highPct >= 85) return "WARN";
  return "POOR";
}

/** NIS2 deadlines from a detection timestamp (ms). */
export function nis2Deadlines(detectedMs: number) {
  if (!Number.isFinite(detectedMs)) throw new Error("Data de deteção inválida");
  const H = 3600 * 1000;
  return {
    earlyWarning: detectedMs + 24 * H,
    incidentNotification: detectedMs + 72 * H,
    finalReport: detectedMs + 30 * 24 * H,
  };
}

/** Phishing takedown classification given average takedown time in hours. */
export function phishStatus(avgHours: number): "GOOD" | "WARN" | "POOR" {
  if (!Number.isFinite(avgHours) || avgHours < 0) throw new Error("Tempo inválido");
  if (avgHours <= 4) return "GOOD";
  if (avgHours <= 12) return "WARN";
  return "POOR";
}
