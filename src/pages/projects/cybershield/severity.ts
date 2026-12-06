export function severityClass(sev: string): string {
  switch (sev.toUpperCase()) {
    case "CRITICAL": return "bg-risk-critical/15 text-risk-critical border-risk-critical/40";
    case "HIGH": return "bg-risk-high/15 text-risk-high border-risk-high/40";
    case "MEDIUM": return "bg-risk-medium/15 text-risk-medium border-risk-medium/40";
    default: return "bg-risk-low/15 text-risk-low border-risk-low/40";
  }
}
export const SEVERITY_PT: Record<string, string> = { CRITICAL: "Crítica", HIGH: "Alta", MEDIUM: "Média", LOW: "Baixa" };
