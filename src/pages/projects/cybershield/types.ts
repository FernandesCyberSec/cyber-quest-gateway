export type SigmaPlatform = "linux" | "windows";
export type SigmaSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface SigmaRule {
  id: string;
  title: string;
  platform: SigmaPlatform;
  logsource?: string;
  keyword_groups?: string[][];
  keywords_exclude?: string[];
  cvss: number;
  severity: SigmaSeverity | string;
  sla?: string;
  vector?: string;
  tactic?: string;
  mitre?: string;
  cwe?: string;
  sensor?: string;
  compliance?: string;
  falsepositives?: string[];
  note?: string;
  sigma_id?: string;
  tags?: string[];
  event_id?: number | string;
  threshold?: { count: number; window_sec: number; group_by?: string; group_by_field?: string };
  correlation_of?: string;
}
