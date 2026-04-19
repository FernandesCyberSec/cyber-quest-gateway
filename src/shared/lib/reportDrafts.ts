import { supabase } from "@/integrations/supabase/client";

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
  user_id: string;
  template: ReportTemplate;
  title: string;
  data: T;
  created_at: string;
  updated_at: string;
}

export async function listDrafts(template: ReportTemplate) {
  return supabase
    .from("report_drafts")
    .select("id, template, title, updated_at, created_at")
    .eq("template", template)
    .order("updated_at", { ascending: false });
}

export async function getDraft(id: string) {
  return supabase.from("report_drafts").select("*").eq("id", id).maybeSingle();
}

export async function createDraft<T extends Record<string, unknown>>(template: ReportTemplate, title: string, data: T) {
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");
  return supabase
    .from("report_drafts")
    .insert({ user_id: userId, template, title, data: data as never })
    .select()
    .single();
}

export async function updateDraft<T extends Record<string, unknown>>(id: string, title: string, data: T) {
  return supabase
    .from("report_drafts")
    .update({ title, data: data as never })
    .eq("id", id)
    .select()
    .single();
}

export async function deleteDraft(id: string) {
  return supabase.from("report_drafts").delete().eq("id", id);
}

/** Bulk delete drafts by ID list (RLS still enforces per-user ownership). */
export async function deleteDrafts(ids: string[]) {
  if (!ids.length) return { error: null, count: 0 } as const;
  const { error } = await supabase.from("report_drafts").delete().in("id", ids);
  return { error, count: ids.length } as const;
}

/** Duplicate a draft (creates a new row with " (cópia)" suffix). */
export async function duplicateDraft(id: string) {
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");
  const { data: src, error } = await supabase
    .from("report_drafts")
    .select("template, title, data")
    .eq("id", id)
    .maybeSingle();
  if (error || !src) throw error ?? new Error("Draft not found");
  return supabase
    .from("report_drafts")
    .insert({
      user_id: userId,
      template: src.template,
      title: `${src.title} (cópia)`,
      data: src.data as never,
    })
    .select()
    .single();
}

/** List ALL drafts for the current user across all templates (for stats dashboard). */
export async function listAllUserDrafts() {
  return supabase
    .from("report_drafts")
    .select("id, template, title, created_at, updated_at")
    .order("updated_at", { ascending: false });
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
