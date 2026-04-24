import type { jsPDF } from "jspdf";
import { renderReportPdf } from "./renderReportPdf";
import type { ReportTemplate } from "@/shared/lib/reportDrafts";

/**
 * Centralized PDF builder used by both individual report pages (via `.save()`)
 * and the stats dashboard bulk-export (which needs a `jsPDF` instance to
 * convert into a Blob and zip together).
 *
 * The shape of `data` is the same JSON shape persisted in `report_drafts.data`
 * for each template. Missing fields fall back to "—" via renderReportPdf.
 */
type AnyData = Record<string, unknown>;
const s = (v: unknown): string => (v == null ? "" : String(v));
const arr = (v: unknown): AnyData[] => (Array.isArray(v) ? (v as AnyData[]) : []);

export function buildReportPdf(template: ReportTemplate, data: AnyData, title: string): jsPDF {
  switch (template) {
    case "rgpd_dpia":
      return renderReportPdf({
        title,
        subtitle: "Data Protection Impact Assessment (GDPR Art. 35)",
        legalLine: "RGPD (UE) 2016/679 · Lei 58/2019 · CNPD Reg. 798/2018 · WP29 wp248rev.01",
        org: s(data.controller), author: s(data.dpo), accent: [37, 99, 235],
        sections: [
          { heading: "1. Identification", fields: [
            { label: "Controller", value: s(data.controller) },
            { label: "DPO", value: s(data.dpo) },
          ]},
          { heading: "2. Systematic description", fields: [
            { label: "Purpose", value: s(data.processingPurpose) },
            { label: "Legal basis (Art. 6)", value: s(data.legalBasis) },
            { label: "Special categories (Art. 9)", value: s(data.specialCategories) },
            { label: "Data subjects", value: s(data.dataSubjects) },
            { label: "Data categories", value: s(data.dataCategories) },
            { label: "Recipients / processors", value: s(data.recipients) },
            { label: "International transfers", value: s(data.transfers) },
            { label: "Retention period", value: s(data.retention) },
          ]},
          { heading: "3. Necessity and proportionality", fields: [
            { label: "Necessity", value: s(data.necessity) },
            { label: "Proportionality / minimization", value: s(data.proportionality) },
            { label: "Data subject rights measures", value: s(data.rightsMeasures) },
          ]},
          { heading: "4. Risk assessment", fields: [
            { label: "Likelihood", value: s(data.riskLikelihood) },
            { label: "Severity", value: s(data.riskSeverity) },
            { label: "Risks", value: s(data.riskDescription) },
            { label: "Mitigations", value: s(data.mitigations) },
            { label: "Residual risk", value: s(data.residualRisk) },
          ]},
          { heading: "5. Validation", fields: [
            { label: "DPO opinion", value: s(data.dpoOpinion) },
            { label: "Consultation", value: s(data.consultation) },
            { label: "Next review", value: s(data.reviewDate) },
          ]},
          { heading: "Signatures", body: "Controller: ____________________________   Date: __________\n\nDPO: __________________________________   Date: __________" },
        ],
      });

    case "iso27001_soa":
      return renderReportPdf({
        title, subtitle: "Statement of Applicability (ISO 27001:2022)",
        legalLine: "ISO/IEC 27001:2022 §6.1.3 d) · Annex A controls",
        org: s(data.organization), author: s(data.reviewedBy), accent: [16, 185, 129],
        sections: [
          { heading: "1. Scope & ISMS version", fields: [
            { label: "Scope", value: s(data.scope) },
            { label: "ISMS version", value: s(data.isms_version) },
          ]},
          { heading: "2. Controls (Annex A)", table: {
            headers: ["Control", "Status", "Justification", "Doc. ref."],
            widths: [0.8, 1, 2, 0.9],
            rows: arr(data.controls).map((c) => [s(c.control), s(c.status), s(c.justification), s(c.reference)]),
          }},
          { heading: "3. Overall justification", body: s(data.justification) },
          { heading: "4. Approval", fields: [
            { label: "Reviewed by", value: s(data.reviewedBy) },
            { label: "Approval date", value: s(data.approvalDate) },
          ]},
        ],
      });

    case "nis2_incident":
      return renderReportPdf({
        title, subtitle: "NIS2 Significant Incident Notification",
        legalLine: "Directive (EU) 2022/2555 Art. 23 · Decree-Law 65/2021 (PT)",
        org: s(data.entity), author: s(data.reportedBy), accent: [220, 38, 38],
        sections: [
          { heading: "1. Entity", fields: [{ label: "Entity", value: s(data.entity) }, { label: "CSIRT/CNCS contact", value: s(data.cnsContact) }] },
          { heading: "2. Timing", fields: [{ label: "Detected at", value: s(data.detectedAt) }, { label: "Reporting stage", value: s(data.reportingStage) }] },
          { heading: "3. Impact", fields: [
            { label: "Service impact", value: s(data.serviceImpact) },
            { label: "Affected users", value: s(data.affectedUsers) },
            { label: "Cross-border impact", value: s(data.crossBorderImpact) },
          ]},
          { heading: "4. Root cause & IOCs", fields: [{ label: "Root cause", value: s(data.rootCause) }, { label: "IOCs", value: s(data.iocs) }] },
          { heading: "5. Response", fields: [{ label: "Containment", value: s(data.containment) }, { label: "Remediation", value: s(data.remediation) }] },
          { heading: "6. Lessons learned", body: s(data.lessonsLearned) },
        ],
      });

    case "bia":
      return renderReportPdf({
        title, subtitle: "Business Impact Analysis (ISO 22301)",
        legalLine: "ISO 22301:2019 §8.2.2",
        org: s(data.organization), author: s(data.owner), accent: [99, 102, 241],
        sections: [
          { heading: "1. Process", fields: [{ label: "Process", value: s(data.process) }, { label: "Owner", value: s(data.owner) }] },
          { heading: "2. Recovery objectives", fields: [{ label: "RTO", value: s(data.rto) }, { label: "RPO", value: s(data.rpo) }, { label: "MTPD", value: s(data.mtpd) }] },
          { heading: "3. Impact assessment", fields: [
            { label: "Financial", value: s(data.financialImpact) },
            { label: "Reputational", value: s(data.reputationalImpact) },
            { label: "Legal/regulatory", value: s(data.legalImpact) },
          ]},
          { heading: "4. Dependencies & resources", fields: [
            { label: "Dependencies", value: s(data.dependencies) },
            { label: "Resources", value: s(data.resourcesNeeded) },
            { label: "Workarounds", value: s(data.alternatives) },
          ]},
        ],
      });

    case "incident_response":
      return renderReportPdf({
        title, subtitle: `Incident Response (NIST SP 800-61r2) · Severity: ${s(data.severity)}`,
        legalLine: "NIST SP 800-61r2 · ENISA CSIRT · MITRE ATT&CK",
        author: s(data.responder), accent: [234, 88, 12],
        sections: [
          { heading: "1. Identification", fields: [
            { label: "Incident ID", value: s(data.incidentId) }, { label: "Severity", value: s(data.severity) },
            { label: "Detected at", value: s(data.detectedAt) }, { label: "Closed at", value: s(data.closedAt) },
          ]},
          { heading: "2. Detection & triage", fields: [{ label: "Detection", value: s(data.detection) }, { label: "Triage", value: s(data.triage) }] },
          { heading: "3. Containment, eradication, recovery", fields: [
            { label: "Containment", value: s(data.containment) }, { label: "Eradication", value: s(data.eradication) }, { label: "Recovery", value: s(data.recovery) },
          ]},
          { heading: "4. Root cause", body: s(data.rootCause) },
          { heading: "5. Timeline", table: {
            headers: ["UTC", "Event", "Source"], widths: [1.2, 2.5, 1.2],
            rows: arr(data.timeline).map((r) => [s(r.ts), s(r.event), s(r.source)]),
          }},
          { heading: "6. IOCs", table: {
            headers: ["Type", "Value", "Context"], widths: [1, 2, 1.5],
            rows: arr(data.iocs).map((r) => [s(r.type), s(r.value), s(r.context)]),
          }},
          { heading: "7. Affected assets", table: {
            headers: ["Name", "IP", "Role", "Impact"], widths: [1.2, 1, 1.2, 1.4],
            rows: arr(data.assets).map((r) => [s(r.name), s(r.ip), s(r.role), s(r.impact)]),
          }},
          { heading: "8. MITRE ATT&CK", body: s(data.mitreTechniques) },
          { heading: "9. Lessons learned & follow-up", fields: [
            { label: "Lessons learned", value: s(data.lessonsLearned) }, { label: "Follow-up", value: s(data.followUp) },
          ]},
        ],
      });

    case "vulnerability_assessment":
      return renderReportPdf({
        title, subtitle: "Vulnerability Assessment (NIST SP 800-115)",
        legalLine: "Authorized scope only. Unauthorized scanning is prohibited (PT Lei 109/2009 Art. 6).",
        author: s(data.assessor), accent: [220, 38, 38],
        sections: [
          { heading: "1. Scope & methodology", fields: [
            { label: "Scope", value: s(data.scope) }, { label: "Methodology", value: s(data.methodology) }, { label: "Tools", value: s(data.toolsUsed) },
          ]},
          { heading: "2. Findings summary", fields: [
            { label: "Total assets", value: s(data.totalAssets) },
            { label: "Critical", value: s(data.criticalCount) }, { label: "High", value: s(data.highCount) },
            { label: "Medium", value: s(data.mediumCount) }, { label: "Low", value: s(data.lowCount) },
          ]},
          { heading: "3. Detailed findings", table: {
            headers: ["CVE / ID", "Asset", "CVSS", "Severity", "Remediation"],
            widths: [1.1, 1.2, 0.6, 0.8, 1.5],
            rows: arr(data.findings).map((f) => [s(f.cve), s(f.asset), s(f.cvss), s(f.severity), s(f.remediation)]),
          }},
          { heading: "4. Remediation plan", body: s(data.remediationPlan) },
          { heading: "5. Approval", fields: [
            { label: "Assessor", value: s(data.assessor) }, { label: "Reviewed by", value: s(data.reviewedBy) }, { label: "Date", value: s(data.reportDate) },
          ]},
        ],
      });

    case "threat_hunt":
      return renderReportPdf({
        title, subtitle: "Threat Hunting Report (TaHiTI)",
        legalLine: "Defensive use only. Internal telemetry. MITRE ATT&CK framework.",
        author: s(data.hunter), accent: [16, 185, 129],
        sections: [
          { heading: "1. Hypothesis & scope", fields: [
            { label: "Hypothesis", value: s(data.hypothesis) }, { label: "MITRE ATT&CK", value: s(data.mitreTechnique) },
            { label: "Timeframe", value: s(data.timeframe) }, { label: "Data sources", value: s(data.dataSources) },
          ]},
          { heading: "2. Queries", table: {
            headers: ["Name", "Engine", "Query", "Result"], widths: [1.2, 1, 2.5, 1],
            rows: arr(data.queries).map((q) => [s(q.name), s(q.engine), s(q.query), s(q.result)]),
          }},
          { heading: "3. Findings", fields: [
            { label: "Findings", value: s(data.findings) },
            { label: "True positives", value: s(data.truePositives) },
            { label: "False positives", value: s(data.falsePositives) },
          ]},
          { heading: "4. Detection gaps", body: s(data.detectionGaps) },
          { heading: "5. Recommendations", body: s(data.recommendations) },
        ],
      });

    case "pentest_engagement":
      return renderReportPdf({
        title, subtitle: `Pentest Engagement · ${s(data.client) || "Client"}`,
        legalLine: `PTES · OWASP TG v4 · Authorization ref: ${s(data.authorizationRef) || "MISSING — DO NOT TEST"}`,
        author: s(data.tester), org: s(data.client), accent: [124, 58, 237],
        sections: [
          { heading: "1. Engagement", fields: [
            { label: "Client", value: s(data.client) }, { label: "ID", value: s(data.engagementId) },
            { label: "Test window", value: s(data.testWindow) }, { label: "Methodology", value: s(data.methodology) },
          ]},
          { heading: "2. Scope & rules", fields: [
            { label: "In-scope", value: s(data.scopeIn) }, { label: "Out-of-scope", value: s(data.scopeOut) },
            { label: "Rules of engagement", value: s(data.rulesOfEngagement) },
            { label: "Authorization ref", value: s(data.authorizationRef) },
          ]},
          { heading: "3. Executive summary", body: s(data.executiveSummary) },
          { heading: "4. Findings", table: {
            headers: ["ID", "Title", "Sev.", "CVSS", "Affected", "Remediation"],
            widths: [0.6, 1.6, 0.8, 0.6, 1.3, 1.5],
            rows: arr(data.findings).map((f) => [s(f.id), s(f.title), s(f.severity), s(f.cvss), s(f.affected), s(f.remediation)]),
          }},
          { heading: "5. Remediation & retest", fields: [
            { label: "Remediation", value: s(data.remediation) }, { label: "Retest plan", value: s(data.retestPlan) },
          ]},
          { heading: "6. Sign-off", fields: [
            { label: "Tester", value: s(data.tester) }, { label: "Reviewer", value: s(data.reviewer) }, { label: "Date", value: s(data.reportDate) },
          ]},
        ],
      });

    case "iso27001_internal_audit":
      return renderReportPdf({
        title, subtitle: "ISO 27001 Internal Audit (clause 9.2)",
        legalLine: "ISO/IEC 27001:2022 §9.2 · ISO 19011:2018 (audit guidelines)",
        org: s(data.organization), author: s(data.leadAuditor), accent: [16, 185, 129],
        sections: [
          { heading: "1. Audit identification", fields: [
            { label: "Organization", value: s(data.organization) },
            { label: "Audit ID", value: s(data.auditId) },
            { label: "Audit period", value: s(data.auditPeriod) },
            { label: "Lead auditor", value: s(data.leadAuditor) },
            { label: "Audit team", value: s(data.auditTeam) },
            { label: "Auditees", value: s(data.auditees) },
          ]},
          { heading: "2. Scope, objectives & criteria", fields: [
            { label: "Scope (sites, processes, controls)", value: s(data.scope) },
            { label: "Objectives", value: s(data.objectives) },
            { label: "Audit criteria", value: s(data.criteria) },
            { label: "Methodology", value: s(data.methodology) },
          ]},
          { heading: "3. Findings", table: {
            headers: ["Ref.", "Clause / Annex A", "Type", "Severity", "Description", "Evidence"],
            widths: [0.6, 1, 0.8, 0.8, 1.8, 1.4],
            rows: arr(data.findings).map((f) => [s(f.ref), s(f.clause), s(f.type), s(f.severity), s(f.description), s(f.evidence)]),
          }},
          { heading: "4. Nonconformities & corrective actions", table: {
            headers: ["NC ID", "Owner", "Action", "Due date"], widths: [0.7, 1.2, 2.5, 0.9],
            rows: arr(data.actions).map((a) => [s(a.id), s(a.owner), s(a.action), s(a.due)]),
          }},
          { heading: "5. Opportunities for improvement", body: s(data.opportunities) },
          { heading: "6. Audit conclusion", body: s(data.conclusion) },
          { heading: "7. Sign-off", fields: [
            { label: "Lead auditor", value: s(data.leadAuditor) },
            { label: "Reviewed by", value: s(data.reviewedBy) },
            { label: "Date", value: s(data.reportDate) },
          ]},
        ],
      });

    case "iso27001_risk_assessment":
      return renderReportPdf({
        title, subtitle: "ISO 27001 Risk Assessment & Treatment (ISO 27005)",
        legalLine: "ISO/IEC 27001:2022 §6.1.2 / §6.1.3 · ISO/IEC 27005:2022",
        org: s(data.organization), author: s(data.riskOwner), accent: [220, 38, 38],
        sections: [
          { heading: "1. Context", fields: [
            { label: "Organization", value: s(data.organization) },
            { label: "ISMS scope", value: s(data.scope) },
            { label: "Methodology", value: s(data.methodology) },
            { label: "Risk acceptance criteria", value: s(data.acceptanceCriteria) },
          ]},
          { heading: "2. Risk register", table: {
            headers: ["ID", "Asset", "Threat", "Vulnerability", "Likelihood", "Impact", "Inherent", "Treatment", "Residual", "Owner"],
            widths: [0.5, 1.1, 1.1, 1.1, 0.7, 0.6, 0.7, 0.9, 0.7, 1],
            rows: arr(data.risks).map((r) => [s(r.id), s(r.asset), s(r.threat), s(r.vulnerability), s(r.likelihood), s(r.impact), s(r.inherent), s(r.treatment), s(r.residual), s(r.owner)]),
          }},
          { heading: "3. Treatment plan", table: {
            headers: ["Risk", "Control (Annex A)", "Action", "Owner", "Due"], widths: [0.6, 1.4, 2.2, 1.1, 0.9],
            rows: arr(data.treatments).map((t) => [s(t.riskId), s(t.control), s(t.action), s(t.owner), s(t.due)]),
          }},
          { heading: "4. Acceptance & sign-off", fields: [
            { label: "Risk owner", value: s(data.riskOwner) },
            { label: "Approver (top management)", value: s(data.approver) },
            { label: "Date", value: s(data.reportDate) },
          ]},
        ],
      });

    case "nis2_risk_management":
      return renderReportPdf({
        title, subtitle: "NIS2 Risk Management Measures (Art. 21)",
        legalLine: "Directive (EU) 2022/2555 Art. 20-21 · DL 65/2021 (PT) · ENISA NIS2 Implementation Guide",
        org: s(data.entity), author: s(data.responsible), accent: [220, 38, 38],
        sections: [
          { heading: "1. Entity & scope", fields: [
            { label: "Entity", value: s(data.entity) },
            { label: "Sector (Annex I/II)", value: s(data.sector) },
            { label: "Classification", value: s(data.classification) },
            { label: "Responsible (CISO / mgmt body)", value: s(data.responsible) },
            { label: "Assessment date", value: s(data.assessmentDate) },
          ]},
          { heading: "2. Art. 21 mandatory measures (status & evidence)", table: {
            headers: ["#", "Measure (Art. 21(2))", "Status", "Evidence / Control", "Gap"],
            widths: [0.4, 2.2, 0.8, 1.8, 1.4],
            rows: arr(data.measures).map((m) => [s(m.idx), s(m.measure), s(m.status), s(m.evidence), s(m.gap)]),
          }},
          { heading: "3. Supply chain security", body: s(data.supplyChain) },
          { heading: "4. Management body accountability (Art. 20)", fields: [
            { label: "Approval by management body", value: s(data.mgmtApproval) },
            { label: "Training completed", value: s(data.mgmtTraining) },
            { label: "Oversight cadence", value: s(data.oversightCadence) },
          ]},
          { heading: "5. Action plan", body: s(data.actionPlan) },
        ],
      });

    case "nist_csf_assessment":
      return renderReportPdf({
        title, subtitle: "NIST Cybersecurity Framework 2.0 — Maturity Assessment",
        legalLine: "NIST CSF 2.0 (Feb 2024) · NIST IR 8286 (risk-cybersecurity integration)",
        org: s(data.organization), author: s(data.assessor), accent: [37, 99, 235],
        sections: [
          { heading: "1. Assessment context", fields: [
            { label: "Organization", value: s(data.organization) },
            { label: "Sector", value: s(data.sector) },
            { label: "Assessor", value: s(data.assessor) },
            { label: "Date", value: s(data.assessmentDate) },
            { label: "Profile (current → target)", value: s(data.profile) },
          ]},
          { heading: "2. Maturity by Function & Category", table: {
            headers: ["Function", "Category", "Current Tier", "Target Tier", "Gap", "Notes"],
            widths: [0.7, 1.6, 0.8, 0.8, 0.6, 1.8],
            rows: arr(data.scores).map((r) => [s(r.function), s(r.category), s(r.current), s(r.target), s(r.gap), s(r.notes)]),
          }},
          { heading: "3. Strengths", body: s(data.strengths) },
          { heading: "4. Gaps & priorities", body: s(data.gaps) },
          { heading: "5. Roadmap (12-24 months)", table: {
            headers: ["Initiative", "Function", "Owner", "Effort", "Due"], widths: [2, 0.8, 1.1, 0.7, 0.9],
            rows: arr(data.roadmap).map((r) => [s(r.initiative), s(r.function), s(r.owner), s(r.effort), s(r.due)]),
          }},
          { heading: "6. Approval", fields: [
            { label: "Assessor", value: s(data.assessor) },
            { label: "Approver", value: s(data.approver) },
          ]},
        ],
      });

    case "internal_audit":
      return renderReportPdf({
        title, subtitle: "Internal Audit Report",
        legalLine: "ISO 19011:2018 · COSO Internal Control — Integrated Framework · NIST SP 800-53A",
        org: s(data.organization), author: s(data.leadAuditor), accent: [99, 102, 241],
        sections: [
          { heading: "1. Audit identification", fields: [
            { label: "Organization / area", value: s(data.organization) },
            { label: "Audit ID", value: s(data.auditId) },
            { label: "Period", value: s(data.auditPeriod) },
            { label: "Lead auditor", value: s(data.leadAuditor) },
            { label: "Auditees", value: s(data.auditees) },
          ]},
          { heading: "2. Scope, objectives & criteria", fields: [
            { label: "Scope", value: s(data.scope) },
            { label: "Objectives", value: s(data.objectives) },
            { label: "Criteria / standards", value: s(data.criteria) },
            { label: "Methodology", value: s(data.methodology) },
          ]},
          { heading: "3. Executive summary", body: s(data.executiveSummary) },
          { heading: "4. Findings", table: {
            headers: ["Ref.", "Control / Process", "Severity", "Description", "Evidence", "Recommendation"],
            widths: [0.5, 1.3, 0.7, 1.8, 1.4, 1.6],
            rows: arr(data.findings).map((f) => [s(f.ref), s(f.control), s(f.severity), s(f.description), s(f.evidence), s(f.recommendation)]),
          }},
          { heading: "5. Action plan", table: {
            headers: ["Action", "Owner", "Due", "Status"], widths: [3, 1.2, 0.9, 0.9],
            rows: arr(data.actions).map((a) => [s(a.action), s(a.owner), s(a.due), s(a.status)]),
          }},
          { heading: "6. Conclusion & opinion", body: s(data.conclusion) },
          { heading: "7. Sign-off", fields: [
            { label: "Lead auditor", value: s(data.leadAuditor) },
            { label: "Reviewed by", value: s(data.reviewedBy) },
            { label: "Date", value: s(data.reportDate) },
          ]},
        ],
      });
  }
  // Fallback: generic single-section PDF for templates handled by SimpleReportPage.
  // Bulk-export from the stats dashboard will still get a usable PDF, even if it
  // doesn't know the template's specific layout.
  return renderReportPdf({
    title,
    subtitle: template,
    legalLine: "",
    accent: [99, 102, 241],
    sections: [
      { heading: "Data", body: JSON.stringify(data, null, 2).slice(0, 4000) },
    ],
  });
}

/** Suggested filename per template, deterministic and filesystem-safe. */
export function reportFilename(template: ReportTemplate, title: string): string {
  const safe = (title || template).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || template;
  const date = new Date().toISOString().slice(0, 10);
  return `${template}-${safe}-${date}.pdf`;
}
