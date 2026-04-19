/**
 * Report drafts — local-first persistence (browser localStorage).
 * No authentication required. All data lives 100% on the user's device.
 */

export type ReportTemplate =
  | "rgpd_dpia"
  | "iso27001_soa"
  | "nis2_incident"
  | "bia"
  | "incident_response"
  | "vulnerability_assessment"
  | "threat_hunt"
  | "pentest_engagement";

export interface ReportDraft<T = Record<string, unknown>> {
  id: string;
  template: ReportTemplate;
  title: string;
  data: T;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = "cyberstart.report_drafts.v1";

function readAll(): ReportDraft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(rows: ReportDraft[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    /* quota or privacy mode — ignore */
  }
}

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Result shape mirrors Supabase responses ({ data, error }) so callers don't need to change. */
type Result<T> = { data: T | null; error: { message: string } | null };

export async function listDrafts(template: ReportTemplate): Promise<Result<ReportDraft[]>> {
  const rows = readAll()
    .filter((d) => d.template === template)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return { data: rows, error: null };
}

export async function getDraft(id: string): Promise<Result<ReportDraft>> {
  const row = readAll().find((d) => d.id === id) ?? null;
  return { data: row, error: null };
}

export async function createDraft<T extends Record<string, unknown>>(
  template: ReportTemplate,
  title: string,
  data: T,
): Promise<Result<ReportDraft<T>>> {
  const now = new Date().toISOString();
  const row: ReportDraft<T> = {
    id: newId(),
    template,
    title: title || "Untitled draft",
    data,
    created_at: now,
    updated_at: now,
  };
  const rows = readAll();
  rows.push(row as ReportDraft);
  writeAll(rows);
  return { data: row, error: null };
}

export async function updateDraft<T extends Record<string, unknown>>(
  id: string,
  title: string,
  data: T,
): Promise<Result<ReportDraft<T>>> {
  const rows = readAll();
  const idx = rows.findIndex((d) => d.id === id);
  if (idx === -1) return { data: null, error: { message: "Draft not found" } };
  const updated: ReportDraft<T> = {
    ...(rows[idx] as ReportDraft<T>),
    title,
    data,
    updated_at: new Date().toISOString(),
  };
  rows[idx] = updated as ReportDraft;
  writeAll(rows);
  return { data: updated, error: null };
}

export async function deleteDraft(id: string): Promise<{ error: { message: string } | null }> {
  const rows = readAll().filter((d) => d.id !== id);
  writeAll(rows);
  return { error: null };
}

/** Bulk delete drafts by ID list. */
export async function deleteDrafts(ids: string[]): Promise<{ error: { message: string } | null; count: number }> {
  if (!ids.length) return { error: null, count: 0 };
  const set = new Set(ids);
  const rows = readAll().filter((d) => !set.has(d.id));
  writeAll(rows);
  return { error: null, count: ids.length };
}

/** Duplicate a draft (creates a new row with " (cópia)" suffix). */
export async function duplicateDraft(id: string): Promise<Result<ReportDraft>> {
  const rows = readAll();
  const src = rows.find((d) => d.id === id);
  if (!src) return { data: null, error: { message: "Draft not found" } };
  const now = new Date().toISOString();
  const copy: ReportDraft = {
    id: newId(),
    template: src.template,
    title: `${src.title} (cópia)`,
    data: src.data,
    created_at: now,
    updated_at: now,
  };
  rows.push(copy);
  writeAll(rows);
  return { data: copy, error: null };
}

/** List ALL drafts for the stats dashboard. */
export async function listAllUserDrafts(): Promise<Result<ReportDraft[]>> {
  const rows = readAll().sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return { data: rows, error: null };
}

/** Template metadata (PT + EN labels, route, legal basis). */
export const REPORT_TEMPLATES: Array<{
  key: ReportTemplate;
  route: string;
  titlePt: string; titleEn: string;
  descPt: string; descEn: string;
  legal: string;
  category: "GRC" | "SecOps" | "BlueTeam" | "OffSec";
}> = [
  {
    key: "rgpd_dpia", route: "/reports/rgpd-dpia",
    titlePt: "DPIA — Avaliação de Impacto sobre a Proteção de Dados",
    titleEn: "DPIA — Data Protection Impact Assessment",
    descPt: "Obrigatório para tratamentos de alto risco (Art. 35.º RGPD).",
    descEn: "Mandatory for high-risk processing (GDPR Art. 35).",
    legal: "RGPD Art. 35 · CNPD Reg. 798/2018",
    category: "GRC",
  },
  {
    key: "iso27001_soa", route: "/reports/iso27001-soa",
    titlePt: "ISO 27001 — Statement of Applicability (SoA)",
    titleEn: "ISO 27001 — Statement of Applicability (SoA)",
    descPt: "Justificação da inclusão/exclusão dos 93 controlos do Anexo A.",
    descEn: "Justification for inclusion/exclusion of the 93 Annex A controls.",
    legal: "ISO/IEC 27001:2022 §6.1.3 d)",
    category: "GRC",
  },
  {
    key: "nis2_incident", route: "/reports/nis2-incident",
    titlePt: "NIS2 — Notificação de Incidente Significativo",
    titleEn: "NIS2 — Significant Incident Notification",
    descPt: "Aviso preliminar em 24h, notificação em 72h, relatório final em 1 mês.",
    descEn: "Early warning in 24h, notification in 72h, final report in 1 month.",
    legal: "Diretiva (UE) 2022/2555 Art. 23 · DL 65/2021",
    category: "GRC",
  },
  {
    key: "bia", route: "/reports/bia",
    titlePt: "BIA — Business Impact Analysis",
    titleEn: "BIA — Business Impact Analysis",
    descPt: "Identificação de processos críticos, RTO/RPO e dependências.",
    descEn: "Identification of critical processes, RTO/RPO and dependencies.",
    legal: "ISO 22301:2019 §8.2.2",
    category: "GRC",
  },
  {
    key: "incident_response", route: "/reports/incident-response",
    titlePt: "Relatório de Resposta a Incidente (IR)",
    titleEn: "Incident Response Report (IR)",
    descPt: "Cronologia, contenção, erradicação, recuperação e lições aprendidas (NIST SP 800-61r2).",
    descEn: "Timeline, containment, eradication, recovery and lessons learned (NIST SP 800-61r2).",
    legal: "NIST SP 800-61r2 · ENISA CSIRT good practices",
    category: "SecOps",
  },
  {
    key: "vulnerability_assessment", route: "/reports/vulnerability-assessment",
    titlePt: "Avaliação de Vulnerabilidades",
    titleEn: "Vulnerability Assessment",
    descPt: "Inventário de vulnerabilidades CVE/CVSS, criticidade e plano de remediação.",
    descEn: "CVE/CVSS vulnerability inventory, criticality and remediation plan.",
    legal: "NIST SP 800-115 · OWASP ASVS",
    category: "SecOps",
  },
  {
    key: "threat_hunt", route: "/reports/threat-hunt",
    titlePt: "Relatório de Threat Hunting",
    titleEn: "Threat Hunting Report",
    descPt: "Hipótese, queries, achados, mapeamento MITRE ATT&CK e recomendações.",
    descEn: "Hypothesis, queries, findings, MITRE ATT&CK mapping and recommendations.",
    legal: "MITRE ATT&CK · TaHiTI methodology",
    category: "BlueTeam",
  },
  {
    key: "pentest_engagement", route: "/reports/pentest-engagement",
    titlePt: "Relatório de Pentest (Engagement)",
    titleEn: "Pentest Engagement Report",
    descPt: "Sumário executivo, escopo, achados, prova de conceito ética e remediação (PTES/OWASP).",
    descEn: "Executive summary, scope, findings, ethical PoC and remediation (PTES/OWASP).",
    legal: "PTES · OWASP Testing Guide v4 · Lei 109/2009 (autorização escrita)",
    category: "OffSec",
  },
];
