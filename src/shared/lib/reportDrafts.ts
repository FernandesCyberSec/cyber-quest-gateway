/**
 * Report drafts — IN-MEMORY ONLY (no persistence).
 * Drafts live in a runtime array; they are wiped on page reload.
 * Users must export to PDF (or copy template) to keep their work.
 * No localStorage, no Supabase, no cookies — privacy-first.
 */

export type ReportTemplate =
  | "rgpd_dpia"
  | "rgpd_dpia_lite"
  | "iso27001_soa"
  | "iso27001_internal_audit"
  | "iso27001_risk_assessment"
  | "iso27001_management_review"
  | "nis2_incident"
  | "nis2_risk_management"
  | "nis2_supply_chain"
  | "nis2_business_continuity"
  | "nist_csf_assessment"
  | "nist_800_53_assessment"
  | "nist_800_61_ir_plan"
  | "nist_privacy_framework"
  | "internal_audit"
  | "external_audit_followup"
  | "cis_controls_assessment"
  | "cobit_governance_assessment"
  | "bia"
  | "bcp_test_report"
  | "incident_response"
  | "vulnerability_assessment"
  | "siem_engineering"
  | "soc_shift_handover"
  | "patch_management_report"
  | "iam_access_review"
  | "asset_inventory_report"
  | "threat_hunt"
  | "dfir_forensics"
  | "purple_team_exercise"
  | "detection_engineering"
  | "soar_playbook_report"
  | "memory_forensics_report"
  | "purple_team_atomic_report"
  | "detection_coverage_report"
  | "pentest_engagement"
  | "web_app_pentest"
  | "ad_pentest"
  | "red_team_engagement"
  | "cloud_pentest_report"
  | "red_team_phishing_campaign"
  // Orphan keys (Apr 2026 batch)
  | "audit_plan_annual"
  | "audit_it_general_controls"
  | "audit_supplier_thirdparty"
  | "audit_workpapers"
  | "bcm_crisis_communication"
  | "bcm_drp_strategy"
  | "bcm_supply_chain_continuity"
  | "bcm_tabletop_exercise"
  | "framework_dora_assessment"
  | "forensics_cloud"
  | "forensics_disk_image"
  | "forensics_mobile"
  | "forensics_network_pcap"
  | "hunt_anomaly_baseline"
  | "hunt_cti_pivot"
  | "hunt_hypothesis_driven"
  | "hunt_ttp_based"
  | "iam_jml_audit"
  | "iam_mfa_coverage"
  | "iam_privileged_access_review"
  | "iam_segregation_of_duties"
  | "ir_business_email_compromise"
  | "ir_data_breach"
  | "ir_insider_threat"
  | "ir_post_incident_review"
  | "ir_ransomware_playbook"
  | "iso27001_competence_awareness"
  | "iso27001_context_leadership"
  | "iso27001_continual_improvement"
  | "iso27001_nonconformity_capa"
  | "framework_iso27017_cloud"
  | "framework_mitre_attack_navigator"
  | "nis2_24h_early_warning"
  | "nis2_governance_accountability"
  | "nis2_register_essential_entities"
  | "nis2_compliance_self_assessment"
  | "nist_800_171_assessment"
  | "nist_csf_profile_target"
  | "nist_ssdf_assessment"
  | "nist_zero_trust"
  | "framework_pci_dss_v4"
  | "pentest_api_owasp"
  | "pentest_internal_network"
  | "pentest_iot_ot"
  | "pentest_mobile_owasp_mas"
  | "purple_assumed_breach"
  | "purple_detection_validation_continuous"
  | "purple_metrics_program"
  | "purple_post_engagement_remediation"
  | "redteam_full_chain_executive"
  | "redteam_data_exfiltration"
  | "redteam_initial_access_campaign"
  | "redteam_lateral_movement"
  | "redteam_persistence_evasion"
  | "redteam_physical_social"
  | "siem_log_source_onboarding"
  | "soc_monthly_report"
  | "soc_alert_triage_quality"
  | "soc_use_case_catalogue"
  | "vm_container_image"
  | "vm_scan_report_external"
  | "vm_program_kpis"
  | "vm_pen_test_retest"
  // ITSM
  | "itsm_incident_report"
  | "itsm_problem_report"
  | "itsm_change_rfc"
  | "itsm_sla_report"
  | "itsm_service_catalogue"
  | "itsm_cmdb_audit";

export interface ReportDraft<T = Record<string, unknown>> {
  id: string;
  template: ReportTemplate;
  title: string;
  data: T;
  created_at: string;
  updated_at: string;
}

// In-memory store. Cleared on every page reload — by design.
let MEMORY: ReportDraft[] = [];

function readAll(): ReportDraft[] {
  return MEMORY;
}

function writeAll(rows: ReportDraft[]): void {
  MEMORY = rows;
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
  category: "GRC" | "SecOps" | "BlueTeam" | "OffSec" | "ITSM";
  subcategory: string;
}> = [
  // ============ GRC ============
  {
    key: "rgpd_dpia", route: "/reports/rgpd-dpia",
    titlePt: "DPIA — Avaliação de Impacto sobre a Proteção de Dados",
    titleEn: "DPIA — Data Protection Impact Assessment",
    descPt: "Obrigatório para tratamentos de alto risco (Art. 35.º RGPD).",
    descEn: "Mandatory for high-risk processing (GDPR Art. 35).",
    legal: "RGPD Art. 35 · CNPD Reg. 798/2018",
    category: "GRC", subcategory: "RGPD",
  },
  {
    key: "iso27001_soa", route: "/reports/iso27001-soa",
    titlePt: "ISO 27001 — Statement of Applicability (SoA)",
    titleEn: "ISO 27001 — Statement of Applicability (SoA)",
    descPt: "Justificação da inclusão/exclusão dos 93 controlos do Anexo A.",
    descEn: "Justification for inclusion/exclusion of the 93 Annex A controls.",
    legal: "ISO/IEC 27001:2022 §6.1.3 d)",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "iso27001_internal_audit", route: "/reports/iso27001-internal-audit",
    titlePt: "ISO 27001 — Relatório de Auditoria Interna",
    titleEn: "ISO 27001 — Internal Audit Report",
    descPt: "Plano, evidências, não-conformidades, oportunidades de melhoria (cláusula 9.2).",
    descEn: "Plan, evidence, nonconformities and improvement opportunities (clause 9.2).",
    legal: "ISO/IEC 27001:2022 §9.2 · ISO 19011:2018",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "iso27001_risk_assessment", route: "/reports/iso27001-risk-assessment",
    titlePt: "ISO 27001 — Avaliação e Tratamento de Risco",
    titleEn: "ISO 27001 — Risk Assessment & Treatment",
    descPt: "Identificação de ativos, ameaças, vulnerabilidades, risco inerente/residual e plano de tratamento.",
    descEn: "Asset identification, threats, vulnerabilities, inherent/residual risk and treatment plan.",
    legal: "ISO/IEC 27001:2022 §6.1.2 / §6.1.3 · ISO 27005:2022",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "nis2_incident", route: "/reports/nis2-incident",
    titlePt: "NIS2 — Notificação de Incidente Significativo",
    titleEn: "NIS2 — Significant Incident Notification",
    descPt: "Aviso preliminar em 24h, notificação em 72h, relatório final em 1 mês.",
    descEn: "Early warning in 24h, notification in 72h, final report in 1 month.",
    legal: "Diretiva (UE) 2022/2555 Art. 23 · DL 65/2021",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_risk_management", route: "/reports/nis2-risk-management",
    titlePt: "NIS2 — Medidas de Gestão de Risco (Art. 21)",
    titleEn: "NIS2 — Risk Management Measures (Art. 21)",
    descPt: "Avaliação das 10 categorias mínimas obrigatórias do Art. 21 e responsabilização do órgão de gestão.",
    descEn: "Assessment of the 10 mandatory categories of Art. 21 and management body accountability.",
    legal: "Diretiva (UE) 2022/2555 Art. 20-21 · DL 65/2021 · ENISA NIS2 Implementation Guide",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_supply_chain", route: "/reports/nis2-supply-chain",
    titlePt: "NIS2 — Segurança da Cadeia de Fornecimento",
    titleEn: "NIS2 — Supply Chain Security",
    descPt: "Inventário de fornecedores críticos, due diligence e cláusulas contratuais de cibersegurança.",
    descEn: "Critical supplier inventory, due diligence and cybersecurity contractual clauses.",
    legal: "Diretiva (UE) 2022/2555 Art. 21(2)(d) · ENISA Supply Chain GP",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_business_continuity", route: "/reports/nis2-business-continuity",
    titlePt: "NIS2 — Continuidade de Negócio e Gestão de Crises",
    titleEn: "NIS2 — Business Continuity & Crisis Management",
    descPt: "Backup, recuperação de desastres, gestão de crises (Art. 21(2)(c)).",
    descEn: "Backup, disaster recovery, crisis management (Art. 21(2)(c)).",
    legal: "Diretiva (UE) 2022/2555 Art. 21(2)(c) · ISO 22301:2019",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nist_csf_assessment", route: "/reports/nist-csf-assessment",
    titlePt: "NIST CSF 2.0 — Avaliação de Maturidade",
    titleEn: "NIST CSF 2.0 — Maturity Assessment",
    descPt: "Tier atual vs. alvo nas 6 funções (GV, ID, PR, DE, RS, RC) com lacunas e roadmap.",
    descEn: "Current vs. target tier across the 6 functions (GV, ID, PR, DE, RS, RC) with gaps and roadmap.",
    legal: "NIST CSF 2.0 (Feb 2024) · NIST IR 8286",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_800_53_assessment", route: "/reports/nist-800-53-assessment",
    titlePt: "NIST SP 800-53 Rev. 5 — Avaliação de Controlos",
    titleEn: "NIST SP 800-53 Rev. 5 — Control Assessment",
    descPt: "Avaliação de controlos por família (AC, AU, CM, IA, IR, RA, SC, SI) com SP 800-53A.",
    descEn: "Per-family control assessment (AC, AU, CM, IA, IR, RA, SC, SI) using SP 800-53A.",
    legal: "NIST SP 800-53 Rev. 5 · SP 800-53A Rev. 5",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_800_61_ir_plan", route: "/reports/nist-800-61-ir-plan",
    titlePt: "NIST SP 800-61 — Plano de Resposta a Incidentes",
    titleEn: "NIST SP 800-61 — Incident Response Plan",
    descPt: "Estrutura de equipa, papéis, comunicação, playbooks e métricas (4 fases NIST).",
    descEn: "Team structure, roles, communication, playbooks and metrics (NIST 4 phases).",
    legal: "NIST SP 800-61r2 · NIST SP 800-184 (Recovery)",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_privacy_framework", route: "/reports/nist-privacy-framework",
    titlePt: "NIST Privacy Framework 1.0 — Avaliação",
    titleEn: "NIST Privacy Framework 1.0 — Assessment",
    descPt: "Cinco funções de privacidade (Identify-P, Govern-P, Control-P, Communicate-P, Protect-P).",
    descEn: "Five privacy functions (Identify-P, Govern-P, Control-P, Communicate-P, Protect-P).",
    legal: "NIST Privacy Framework 1.0 (Jan 2020)",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "internal_audit", route: "/reports/internal-audit",
    titlePt: "Relatório de Auditoria Interna (genérico)",
    titleEn: "Internal Audit Report (generic)",
    descPt: "Auditoria a controlos técnicos/processuais com evidências, achados e plano de ação.",
    descEn: "Audit of technical/process controls with evidence, findings and action plan.",
    legal: "ISO 19011:2018 · COSO Internal Control · NIST SP 800-53A",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "cis_controls_assessment", route: "/reports/cis-controls-assessment",
    titlePt: "CIS Controls v8.1 — Avaliação por IG",
    titleEn: "CIS Controls v8.1 — IG Assessment",
    descPt: "Avaliação dos 18 CIS Controls por Implementation Group (IG1/IG2/IG3) com Safeguards.",
    descEn: "18 CIS Controls assessment per Implementation Group (IG1/IG2/IG3) with Safeguards.",
    legal: "CIS Controls v8.1 (2024) · CIS-CAT",
    category: "GRC", subcategory: "Frameworks",
  },
  {
    key: "bia", route: "/reports/bia",
    titlePt: "BIA — Business Impact Analysis",
    titleEn: "BIA — Business Impact Analysis",
    descPt: "Identificação de processos críticos, RTO/RPO e dependências.",
    descEn: "Identification of critical processes, RTO/RPO and dependencies.",
    legal: "ISO 22301:2019 §8.2.2",
    category: "GRC", subcategory: "BCM",
  },

  // ============ SecOps ============
  {
    key: "incident_response", route: "/reports/incident-response",
    titlePt: "Relatório de Resposta a Incidente (IR)",
    titleEn: "Incident Response Report (IR)",
    descPt: "Cronologia, contenção, erradicação, recuperação e lições aprendidas (NIST SP 800-61r2).",
    descEn: "Timeline, containment, eradication, recovery and lessons learned (NIST SP 800-61r2).",
    legal: "NIST SP 800-61r2 · ENISA CSIRT good practices",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "vulnerability_assessment", route: "/reports/vulnerability-assessment",
    titlePt: "Avaliação de Vulnerabilidades",
    titleEn: "Vulnerability Assessment",
    descPt: "Inventário de vulnerabilidades CVE/CVSS, criticidade e plano de remediação.",
    descEn: "CVE/CVSS vulnerability inventory, criticality and remediation plan.",
    legal: "NIST SP 800-115 · OWASP ASVS",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },
  {
    key: "siem_engineering", route: "/reports/siem-engineering",
    titlePt: "SIEM Engineering — Implementação de Use Cases",
    titleEn: "SIEM Engineering — Use Case Implementation",
    descPt: "Inventário de fontes, parsers, regras de correlação, dashboards e SLAs operacionais.",
    descEn: "Source inventory, parsers, correlation rules, dashboards and operational SLAs.",
    legal: "MITRE ATT&CK · Sigma Project · NIST SP 800-92 (logs)",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "soc_shift_handover", route: "/reports/soc-shift-handover",
    titlePt: "SOC — Handover de Turno (Shift Report)",
    titleEn: "SOC — Shift Handover Report",
    descPt: "Estado dos alertas em curso, incidentes abertos, manutenções e ações pendentes.",
    descEn: "Status of ongoing alerts, open incidents, maintenance windows and pending actions.",
    legal: "ENISA SOC Reference Architecture · MITRE 11 Strategies of a World-Class SOC",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "iam_access_review", route: "/reports/iam-access-review",
    titlePt: "Revisão de Acessos (IAM Access Review)",
    titleEn: "Access Review (IAM)",
    descPt: "Recertificação periódica de utilizadores, papéis e permissões privilegiadas.",
    descEn: "Periodic recertification of users, roles and privileged permissions.",
    legal: "ISO 27001 A.5.18 / A.8.2 · NIST SP 800-53 AC-2 · SOX/ITGC",
    category: "SecOps", subcategory: "Identity",
  },

  // ============ BlueTeam ============
  {
    key: "threat_hunt", route: "/reports/threat-hunt",
    titlePt: "Relatório de Threat Hunting",
    titleEn: "Threat Hunting Report",
    descPt: "Hipótese, queries, achados, mapeamento MITRE ATT&CK e recomendações.",
    descEn: "Hypothesis, queries, findings, MITRE ATT&CK mapping and recommendations.",
    legal: "MITRE ATT&CK · TaHiTI methodology",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "dfir_forensics", route: "/reports/dfir-forensics",
    titlePt: "DFIR — Relatório Forense (Cadeia de Custódia)",
    titleEn: "DFIR — Forensic Report (Chain of Custody)",
    descPt: "Aquisição, hashes, análise (memória/disco/rede), achados e cadeia de custódia.",
    descEn: "Acquisition, hashes, memory/disk/network analysis, findings and chain of custody.",
    legal: "ISO/IEC 27037:2012 · NIST SP 800-86 · RFC 3227",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "purple_team_exercise", route: "/reports/purple-team-exercise",
    titlePt: "Purple Team — Exercício de Validação de Deteções",
    titleEn: "Purple Team — Detection Validation Exercise",
    descPt: "Emulação adversarial, mapeamento ATT&CK, lacunas de deteção e melhorias.",
    descEn: "Adversary emulation, ATT&CK mapping, detection gaps and improvements.",
    legal: "MITRE ATT&CK · Atomic Red Team · CALDERA",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "detection_engineering", route: "/reports/detection-engineering",
    titlePt: "Detection Engineering — Catálogo de Regras Sigma/YARA",
    titleEn: "Detection Engineering — Sigma/YARA Rule Catalogue",
    descPt: "Ciclo de vida de regras (criação, teste, deploy, tuning, retiro) com KPIs.",
    descEn: "Rule lifecycle (create, test, deploy, tune, retire) with KPIs.",
    legal: "Sigma Project · YARA · MITRE ATT&CK",
    category: "BlueTeam", subcategory: "Detection",
  },

  // ============ OffSec ============
  {
    key: "pentest_engagement", route: "/reports/pentest-engagement",
    titlePt: "Relatório de Pentest (Engagement genérico)",
    titleEn: "Pentest Engagement Report (generic)",
    descPt: "Sumário executivo, escopo, achados, prova de conceito ética e remediação (PTES/OWASP).",
    descEn: "Executive summary, scope, findings, ethical PoC and remediation (PTES/OWASP).",
    legal: "PTES · OWASP Testing Guide v4 · Lei 109/2009 (autorização escrita)",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "web_app_pentest", route: "/reports/web-app-pentest",
    titlePt: "Web Application Pentest (OWASP Top 10)",
    titleEn: "Web Application Pentest (OWASP Top 10)",
    descPt: "Avaliação alinhada com OWASP ASVS L2 e Top 10:2021 com PoC ético e CVSS.",
    descEn: "Assessment aligned with OWASP ASVS L2 and Top 10:2021 with ethical PoC and CVSS.",
    legal: "OWASP Top 10:2021 · OWASP ASVS v4.0.3 · OWASP WSTG v4.2",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "ad_pentest", route: "/reports/ad-pentest",
    titlePt: "Active Directory Pentest (Internal)",
    titleEn: "Active Directory Pentest (Internal)",
    descPt: "Enumeração, Kerberos attacks, lateral movement, persistência e hardening AD.",
    descEn: "Enumeration, Kerberos attacks, lateral movement, persistence and AD hardening.",
    legal: "MITRE ATT&CK Enterprise · Microsoft Securing AD · PingCastle",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "red_team_engagement", route: "/reports/red-team-engagement",
    titlePt: "Red Team Engagement (TIBER-EU / CBEST)",
    titleEn: "Red Team Engagement (TIBER-EU / CBEST)",
    descPt: "Operação completa: TI, ataque, deteção/resposta blue team, lições e métricas.",
    descEn: "Full operation: TI, attack, blue-team detection/response, lessons and metrics.",
    legal: "TIBER-EU Framework (ECB) · CBEST · MITRE ATT&CK",
    category: "OffSec", subcategory: "Red Team",
  },

  // ============ NEW (Apr 2026) — extra templates per category ============
  // GRC
  {
    key: "rgpd_dpia_lite", route: "/reports/rgpd-dpia-lite",
    titlePt: "DPIA Light — Triagem de Risco RGPD",
    titleEn: "DPIA Light — GDPR Risk Triage",
    descPt: "Versão curta para tratamentos de risco médio: 9 perguntas-chave do CNIL/EDPB.",
    descEn: "Short version for medium-risk processing: 9 key questions from CNIL/EDPB.",
    legal: "RGPD Art. 35 · CNIL PIA · EDPB Guidelines 4/2019",
    category: "GRC", subcategory: "RGPD",
  },
  {
    key: "iso27001_management_review", route: "/reports/iso27001-management-review",
    titlePt: "ISO 27001 — Revisão pela Gestão (cláusula 9.3)",
    titleEn: "ISO 27001 — Management Review (clause 9.3)",
    descPt: "Inputs/outputs obrigatórios da revisão pela gestão: KPIs, NCs, mudanças, recursos, decisões.",
    descEn: "Mandatory management review inputs/outputs: KPIs, NCs, changes, resources, decisions.",
    legal: "ISO/IEC 27001:2022 §9.3 · ISO/IEC 27003:2017",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "external_audit_followup", route: "/reports/external-audit-followup",
    titlePt: "Auditoria Externa — Plano de Acompanhamento",
    titleEn: "External Audit — Follow-up Plan",
    descPt: "Resposta formal a achados de auditor externo: causa-raiz, ações, owner, prazos, evidência.",
    descEn: "Formal response to external auditor findings: root cause, actions, owner, deadlines, evidence.",
    legal: "ISO 19011:2018 §6.7 · IIA IPPF 2500",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "cobit_governance_assessment", route: "/reports/cobit-governance-assessment",
    titlePt: "COBIT 2019 — Avaliação de Governance",
    titleEn: "COBIT 2019 — Governance Assessment",
    descPt: "Avaliação dos 40 objetivos de governance/gestão (EDM, APO, BAI, DSS, MEA) com níveis de capacidade.",
    descEn: "Assessment of 40 governance/management objectives (EDM, APO, BAI, DSS, MEA) with capability levels.",
    legal: "ISACA COBIT 2019 · CMMI 2.0",
    category: "GRC", subcategory: "Frameworks",
  },
  {
    key: "bcp_test_report", route: "/reports/bcp-test-report",
    titlePt: "BCP — Relatório de Teste de Continuidade",
    titleEn: "BCP — Continuity Test Report",
    descPt: "Resultado de tabletop/walkthrough/full-test do plano de continuidade de negócio (cenário, RTO/RPO real, lições).",
    descEn: "Tabletop/walkthrough/full-test results for the BCP (scenario, actual RTO/RPO, lessons learned).",
    legal: "ISO 22301:2019 §8.5 · NIST SP 800-84",
    category: "GRC", subcategory: "BCM",
  },
  // SecOps
  {
    key: "patch_management_report", route: "/reports/patch-management",
    titlePt: "Patch Management — Relatório Mensal de Conformidade",
    titleEn: "Patch Management — Monthly Compliance Report",
    descPt: "Cobertura de patching por sistema, SLA por criticidade (CVSS), exceções e backlog de vulnerabilidades.",
    descEn: "Patching coverage per system, SLA by criticality (CVSS), exceptions and vulnerability backlog.",
    legal: "NIST SP 800-40r4 · ISO 27001 A.8.8 · CIS Control 7",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },
  {
    key: "asset_inventory_report", route: "/reports/asset-inventory",
    titlePt: "Inventário de Ativos (Identify) — Relatório Trimestral",
    titleEn: "Asset Inventory (Identify) — Quarterly Report",
    descPt: "Inventário hardware/software/dados/serviços cloud, owner, criticidade e classificação (CIS 1+2).",
    descEn: "Hardware/software/data/cloud-service inventory, owner, criticality and classification (CIS 1+2).",
    legal: "CIS Controls v8.1 #1+#2 · NIST CSF ID.AM · ISO 27001 A.5.9",
    category: "SecOps", subcategory: "Identity",
  },
  // BlueTeam
  {
    key: "soar_playbook_report", route: "/reports/soar-playbook",
    titlePt: "SOAR — Catálogo e Métricas de Playbooks",
    titleEn: "SOAR — Playbook Catalogue & Metrics",
    descPt: "Inventário de playbooks (triggers, ações, MTTR, taxa de automação) e mapeamento ATT&CK/D3FEND.",
    descEn: "Playbook inventory (triggers, actions, MTTR, automation rate) with ATT&CK/D3FEND mapping.",
    legal: "MITRE D3FEND · NIST SP 800-61r2 · Gartner SOAR MQ",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "memory_forensics_report", route: "/reports/memory-forensics",
    titlePt: "Forense de Memória (Volatility/Velociraptor)",
    titleEn: "Memory Forensics (Volatility/Velociraptor)",
    descPt: "Aquisição RAM, plugins (pslist, malfind, netscan), artefactos, IOCs e linha temporal forense.",
    descEn: "RAM acquisition, plugins (pslist, malfind, netscan), artifacts, IOCs and forensic timeline.",
    legal: "NIST SP 800-86 · ISO/IEC 27037 · SANS FOR508",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "purple_team_atomic_report", route: "/reports/purple-team-atomic",
    titlePt: "Purple Team — Sessão Atomic Red Team / CALDERA",
    titleEn: "Purple Team — Atomic Red Team / CALDERA Session",
    descPt: "Execução de testes atómicos por técnica ATT&CK, evidência, deteção/prevenção e remediação.",
    descEn: "Atomic test execution per ATT&CK technique, evidence, detection/prevention and remediation.",
    legal: "Atomic Red Team · MITRE CALDERA · MITRE ATT&CK Evaluations",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "detection_coverage_report", route: "/reports/detection-coverage",
    titlePt: "Cobertura de Deteções — ATT&CK Navigator",
    titleEn: "Detection Coverage — ATT&CK Navigator",
    descPt: "Mapa de cobertura por tática/técnica ATT&CK, lacunas críticas e plano de novas deteções.",
    descEn: "Coverage map per ATT&CK tactic/technique, critical gaps and new-detection plan.",
    legal: "MITRE ATT&CK Navigator · DeTT&CT · Sigma",
    category: "BlueTeam", subcategory: "Detection",
  },
  // OffSec
  {
    key: "cloud_pentest_report", route: "/reports/cloud-pentest",
    titlePt: "Cloud Pentest (AWS/Azure/GCP)",
    titleEn: "Cloud Pentest (AWS/Azure/GCP)",
    descPt: "Avaliação de IAM, exposição pública, Lambda/Functions, S3/Blob, KMS e privilege escalation cloud.",
    descEn: "IAM, public exposure, Lambda/Functions, S3/Blob, KMS and cloud privilege-escalation assessment.",
    legal: "OWASP Cloud-Native Top 10 · MITRE ATT&CK Cloud · CIS Cloud Benchmarks",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "red_team_phishing_campaign", route: "/reports/red-team-phishing",
    titlePt: "Red Team — Campanha de Phishing Autorizada",
    titleEn: "Red Team — Authorized Phishing Campaign",
    descPt: "Pretexto, alvos (com autorização escrita RH/Legal), métricas (CTR, submit, report), formação subsequente.",
    descEn: "Pretext, targets (with HR/Legal written authorization), metrics (CTR, submit, report), follow-up training.",
    legal: "Lei 109/2009 (autorização) · ENISA Phishing GP · NIST SP 800-50",
    category: "OffSec", subcategory: "Red Team",
  },
];
