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
  | "ot_risk_assessment"
  | "cis_benchmark_audit"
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
  | "itsm_cmdb_audit"
  // Smart Cities
  | "smartcity_iot_inventory"
  | "smartcity_mqtt_audit"
  | "smartcity_lorawan_keys"
  | "smartcity_cctv_dpia"
  | "smartcity_traffic_ot_pentest"
  | "smartcity_ev_charging_audit"
  | "smartcity_water_scada_segmentation"
  | "smartcity_air_quality_data_integrity"
  // SOC / Cyber SLA
  | "soc_sla_report"
  // IEC 62443 (OT/ICS)
  | "iec62443_risk_assessment"
  | "iec62443_system_security"
  | "iec62443_component_requirements"
  | "iec62443_csms"
  | "iec62443_patch_mgmt"
  | "iec62443_service_providers"
  | "iec62443_sdl"
  | "iec62443_ot_ir"
  | "iec62443_ot_monitoring"
  | "iec62443_segmentation"
  | "iec62443_ot_assets"
  | "iec62443_procurement"
  | "iec62443_remote_access";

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
    key: "ot_risk_assessment", route: "/reports/ot-risk-assessment",
    titlePt: "Avaliação de Risco OT (IEC 62443-3-2 / 3-3)",
    titleEn: "OT Risk Assessment (IEC 62443-3-2 / 3-3)",
    descPt: "Zonas e conduits com SL-T vs SL-A, gaps e requisitos técnicos SR 1.1–7.x.",
    descEn: "Zones and conduits with SL-T vs SL-A, gaps and SR 1.1–7.x technical requirements.",
    legal: "IEC 62443-3-2 · IEC 62443-3-3",
    category: "GRC", subcategory: "IEC 62443 / OT",
  },
  {
    key: "cis_benchmark_audit", route: "/reports/cis-benchmark-audit",
    titlePt: "Auditoria CIS Benchmark",
    titleEn: "CIS Benchmark Audit",
    descPt: "Verificações CIS (atual vs esperado), mapeamento ISO 27001 e reauditoria antes/depois.",
    descEn: "CIS checks (current vs expected), ISO 27001 mapping and before/after re-audit.",
    legal: "CIS Benchmarks L1/L2 · CIS-CAT Pro · ISO/IEC 27001:2022 Anexo A",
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
  {
    key: "audit_plan_annual", route: "/reports/audit-plan-annual",
    titlePt: "Plano Anual de Auditoria",
    titleEn: "Annual Audit Plan",
    descPt: "Plano Anual de Auditoria — modelo editável com instruções.",
    descEn: "Annual Audit Plan — editable template with guidance.",
    legal: "ISO 19011:2018 · IIA Standards 2010-2030",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "audit_it_general_controls", route: "/reports/audit-it-general-controls",
    titlePt: "Auditoria ITGC — IT General Controls",
    titleEn: "ITGC Audit — IT General Controls",
    descPt: "Auditoria ITGC — IT General Controls — modelo editável com instruções.",
    descEn: "ITGC Audit — IT General Controls — editable template with guidance.",
    legal: "COBIT 2019 · COSO 2013 · SOX 404 · PCAOB AS 5",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "audit_supplier_thirdparty", route: "/reports/audit-supplier-thirdparty",
    titlePt: "Auditoria a Fornecedor / Terceiro (TPRM)",
    titleEn: "Supplier / Third-Party Audit (TPRM)",
    descPt: "Auditoria a Fornecedor / Terceiro (TPRM) — modelo editável com instruções.",
    descEn: "Supplier / Third-Party Audit (TPRM) — editable template with guidance.",
    legal: "ISO 27036:2021 · NIST SP 800-161 Rev. 1 · SOC 2 Trust Services Criteria",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "audit_workpapers", route: "/reports/audit-workpapers",
    titlePt: "Audit Workpapers — Papéis de Trabalho",
    titleEn: "Audit Workpapers",
    descPt: "Audit Workpapers — Papéis de Trabalho — modelo editável com instruções.",
    descEn: "Audit Workpapers — editable template with guidance.",
    legal: "IIA Standards 2330 · ISO 19011:2018 §6.6",
    category: "GRC", subcategory: "Auditoria",
  },
  {
    key: "bcm_crisis_communication", route: "/reports/bcm-crisis-communication",
    titlePt: "Plano de Comunicação de Crise (Crisis Communications)",
    titleEn: "Crisis Communications Plan",
    descPt: "Plano de Comunicação de Crise (Crisis Communications) — modelo editável com instruções.",
    descEn: "Crisis Communications Plan — editable template with guidance.",
    legal: "ISO 22301:2019 §8.4 · ISO 22398:2013",
    category: "GRC", subcategory: "BCM",
  },
  {
    key: "bcm_drp_strategy", route: "/reports/bcm-drp-strategy",
    titlePt: "DRP — Estratégia de Recuperação de Desastres",
    titleEn: "DRP — Disaster Recovery Strategy",
    descPt: "DRP — Estratégia de Recuperação de Desastres — modelo editável com instruções.",
    descEn: "DRP — Disaster Recovery Strategy — editable template with guidance.",
    legal: "ISO 22301:2019 · ISO/IEC 27031:2011 · NIST SP 800-34",
    category: "GRC", subcategory: "BCM",
  },
  {
    key: "bcm_supply_chain_continuity", route: "/reports/bcm-supply-chain-continuity",
    titlePt: "Continuidade da Cadeia de Fornecimento",
    titleEn: "Supply Chain Continuity",
    descPt: "Continuidade da Cadeia de Fornecimento — modelo editável com instruções.",
    descEn: "Supply Chain Continuity — editable template with guidance.",
    legal: "ISO 22301:2019 §8.3 · ISO 28000 · NIST SP 800-161",
    category: "GRC", subcategory: "BCM",
  },
  {
    key: "bcm_tabletop_exercise", route: "/reports/bcm-tabletop-exercise",
    titlePt: "Exercício Tabletop — BCP/IR",
    titleEn: "Tabletop Exercise — BCP/IR",
    descPt: "Exercício Tabletop — BCP/IR — modelo editável com instruções.",
    descEn: "Tabletop Exercise — BCP/IR — editable template with guidance.",
    legal: "ISO 22398:2013 · CISA Tabletop Exercise Packages · NIST SP 800-84",
    category: "GRC", subcategory: "BCM",
  },
  {
    key: "framework_dora_assessment", route: "/reports/dora-assessment",
    titlePt: "DORA — Avaliação de Resiliência Operacional Digital (Reg. UE 2022/2554)",
    titleEn: "DORA — Digital Operational Resilience Assessment (Reg. EU 2022/2554)",
    descPt: "DORA — Avaliação de Resiliência Operacional Digital (Reg. UE 2022/2554) — modelo editável com instruções.",
    descEn: "DORA — Digital Operational Resilience Assessment (Reg. EU 2022/2554) — editable template with guidance.",
    legal: "Reg. (UE) 2022/2554 (DORA) · RTS/ITS · EBA/ESMA/EIOPA",
    category: "GRC", subcategory: "Frameworks",
  },
  {
    key: "forensics_cloud", route: "/reports/forensics-cloud",
    titlePt: "Forense — Cloud (AWS/Azure/GCP)",
    titleEn: "Forensics — Cloud (AWS/Azure/GCP)",
    descPt: "Forense — Cloud (AWS/Azure/GCP) — modelo editável com instruções.",
    descEn: "Forensics — Cloud (AWS/Azure/GCP) — editable template with guidance.",
    legal: "NIST SP 800-86 · CSA Cloud Forensics · ISO/IEC 27050",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "forensics_disk_image", route: "/reports/forensics-disk-image",
    titlePt: "Forense — Análise de Imagem de Disco",
    titleEn: "Forensics — Disk Image Analysis",
    descPt: "Forense — Análise de Imagem de Disco — modelo editável com instruções.",
    descEn: "Forensics — Disk Image Analysis — editable template with guidance.",
    legal: "ISO/IEC 27037:2012 · NIST SP 800-86 · RFC 3227 · ACPO Guidelines",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "forensics_mobile", route: "/reports/forensics-mobile",
    titlePt: "Forense — Análise Forense de Telemóvel",
    titleEn: "Forensics — Mobile Device Forensics",
    descPt: "Forense — Análise Forense de Telemóvel — modelo editável com instruções.",
    descEn: "Forensics — Mobile Device Forensics — editable template with guidance.",
    legal: "NIST SP 800-101r1 · ISO/IEC 27037:2012",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "forensics_network_pcap", route: "/reports/forensics-network-pcap",
    titlePt: "Forense — Análise de Tráfego (PCAP)",
    titleEn: "Forensics — Network Traffic Analysis (PCAP)",
    descPt: "Forense — Análise de Tráfego (PCAP) — modelo editável com instruções.",
    descEn: "Forensics — Network Traffic Analysis (PCAP) — editable template with guidance.",
    legal: "RFC 3227 · NIST SP 800-86 · Wireshark / Zeek / Suricata",
    category: "BlueTeam", subcategory: "Forensics",
  },
  {
    key: "hunt_anomaly_baseline", route: "/reports/hunt-anomaly-baseline",
    titlePt: "Threat Hunt — Anomalia / Baseline",
    titleEn: "Threat Hunt — Anomaly / Baseline",
    descPt: "Threat Hunt — Anomalia / Baseline — modelo editável com instruções.",
    descEn: "Threat Hunt — Anomaly / Baseline — editable template with guidance.",
    legal: "MITRE ATT&CK · NIST SP 800-94 (IDPS) · UEBA principles",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "hunt_cti_pivot", route: "/reports/hunt-cti-pivot",
    titlePt: "Threat Hunt — CTI-Driven Pivot",
    titleEn: "Threat Hunt — CTI-Driven Pivot",
    descPt: "Threat Hunt — CTI-Driven Pivot — modelo editável com instruções.",
    descEn: "Threat Hunt — CTI-Driven Pivot — editable template with guidance.",
    legal: "MITRE ATT&CK · STIX/TAXII · Diamond Model",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "hunt_hypothesis_driven", route: "/reports/hunt-hypothesis-driven",
    titlePt: "Threat Hunt — Hypothesis-Driven (TaHiTI)",
    titleEn: "Threat Hunt — Hypothesis-Driven (TaHiTI)",
    descPt: "Threat Hunt — Hypothesis-Driven (TaHiTI) — modelo editável com instruções.",
    descEn: "Threat Hunt — Hypothesis-Driven (TaHiTI) — editable template with guidance.",
    legal: "TaHiTI methodology · PEAK Framework · MITRE ATT&CK",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "hunt_ttp_based", route: "/reports/hunt-ttp-based",
    titlePt: "Threat Hunt — TTP-Based (Adversary Emulation)",
    titleEn: "Threat Hunt — TTP-Based (Adversary Emulation)",
    descPt: "Threat Hunt — TTP-Based (Adversary Emulation) — modelo editável com instruções.",
    descEn: "Threat Hunt — TTP-Based (Adversary Emulation) — editable template with guidance.",
    legal: "MITRE ATT&CK · CTID Adversary Emulation Library",
    category: "BlueTeam", subcategory: "Hunting",
  },
  {
    key: "iam_jml_audit", route: "/reports/iam-jml-audit",
    titlePt: "IAM — Auditoria do Processo Joiners/Movers/Leavers (JML)",
    titleEn: "IAM — Joiners/Movers/Leavers (JML) Audit",
    descPt: "IAM — Auditoria do Processo Joiners/Movers/Leavers (JML) — modelo editável com instruções.",
    descEn: "IAM — Joiners/Movers/Leavers (JML) Audit — editable template with guidance.",
    legal: "ISO 27001 A.5.16/A.5.18 · NIST SP 800-53 AC-2",
    category: "SecOps", subcategory: "Identity",
  },
  {
    key: "iam_mfa_coverage", route: "/reports/iam-mfa-coverage",
    titlePt: "IAM — Cobertura MFA / Phishing-Resistant Auth",
    titleEn: "IAM — MFA Coverage / Phishing-Resistant Auth",
    descPt: "IAM — Cobertura MFA / Phishing-Resistant Auth — modelo editável com instruções.",
    descEn: "IAM — MFA Coverage / Phishing-Resistant Auth — editable template with guidance.",
    legal: "NIST SP 800-63B AAL2/AAL3 · CISA Phishing-Resistant MFA",
    category: "SecOps", subcategory: "Identity",
  },
  {
    key: "iam_privileged_access_review", route: "/reports/iam-privileged-access-review",
    titlePt: "IAM — Revisão de Acessos Privilegiados (PAM)",
    titleEn: "IAM — Privileged Access Review (PAM)",
    descPt: "IAM — Revisão de Acessos Privilegiados (PAM) — modelo editável com instruções.",
    descEn: "IAM — Privileged Access Review (PAM) — editable template with guidance.",
    legal: "ISO 27001 A.5.18 · NIST SP 800-53 AC-6 · CIS Control 5/6",
    category: "SecOps", subcategory: "Identity",
  },
  {
    key: "iam_segregation_of_duties", route: "/reports/iam-segregation-of-duties",
    titlePt: "IAM — Segregação de Funções (SoD)",
    titleEn: "IAM — Segregation of Duties (SoD)",
    descPt: "IAM — Segregação de Funções (SoD) — modelo editável com instruções.",
    descEn: "IAM — Segregation of Duties (SoD) — editable template with guidance.",
    legal: "COSO · ISACA SoD · ISO 27001 A.5.3 · SOX 404",
    category: "SecOps", subcategory: "Identity",
  },
  {
    key: "ir_business_email_compromise", route: "/reports/ir-business-email-compromise",
    titlePt: "Resposta a Incidente — Business Email Compromise (BEC)",
    titleEn: "Incident Response — Business Email Compromise (BEC)",
    descPt: "Resposta a Incidente — Business Email Compromise (BEC) — modelo editável com instruções.",
    descEn: "Incident Response — Business Email Compromise (BEC) — editable template with guidance.",
    legal: "NIST SP 800-61r2 · FBI IC3 BEC Guidance · Lei 109/2009",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "ir_data_breach", route: "/reports/ir-data-breach",
    titlePt: "Notificação de Violação de Dados Pessoais (RGPD Art. 33-34)",
    titleEn: "Personal Data Breach Notification (GDPR Art. 33-34)",
    descPt: "Notificação de Violação de Dados Pessoais (RGPD Art. 33-34) — modelo editável com instruções.",
    descEn: "Personal Data Breach Notification (GDPR Art. 33-34) — editable template with guidance.",
    legal: "RGPD Art. 33-34 · Lei 58/2019 · CNPD Reg. 1/2018 · EDPB Guidelines 9/2022",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "ir_insider_threat", route: "/reports/ir-insider-threat",
    titlePt: "Resposta a Incidente — Insider Threat",
    titleEn: "Incident Response — Insider Threat",
    descPt: "Resposta a Incidente — Insider Threat — modelo editável com instruções.",
    descEn: "Incident Response — Insider Threat — editable template with guidance.",
    legal: "CERT Insider Threat Guide (CMU) · NIST SP 800-53 PM-12 · CCT/CT (PT)",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "ir_post_incident_review", route: "/reports/ir-post-incident-review",
    titlePt: "Post-Incident Review (PIR / AAR)",
    titleEn: "Post-Incident Review (PIR / AAR)",
    descPt: "Post-Incident Review (PIR / AAR) — modelo editável com instruções.",
    descEn: "Post-Incident Review (PIR / AAR) — editable template with guidance.",
    legal: "NIST SP 800-61r2 §3.4 · SANS PICERL",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "ir_ransomware_playbook", route: "/reports/ir-ransomware-playbook",
    titlePt: "Resposta a Incidente — Ransomware",
    titleEn: "Incident Response — Ransomware",
    descPt: "Resposta a Incidente — Ransomware — modelo editável com instruções.",
    descEn: "Incident Response — Ransomware — editable template with guidance.",
    legal: "NIST SP 800-61r2 · CISA #StopRansomware Guide · OFAC advisory",
    category: "SecOps", subcategory: "Incident Response",
  },
  {
    key: "iso27001_competence_awareness", route: "/reports/iso27001-competence-awareness",
    titlePt: "ISO 27001 — Competências e Sensibilização (cl. 7.2-7.3)",
    titleEn: "ISO 27001 — Competence & Awareness (cl. 7.2-7.3)",
    descPt: "ISO 27001 — Competências e Sensibilização (cl. 7.2-7.3) — modelo editável com instruções.",
    descEn: "ISO 27001 — Competence & Awareness (cl. 7.2-7.3) — editable template with guidance.",
    legal: "ISO/IEC 27001:2022 §7.2-7.3 · ISO/IEC 27021:2017",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "iso27001_context_leadership", route: "/reports/iso27001-context-leadership",
    titlePt: "ISO 27001 — Contexto da Organização e Liderança (cl. 4-5)",
    titleEn: "ISO 27001 — Context & Leadership (cl. 4-5)",
    descPt: "ISO 27001 — Contexto da Organização e Liderança (cl. 4-5) — modelo editável com instruções.",
    descEn: "ISO 27001 — Context & Leadership (cl. 4-5) — editable template with guidance.",
    legal: "ISO/IEC 27001:2022 §4-5 · ISO/IEC 27003:2017",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "iso27001_continual_improvement", route: "/reports/iso27001-continual-improvement",
    titlePt: "ISO 27001 — Melhoria Contínua (cl. 10.1) e Métricas",
    titleEn: "ISO 27001 — Continual Improvement (cl. 10.1) & Metrics",
    descPt: "ISO 27001 — Melhoria Contínua (cl. 10.1) e Métricas — modelo editável com instruções.",
    descEn: "ISO 27001 — Continual Improvement (cl. 10.1) & Metrics — editable template with guidance.",
    legal: "ISO/IEC 27001:2022 §9.1 / §10.1 · ISO/IEC 27004:2016",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "iso27001_nonconformity_capa", route: "/reports/iso27001-nonconformity-capa",
    titlePt: "ISO 27001 — Não-Conformidades e Ações Corretivas (cl. 10.2)",
    titleEn: "ISO 27001 — Nonconformities & Corrective Actions (cl. 10.2)",
    descPt: "ISO 27001 — Não-Conformidades e Ações Corretivas (cl. 10.2) — modelo editável com instruções.",
    descEn: "ISO 27001 — Nonconformities & Corrective Actions (cl. 10.2) — editable template with guidance.",
    legal: "ISO/IEC 27001:2022 §10.2 · ISO 19011:2018",
    category: "GRC", subcategory: "ISO 27001",
  },
  {
    key: "framework_iso27017_cloud", route: "/reports/iso27017-cloud",
    titlePt: "ISO 27017 — Controlos de Segurança em Cloud",
    titleEn: "ISO 27017 — Cloud Security Controls",
    descPt: "ISO 27017 — Controlos de Segurança em Cloud — modelo editável com instruções.",
    descEn: "ISO 27017 — Cloud Security Controls — editable template with guidance.",
    legal: "ISO/IEC 27017:2015 · ISO/IEC 27001:2022 · CSA CCM v4",
    category: "GRC", subcategory: "Frameworks",
  },
  {
    key: "framework_mitre_attack_navigator", route: "/reports/mitre-attack-coverage",
    titlePt: "MITRE ATT&CK — Mapeamento de Cobertura (Navigator Layer)",
    titleEn: "MITRE ATT&CK — Coverage Mapping (Navigator Layer)",
    descPt: "MITRE ATT&CK — Mapeamento de Cobertura (Navigator Layer) — modelo editável com instruções.",
    descEn: "MITRE ATT&CK — Coverage Mapping (Navigator Layer) — editable template with guidance.",
    legal: "MITRE ATT&CK v15 · MITRE D3FEND · ATT&CK Navigator",
    category: "BlueTeam", subcategory: "Detection",
  },
  {
    key: "nis2_24h_early_warning", route: "/reports/nis2-24h-early-warning",
    titlePt: "NIS2 — Aviso Preliminar 24h (Art. 23.4.a)",
    titleEn: "NIS2 — 24h Early Warning (Art. 23.4.a)",
    descPt: "NIS2 — Aviso Preliminar 24h (Art. 23.4.a) — modelo editável com instruções.",
    descEn: "NIS2 — 24h Early Warning (Art. 23.4.a) — editable template with guidance.",
    legal: "Diretiva (UE) 2022/2555 Art. 23.4(a) · CNCS (PT)",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_governance_accountability", route: "/reports/nis2-governance-accountability",
    titlePt: "NIS2 — Governança e Responsabilização do Órgão de Gestão (Art. 20)",
    titleEn: "NIS2 — Governance & Management Body Accountability (Art. 20)",
    descPt: "NIS2 — Governança e Responsabilização do Órgão de Gestão (Art. 20) — modelo editável com instruções.",
    descEn: "NIS2 — Governance & Management Body Accountability (Art. 20) — editable template with guidance.",
    legal: "Diretiva (UE) 2022/2555 Art. 20 · DL 65/2021",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_register_essential_entities", route: "/reports/nis2-register-essential-entities",
    titlePt: "NIS2 — Registo da Entidade junto da Autoridade Competente",
    titleEn: "NIS2 — Entity Registration with Competent Authority",
    descPt: "NIS2 — Registo da Entidade junto da Autoridade Competente — modelo editável com instruções.",
    descEn: "NIS2 — Entity Registration with Competent Authority — editable template with guidance.",
    legal: "Diretiva (UE) 2022/2555 Art. 27 · DL 65/2021 · CNCS",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nis2_compliance_self_assessment", route: "/reports/nis2-compliance-self-assessment",
    titlePt: "NIS2 — Auto-avaliação de Conformidade (Art. 21)",
    titleEn: "NIS2 — Self-Assessment Compliance (Art. 21)",
    descPt: "NIS2 — Auto-avaliação de Conformidade (Art. 21) — modelo editável com instruções.",
    descEn: "NIS2 — Self-Assessment Compliance (Art. 21) — editable template with guidance.",
    legal: "Diretiva (UE) 2022/2555 Art. 21(2) · ENISA Implementation Guide",
    category: "GRC", subcategory: "NIS2",
  },
  {
    key: "nist_800_171_assessment", route: "/reports/nist-800-171-assessment",
    titlePt: "NIST SP 800-171 Rev. 3 — Proteção de CUI",
    titleEn: "NIST SP 800-171 Rev. 3 — CUI Protection Assessment",
    descPt: "NIST SP 800-171 Rev. 3 — Proteção de CUI — modelo editável com instruções.",
    descEn: "NIST SP 800-171 Rev. 3 — CUI Protection Assessment — editable template with guidance.",
    legal: "NIST SP 800-171 Rev. 3 · NIST SP 800-171A Rev. 3 · DFARS 252.204-7012",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_csf_profile_target", route: "/reports/nist-csf-profile-target",
    titlePt: "NIST CSF 2.0 — Perfil Atual vs. Alvo (Profile)",
    titleEn: "NIST CSF 2.0 — Current vs. Target Profile",
    descPt: "NIST CSF 2.0 — Perfil Atual vs. Alvo (Profile) — modelo editável com instruções.",
    descEn: "NIST CSF 2.0 — Current vs. Target Profile — editable template with guidance.",
    legal: "NIST CSF 2.0 (Feb 2024) · NIST IR 8286",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_ssdf_assessment", route: "/reports/nist-ssdf-assessment",
    titlePt: "NIST SP 800-218 SSDF — Secure Software Development Framework",
    titleEn: "NIST SP 800-218 SSDF — Secure Software Development Framework",
    descPt: "NIST SP 800-218 SSDF — Secure Software Development Framework — modelo editável com instruções.",
    descEn: "NIST SP 800-218 SSDF — Secure Software Development Framework — editable template with guidance.",
    legal: "NIST SP 800-218 v1.1 · EO 14028",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "nist_zero_trust", route: "/reports/nist-zero-trust",
    titlePt: "NIST SP 800-207 — Avaliação Zero Trust Architecture",
    titleEn: "NIST SP 800-207 — Zero Trust Architecture Assessment",
    descPt: "NIST SP 800-207 — Avaliação Zero Trust Architecture — modelo editável com instruções.",
    descEn: "NIST SP 800-207 — Zero Trust Architecture Assessment — editable template with guidance.",
    legal: "NIST SP 800-207 · CISA Zero Trust Maturity Model 2.0",
    category: "GRC", subcategory: "NIST",
  },
  {
    key: "framework_pci_dss_v4", route: "/reports/pci-dss-v4",
    titlePt: "PCI DSS v4.0.1 — Self-Assessment",
    titleEn: "PCI DSS v4.0.1 — Self-Assessment",
    descPt: "PCI DSS v4.0.1 — Self-Assessment — modelo editável com instruções.",
    descEn: "PCI DSS v4.0.1 — Self-Assessment — editable template with guidance.",
    legal: "PCI DSS v4.0.1 (June 2024) · PCI SSC",
    category: "GRC", subcategory: "Frameworks",
  },
  {
    key: "pentest_api_owasp", route: "/reports/pentest-api-owasp",
    titlePt: "Pentest API (OWASP API Security Top 10:2023)",
    titleEn: "API Pentest (OWASP API Security Top 10:2023)",
    descPt: "Pentest API (OWASP API Security Top 10:2023) — modelo editável com instruções.",
    descEn: "API Pentest (OWASP API Security Top 10:2023) — editable template with guidance.",
    legal: "OWASP API Top 10:2023 · OWASP ASVS · Lei 109/2009",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "pentest_internal_network", route: "/reports/pentest-internal-network",
    titlePt: "Pentest de Rede Interna (Insider/Assumed Breach)",
    titleEn: "Internal Network Pentest (Insider/Assumed Breach)",
    descPt: "Pentest de Rede Interna (Insider/Assumed Breach) — modelo editável com instruções.",
    descEn: "Internal Network Pentest (Insider/Assumed Breach) — editable template with guidance.",
    legal: "PTES · NIST SP 800-115 · Lei 109/2009",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "pentest_iot_ot", route: "/reports/pentest-iot-ot",
    titlePt: "Pentest IoT/OT (ICS/SCADA)",
    titleEn: "IoT/OT Pentest (ICS/SCADA)",
    descPt: "Pentest IoT/OT (ICS/SCADA) — modelo editável com instruções.",
    descEn: "IoT/OT Pentest (ICS/SCADA) — editable template with guidance.",
    legal: "OWASP IoT Top 10 · IEC 62443 · NIST SP 800-82r3 · Lei 109/2009",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "pentest_mobile_owasp_mas", route: "/reports/pentest-mobile-owasp-mas",
    titlePt: "Pentest Mobile (OWASP MAS / MASVS)",
    titleEn: "Mobile Pentest (OWASP MAS / MASVS)",
    descPt: "Pentest Mobile (OWASP MAS / MASVS) — modelo editável com instruções.",
    descEn: "Mobile Pentest (OWASP MAS / MASVS) — editable template with guidance.",
    legal: "OWASP MASVS v2 · OWASP MASTG · Lei 109/2009",
    category: "OffSec", subcategory: "Pentest",
  },
  {
    key: "purple_assumed_breach", route: "/reports/purple-assumed-breach",
    titlePt: "Purple Team — Assumed Breach",
    titleEn: "Purple Team — Assumed Breach",
    descPt: "Purple Team — Assumed Breach — modelo editável com instruções.",
    descEn: "Purple Team — Assumed Breach — editable template with guidance.",
    legal: "MITRE ATT&CK · CALDERA · TIBER-EU",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "purple_detection_validation_continuous", route: "/reports/purple-detection-validation-continuous",
    titlePt: "Purple Team — Validação Contínua de Deteções (BAS)",
    titleEn: "Purple Team — Continuous Detection Validation (BAS)",
    descPt: "Purple Team — Validação Contínua de Deteções (BAS) — modelo editável com instruções.",
    descEn: "Purple Team — Continuous Detection Validation (BAS) — editable template with guidance.",
    legal: "MITRE ATT&CK · BAS tooling (AttackIQ/SafeBreach/CymulateE/Picus)",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "purple_metrics_program", route: "/reports/purple-metrics-program",
    titlePt: "Purple Team — Programa e Métricas",
    titleEn: "Purple Team — Programme & Metrics",
    descPt: "Purple Team — Programa e Métricas — modelo editável com instruções.",
    descEn: "Purple Team — Programme & Metrics — editable template with guidance.",
    legal: "MITRE ATT&CK · Purple Team Maturity Model",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "purple_post_engagement_remediation", route: "/reports/purple-post-engagement-remediation",
    titlePt: "Purple Team — Plano de Remediação Pós-Exercício",
    titleEn: "Purple Team — Post-Exercise Remediation Plan",
    descPt: "Purple Team — Plano de Remediação Pós-Exercício — modelo editável com instruções.",
    descEn: "Purple Team — Post-Exercise Remediation Plan — editable template with guidance.",
    legal: "MITRE ATT&CK · D3FEND · NIST SP 800-53",
    category: "BlueTeam", subcategory: "Purple",
  },
  {
    key: "redteam_full_chain_executive", route: "/reports/red-full-chain-executive",
    titlePt: "Red Team — Relatório Executivo (Full Kill Chain)",
    titleEn: "Red Team — Executive Report (Full Kill Chain)",
    descPt: "Red Team — Relatório Executivo (Full Kill Chain) — modelo editável com instruções.",
    descEn: "Red Team — Executive Report (Full Kill Chain) — editable template with guidance.",
    legal: "MITRE ATT&CK · TIBER-EU · Lei 109/2009",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "redteam_data_exfiltration", route: "/reports/red-data-exfiltration",
    titlePt: "Red Team — Exfiltração de Dados (DLP Bypass)",
    titleEn: "Red Team — Data Exfiltration (DLP Bypass)",
    descPt: "Red Team — Exfiltração de Dados (DLP Bypass) — modelo editável com instruções.",
    descEn: "Red Team — Data Exfiltration (DLP Bypass) — editable template with guidance.",
    legal: "MITRE ATT&CK TA0010 · Lei 109/2009",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "redteam_initial_access_campaign", route: "/reports/red-initial-access-campaign",
    titlePt: "Red Team — Campanha de Initial Access",
    titleEn: "Red Team — Initial Access Campaign",
    descPt: "Red Team — Campanha de Initial Access — modelo editável com instruções.",
    descEn: "Red Team — Initial Access Campaign — editable template with guidance.",
    legal: "MITRE ATT&CK TA0001 · TIBER-EU · Lei 109/2009",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "redteam_lateral_movement", route: "/reports/red-lateral-movement",
    titlePt: "Red Team — Movimento Lateral e Escalada",
    titleEn: "Red Team — Lateral Movement & Escalation",
    descPt: "Red Team — Movimento Lateral e Escalada — modelo editável com instruções.",
    descEn: "Red Team — Lateral Movement & Escalation — editable template with guidance.",
    legal: "MITRE ATT&CK TA0008/TA0004 · Lei 109/2009",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "redteam_persistence_evasion", route: "/reports/red-persistence-evasion",
    titlePt: "Red Team — Persistence & Defense Evasion",
    titleEn: "Red Team — Persistence & Defense Evasion",
    descPt: "Red Team — Persistence & Defense Evasion — modelo editável com instruções.",
    descEn: "Red Team — Persistence & Defense Evasion — editable template with guidance.",
    legal: "MITRE ATT&CK TA0003/TA0005 · Lei 109/2009",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "redteam_physical_social", route: "/reports/red-physical-social",
    titlePt: "Red Team — Física e Social (Engenharia Social)",
    titleEn: "Red Team — Physical & Social Engineering",
    descPt: "Red Team — Física e Social (Engenharia Social) — modelo editável com instruções.",
    descEn: "Red Team — Physical & Social Engineering — editable template with guidance.",
    legal: "Lei 109/2009 · Cód. Penal art. 190 (devassa) · GDPR · TIBER-EU",
    category: "OffSec", subcategory: "Red Team",
  },
  {
    key: "siem_log_source_onboarding", route: "/reports/siem-log-source-onboarding",
    titlePt: "SIEM — Onboarding de Log Source",
    titleEn: "SIEM — Log Source Onboarding",
    descPt: "SIEM — Onboarding de Log Source — modelo editável com instruções.",
    descEn: "SIEM — Log Source Onboarding — editable template with guidance.",
    legal: "NIST SP 800-92 · MITRE ATT&CK Data Sources",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "soc_monthly_report", route: "/reports/soc-monthly-report",
    titlePt: "SOC — Relatório Mensal de Operações",
    titleEn: "SOC — Monthly Operations Report",
    descPt: "SOC — Relatório Mensal de Operações — modelo editável com instruções.",
    descEn: "SOC — Monthly Operations Report — editable template with guidance.",
    legal: "MITRE 11 Strategies of a World-Class SOC · ENISA SOC Reference Architecture",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "soc_alert_triage_quality", route: "/reports/soc-alert-triage-quality",
    titlePt: "SOC — Qualidade do Triagem (Tier 1/2)",
    titleEn: "SOC — Triage Quality (Tier 1/2)",
    descPt: "SOC — Qualidade do Triagem (Tier 1/2) — modelo editável com instruções.",
    descEn: "SOC — Triage Quality (Tier 1/2) — editable template with guidance.",
    legal: "ISO 9001 (qualidade) · MITRE 11 Strategies",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "soc_use_case_catalogue", route: "/reports/soc-use-case-catalogue",
    titlePt: "SOC — Catálogo de Use Cases",
    titleEn: "SOC — Use Case Catalogue",
    descPt: "SOC — Catálogo de Use Cases — modelo editável com instruções.",
    descEn: "SOC — Use Case Catalogue — editable template with guidance.",
    legal: "MITRE ATT&CK · Sigma · MaGMa Use Case Framework",
    category: "SecOps", subcategory: "SIEM/SOC",
  },
  {
    key: "vm_container_image", route: "/reports/vm-container-image",
    titlePt: "Análise de Vulnerabilidades em Containers e Imagens",
    titleEn: "Container & Image Vulnerability Analysis",
    descPt: "Análise de Vulnerabilidades em Containers e Imagens — modelo editável com instruções.",
    descEn: "Container & Image Vulnerability Analysis — editable template with guidance.",
    legal: "NIST SP 800-190 · CIS Docker/Kubernetes Benchmark · OWASP Container Top 10",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },
  {
    key: "vm_scan_report_external", route: "/reports/vm-scan-report-external",
    titlePt: "Relatório de Scan Externo (ASM / Internet-facing)",
    titleEn: "External Scan Report (ASM / Internet-facing)",
    descPt: "Relatório de Scan Externo (ASM / Internet-facing) — modelo editável com instruções.",
    descEn: "External Scan Report (ASM / Internet-facing) — editable template with guidance.",
    legal: "OWASP ASM · NIST SP 800-115 · CIS Benchmark Network",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },
  {
    key: "vm_program_kpis", route: "/reports/vm-program-kpis",
    titlePt: "Programa de Gestão de Vulnerabilidades — KPIs",
    titleEn: "Vulnerability Management Program — KPIs",
    descPt: "Programa de Gestão de Vulnerabilidades — KPIs — modelo editável com instruções.",
    descEn: "Vulnerability Management Program — KPIs — editable template with guidance.",
    legal: "NIST SP 800-40r4 · ISO 27001 A.8.8 · CIS Control 7",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },
  {
    key: "vm_pen_test_retest", route: "/reports/vm-pen-test-retest",
    titlePt: "Retest de Vulnerabilidades / Validação de Remediação",
    titleEn: "Vulnerability Retest / Remediation Validation",
    descPt: "Retest de Vulnerabilidades / Validação de Remediação — modelo editável com instruções.",
    descEn: "Vulnerability Retest / Remediation Validation — editable template with guidance.",
    legal: "PTES · OWASP Testing Guide v4 · NIST SP 800-115 §6.5",
    category: "SecOps", subcategory: "Vulnerability Mgmt",
  },  // ============ ITSM ============
  {
    key: "itsm_incident_report", route: "/reports/itsm-incident",
    titlePt: "ITSM — Relatório de Incidente (ITIL/ISO 20000)",
    titleEn: "ITSM — Incident Report (ITIL/ISO 20000)",
    descPt: "Registo formal de incidente com cronologia, contenção, resolução e lições aprendidas.",
    descEn: "Formal incident record with timeline, containment, resolution and lessons learned.",
    legal: "ISO/IEC 20000-1:2018 §8.6.2 · ITIL 5 — Incident Management",
    category: "ITSM", subcategory: "Operação de Serviço",
  },
  {
    key: "itsm_problem_report", route: "/reports/itsm-problem",
    titlePt: "ITSM — Problem Management (RCA)",
    titleEn: "ITSM — Problem Management (RCA)",
    descPt: "Análise de causa-raiz, workaround, fix permanente e ações preventivas.",
    descEn: "Root-cause analysis, workaround, permanent fix and preventive actions.",
    legal: "ISO/IEC 20000-1:2018 §8.6.3 · ITIL 5 — Problem Management",
    category: "ITSM", subcategory: "Operação de Serviço",
  },
  {
    key: "itsm_change_rfc", route: "/reports/itsm-change",
    titlePt: "ITSM — Request for Change (RFC) / Change Record",
    titleEn: "ITSM — Request for Change (RFC) / Change Record",
    descPt: "Pedido de alteração com risco, impacto, plano, rollback e decisão CAB.",
    descEn: "Change request with risk, impact, plan, rollback and CAB decision.",
    legal: "ISO/IEC 20000-1:2018 §8.5.2 · ITIL 5 — Change Enablement",
    category: "ITSM", subcategory: "Transição de Serviço",
  },
  {
    key: "itsm_sla_report", route: "/reports/itsm-sla",
    titlePt: "ITSM — Relatório Mensal de SLA / SLM",
    titleEn: "ITSM — Monthly SLA / SLM Report",
    descPt: "Cumprimento de SLAs, KPIs de incidentes, breaches e melhorias (CSI).",
    descEn: "SLA achievement, incident KPIs, breaches and continual improvement.",
    legal: "ISO/IEC 20000-1:2018 §8.3.3 · ITIL 5 — Service Level Management",
    category: "ITSM", subcategory: "Desenho de Serviço",
  },
  {
    key: "itsm_service_catalogue", route: "/reports/itsm-service-catalogue",
    titlePt: "ITSM — Catálogo de Serviços",
    titleEn: "ITSM — Service Catalogue",
    descPt: "Inventário de serviços business + technical, owners, SLAs e pedidos.",
    descEn: "Business + technical services inventory, owners, SLAs and requests.",
    legal: "ISO/IEC 20000-1:2018 §8.2.4 · ITIL 5 — Service Catalogue Management",
    category: "ITSM", subcategory: "Desenho de Serviço",
  },
  {
    key: "itsm_cmdb_audit", route: "/reports/itsm-cmdb-audit",
    titlePt: "ITSM — Auditoria à CMDB / Configuration Management",
    titleEn: "ITSM — CMDB / Configuration Management Audit",
    descPt: "Qualidade de dados da CMDB, conformidade com baseline e plano de ação.",
    descEn: "CMDB data quality, baseline compliance and action plan.",
    legal: "ISO/IEC 20000-1:2018 §8.2.6 · ITIL 5 — Service Configuration Management",
    category: "ITSM", subcategory: "Configuração",
  },
  // ============ Smart Cities ============
  {
    key: "smartcity_iot_inventory", route: "/reports/smartcity-iot-inventory",
    titlePt: "Smart City — Inventário de Dispositivos IoT/OT",
    titleEn: "Smart City — IoT/OT Device Inventory",
    descPt: "Inventário de sensores, gateways e PLCs urbanos com criticidade e owner.",
    descEn: "Inventory of urban sensors, gateways and PLCs with criticality and owner.",
    legal: "IEC 62443-2-1 · ENISA Smart Cities · ISO 27001 A.5.9",
    category: "SecOps", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_mqtt_audit", route: "/reports/smartcity-mqtt-audit",
    titlePt: "Smart City — Auditoria de Broker MQTT",
    titleEn: "Smart City — MQTT Broker Audit",
    descPt: "Verificação de TLS mútuo, ACLs por tópico e rotação de credenciais em Mosquitto/EMQX.",
    descEn: "Verification of mTLS, per-topic ACLs and credential rotation on Mosquitto/EMQX.",
    legal: "OASIS MQTT v5 · ENISA Good Practices for IoT · ISO 27001 A.8.20",
    category: "SecOps", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_lorawan_keys", route: "/reports/smartcity-lorawan-keys",
    titlePt: "Smart City — Revisão de Gestão de Chaves LoRaWAN",
    titleEn: "Smart City — LoRaWAN Key Management Review",
    descPt: "AppKey/NwkKey rotation, OTAA vs ABP, Join Server e frame counters em ChirpStack.",
    descEn: "AppKey/NwkKey rotation, OTAA vs ABP, Join Server and frame counters on ChirpStack.",
    legal: "LoRa Alliance TS001-1.1 · ENISA LPWAN Threat Landscape",
    category: "SecOps", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_cctv_dpia", route: "/reports/smartcity-cctv-dpia",
    titlePt: "Smart City — DPIA de Videovigilância Urbana / LPR",
    titleEn: "Smart City — Urban CCTV / LPR DPIA",
    descPt: "Avaliação de impacto para câmaras municipais, ANPR e analytics de pessoas.",
    descEn: "Impact assessment for municipal cameras, ANPR and people analytics.",
    legal: "RGPD Art. 35 · CNPD Del. 1789/2022 · Lei 67/2013",
    category: "GRC", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_traffic_ot_pentest", route: "/reports/smartcity-traffic-ot-pentest",
    titlePt: "Smart City — Pentest OT a Sinalização e PLCs de Tráfego",
    titleEn: "Smart City — OT Pentest on Traffic Signals and PLCs",
    descPt: "Engagement seguro (passivo + grey-box) a controladores de tráfego (Modbus/S7).",
    descEn: "Safe engagement (passive + grey-box) on traffic controllers (Modbus/S7).",
    legal: "PTES · ISA/IEC 62443-3-3 · CISA ICS Recommended Practices",
    category: "OffSec", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_ev_charging_audit", route: "/reports/smartcity-ev-charging-audit",
    titlePt: "Smart City — Auditoria a Postos de Carregamento EV (OCPP)",
    titleEn: "Smart City — EV Charging Audit (OCPP)",
    descPt: "OCPP 1.6/2.0.1 com TLS, ISO 15118 Plug&Charge, hardening de CSMS.",
    descEn: "OCPP 1.6/2.0.1 with TLS, ISO 15118 Plug&Charge, CSMS hardening.",
    legal: "OCPP 2.0.1 Security · ISO 15118-2/-20 · ENISA EV Charging",
    category: "SecOps", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_water_scada_segmentation", route: "/reports/smartcity-water-scada-segmentation",
    titlePt: "Smart City — Segmentação SCADA/Águas (Purdue)",
    titleEn: "Smart City — Water/SCADA Segmentation (Purdue)",
    descPt: "Revisão de zonas/condutas Purdue 0–5, DMZ OT e firewall industrial.",
    descEn: "Review of Purdue zones/conduits 0–5, OT DMZ and industrial firewall.",
    legal: "ISA-95 / Purdue · IEC 62443-3-2 · NIS2 Setor Águas",
    category: "SecOps", subcategory: "Smart Cities",
  },
  {
    key: "smartcity_air_quality_data_integrity", route: "/reports/smartcity-air-quality-data-integrity",
    titlePt: "Smart City — Integridade de Dados de Sensores Ambientais",
    titleEn: "Smart City — Environmental Sensor Data Integrity",
    descPt: "Validação de calibração, assinatura, deduplicação e qualidade NGSI-LD/FIWARE.",
    descEn: "Calibration, signing, dedup and NGSI-LD/FIWARE data-quality validation.",
    legal: "ETSI ISG CIM NGSI-LD · ISO 8000 (Data Quality) · ENISA",
    category: "SecOps", subcategory: "Smart Cities",
  },
  // ============ SOC SLA ============
  {
    key: "soc_sla_report", route: "/reports/soc-sla",
    titlePt: "SOC — Relatório de SLA & KPIs (Cyber)",
    titleEn: "SOC — SLA & KPI Report (Cyber)",
    descPt: "Relatório mensal SOC/IR com MTTD/MTTR/MTTC, conformidade NIS2 e bloco de evidências.",
    descEn: "Monthly SOC/IR report with MTTD/MTTR/MTTC, NIS2 compliance and evidence block.",
    legal: "NIS2 (UE) 2022/2555 · NIST SP 800-61r2 · ISO/IEC 27035 · CIS-7",
    category: "SecOps", subcategory: "SOC",
  },
  // ============ IEC 62443 (OT/ICS) ============
  {
    key: "iec62443_risk_assessment", route: "/reports/iec62443-risk-assessment",
    titlePt: "IEC 62443-3-2 — Avaliação de Risco e Zonas/Conduits",
    titleEn: "IEC 62443-3-2 — Risk Assessment & Zones/Conduits",
    descPt: "ZCR (Zone & Conduit Requirements): identificação de ativos OT, zonas, conduits e SL-T.",
    descEn: "ZCR (Zone & Conduit Requirements): OT asset identification, zones, conduits and SL-T.",
    legal: "IEC 62443-3-2:2020 · ISA-95/Purdue · CISA ICS Recommended Practices",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_system_security", route: "/reports/iec62443-system-security",
    titlePt: "IEC 62443-3-3 — Requisitos de Segurança do Sistema (SR)",
    titleEn: "IEC 62443-3-3 — System Security Requirements (SR)",
    descPt: "Avaliação dos 7 FRs e SR/RE por SL-T para o IACS (Industrial Automation & Control System).",
    descEn: "Assessment of the 7 FRs and SR/RE per SL-T for the IACS.",
    legal: "IEC 62443-3-3:2013 · 7 Foundational Requirements (FR1-FR7)",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_component_requirements", route: "/reports/iec62443-component-requirements",
    titlePt: "IEC 62443-4-2 — Requisitos por Componente (CR)",
    titleEn: "IEC 62443-4-2 — Component Requirements (CR)",
    descPt: "CR por tipo de componente (embedded, host, network, software application) e SL-C.",
    descEn: "CR per component type (embedded, host, network, software application) and SL-C.",
    legal: "IEC 62443-4-2:2019 · IEC 62443-4-1 (Secure Development Lifecycle)",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_csms", route: "/reports/iec62443-csms",
    titlePt: "IEC 62443-2-1 — CSMS (Cyber Security Management System)",
    titleEn: "IEC 62443-2-1 — CSMS",
    descPt: "Programa de gestão de cibersegurança IACS, políticas, papéis, gestão de risco e melhoria contínua.",
    descEn: "IACS cybersecurity management program, policies, roles, risk management and continual improvement.",
    legal: "IEC 62443-2-1:2010 · ISO/IEC 27001 alignment",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_patch_mgmt", route: "/reports/iec62443-patch-mgmt",
    titlePt: "IEC 62443-2-3 — Gestão de Patch em IACS",
    titleEn: "IEC 62443-2-3 — Patch Management in IACS",
    descPt: "Programa de patching OT com janelas de manutenção, testes e mitigações compensatórias.",
    descEn: "OT patching program with maintenance windows, testing and compensating mitigations.",
    legal: "IEC 62443-2-3:2015",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_service_providers", route: "/reports/iec62443-service-providers",
    titlePt: "IEC 62443-2-4 — Requisitos para Service Providers",
    titleEn: "IEC 62443-2-4 — Service Provider Requirements",
    descPt: "Avaliação de requisitos de segurança para integradores e prestadores de serviços IACS.",
    descEn: "Security requirements assessment for IACS integrators and service providers.",
    legal: "IEC 62443-2-4:2015 + Amd1:2017",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_sdl", route: "/reports/iec62443-sdl",
    titlePt: "IEC 62443-4-1 — Secure Development Lifecycle",
    titleEn: "IEC 62443-4-1 — Secure Development Lifecycle",
    descPt: "Avaliação do SDLC do fabricante: práticas SD-1 a SD-13 e gestão de vulnerabilidades.",
    descEn: "Vendor SDLC assessment: practices SD-1 to SD-13 and vulnerability handling.",
    legal: "IEC 62443-4-1:2018",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_ot_ir", route: "/reports/iec62443-ot-ir",
    titlePt: "IEC 62443 — OT Incident Response",
    titleEn: "IEC 62443 — OT Incident Response",
    descPt: "Plano e relatório de resposta a incidentes em ambientes OT/ICS, com coordenação IT/OT.",
    descEn: "OT/ICS incident response plan and report, with IT/OT coordination.",
    legal: "IEC 62443-2-1 · NIST SP 800-82r3 · NIS2",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_ot_monitoring", route: "/reports/iec62443-ot-monitoring",
    titlePt: "IEC 62443 — Monitorização OT (SOC/SIEM ICS)",
    titleEn: "IEC 62443 — OT Monitoring (ICS SOC/SIEM)",
    descPt: "Cobertura de visibilidade OT, taps passivos, regras Suricata/Zeek e casos de uso ICS.",
    descEn: "OT visibility coverage, passive taps, Suricata/Zeek rules and ICS use-cases.",
    legal: "IEC 62443-3-3 SR 6.x · NIST 800-82r3",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_segmentation", route: "/reports/iec62443-segmentation",
    titlePt: "IEC 62443 — Segmentação de Rede e Conduits",
    titleEn: "IEC 62443 — Network Segmentation & Conduits",
    descPt: "Desenho de segmentação Purdue, firewalls industriais, DMZ OT e regras por conduit.",
    descEn: "Purdue segmentation design, industrial firewalls, OT DMZ and per-conduit rules.",
    legal: "IEC 62443-3-2 · ISA-95 / Purdue",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_ot_assets", route: "/reports/iec62443-ot-assets",
    titlePt: "IEC 62443 — Inventário de Ativos OT/ICS",
    titleEn: "IEC 62443 — OT/ICS Asset Inventory",
    descPt: "Inventário passivo de ativos OT (PLC, RTU, HMI, SCADA, gateways) com criticidade e SL-T.",
    descEn: "Passive OT asset inventory (PLC, RTU, HMI, SCADA, gateways) with criticality and SL-T.",
    legal: "IEC 62443-2-1 · NIST 800-82r3",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_procurement", route: "/reports/iec62443-procurement",
    titlePt: "IEC 62443 — Segurança em Compras / Procurement",
    titleEn: "IEC 62443 — Procurement Security",
    descPt: "Cláusulas de segurança em concursos/contratos OT, alinhadas com 62443-2-4 e 4-1/4-2.",
    descEn: "Security clauses in OT tenders/contracts, aligned with 62443-2-4 and 4-1/4-2.",
    legal: "IEC 62443-2-4 · 4-1 · 4-2",
    category: "GRC", subcategory: "IEC 62443",
  },
  {
    key: "iec62443_remote_access", route: "/reports/iec62443-remote-access",
    titlePt: "IEC 62443 — Acesso Remoto Seguro a IACS",
    titleEn: "IEC 62443 — Secure Remote Access to IACS",
    descPt: "Auditoria de acesso remoto OT (jump host, MFA, sessão gravada, just-in-time).",
    descEn: "OT remote access audit (jump host, MFA, recorded session, just-in-time).",
    legal: "IEC 62443-3-3 SR 1.13 / SR 2.6 · NIST 800-82r3",
    category: "GRC", subcategory: "IEC 62443",
  },
];
