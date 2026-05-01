import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Finding extends Record<string, string> {
  ref: string; clause: string; type: string; severity: string; description: string; evidence: string;
}
interface Action extends Record<string, string> {
  id: string; owner: string; action: string; due: string;
}
interface Data extends Record<string, unknown> {
  organization: string; auditId: string; auditPeriod: string; leadAuditor: string; auditTeam: string; auditees: string;
  scope: string; objectives: string; criteria: string; methodology: string;
  findings: Finding[]; actions: Action[];
  opportunities: string; conclusion: string; reviewedBy: string; reportDate: string;
}
const empty: Data = {
  organization: "", auditId: "", auditPeriod: "", leadAuditor: "", auditTeam: "", auditees: "",
  scope: "", objectives: "", criteria: "ISO/IEC 27001:2022 + Annex A", methodology: "",
  findings: [], actions: [], opportunities: "", conclusion: "", reviewedBy: "", reportDate: "",
};

export default function Iso27001InternalAuditReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="iso27001_internal_audit"
      titlePt="ISO 27001 — Auditoria Interna"
      titleEn="ISO 27001 — Internal Audit"
      legalNotice="ISO/IEC 27001:2022 §9.2 (auditoria interna) · ISO 19011:2018 (orientações p/ auditoria de SG)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-3 gap-3">
            <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
            <div><Label className="text-xs">{t("ID auditoria", "Audit ID")}</Label><Input value={d.auditId} onChange={(e) => set({ auditId: e.target.value })} placeholder="AI-2025-001" /></div>
            <div><Label className="text-xs">{t("Período", "Period")}</Label><Input value={d.auditPeriod} onChange={(e) => set({ auditPeriod: e.target.value })} placeholder="2025-03-10 → 2025-03-21" /></div>
            <div><Label className="text-xs">{t("Auditor coordenador", "Lead auditor")}</Label><Input value={d.leadAuditor} onChange={(e) => set({ leadAuditor: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Equipa auditora", "Audit team")}</Label><Input value={d.auditTeam} onChange={(e) => set({ auditTeam: e.target.value })} /></div>
            <div className="md:col-span-3"><Label className="text-xs">{t("Auditados (áreas/responsáveis)", "Auditees (areas/owners)")}</Label><Input value={d.auditees} onChange={(e) => set({ auditees: e.target.value })} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Âmbito", "Scope")}</Label><Textarea rows={3} value={d.scope} onChange={(e) => set({ scope: e.target.value })} placeholder={t("Sites, processos, controlos do Anexo A cobertos.", "Sites, processes, Annex A controls covered.")} /></div>
            <div><Label className="text-xs">{t("Objetivos", "Objectives")}</Label><Textarea rows={3} value={d.objectives} onChange={(e) => set({ objectives: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Critérios", "Criteria")}</Label><Textarea rows={2} value={d.criteria} onChange={(e) => set({ criteria: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Metodologia", "Methodology")}</Label><Textarea rows={2} value={d.methodology} onChange={(e) => set({ methodology: e.target.value })} placeholder={t("Entrevistas, observação, amostragem, análise documental.", "Interviews, observation, sampling, document review.")} /></div>
          </div>

          <DynamicRows<Finding>
            label={t("Achados", "Findings")}
            rows={d.findings} empty={{ ref: "", clause: "", type: "", severity: "", description: "", evidence: "" }}
            onChange={(rows) => set({ findings: rows })} addLabel={t("Adicionar achado", "Add finding")}
            fields={[
              { key: "ref", label: "Ref.", placeholder: "F-01", width: "70px" },
              { key: "clause", label: t("Cláusula / A.x", "Clause / A.x"), placeholder: "A.5.15", width: "110px" },
              { key: "type", label: t("Tipo", "Type"), placeholder: "NC / OFI / Obs.", width: "110px" },
              { key: "severity", label: t("Sev.", "Sev."), placeholder: "Major", width: "90px" },
              { key: "description", label: t("Descrição", "Description", "Description") },
              { key: "evidence", label: t("Evidência", "Evidence") },
            ]}
          />

          <DynamicRows<Action>
            label={t("Não-conformidades / ações corretivas", "Nonconformities / corrective actions")}
            rows={d.actions} empty={{ id: "", owner: "", action: "", due: "" }}
            onChange={(rows) => set({ actions: rows })} addLabel={t("Adicionar ação", "Add action")}
            fields={[
              { key: "id", label: "NC ID", placeholder: "NC-01", width: "90px" },
              { key: "owner", label: t("Responsável", "Owner"), width: "160px" },
              { key: "action", label: t("Ação", "Action") },
              { key: "due", label: t("Prazo", "Due"), placeholder: "2025-06-30", width: "120px" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Oportunidades de melhoria (OFI)", "Opportunities for improvement (OFI)")}</Label><Textarea rows={3} value={d.opportunities} onChange={(e) => set({ opportunities: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Conclusão", "Conclusion")}</Label><Textarea rows={3} value={d.conclusion} onChange={(e) => set({ conclusion: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Data", "Date", "Date")}</Label><Input type="date" value={d.reportDate} onChange={(e) => set({ reportDate: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "ISO 27001 Internal Audit (clause 9.2)",
          legalLine: "ISO/IEC 27001:2022 §9.2 · ISO 19011:2018",
          org: d.organization, author: d.leadAuditor, accent: [16, 185, 129],
          sections: [
            { heading: "1. Audit identification", fields: [
              { label: "Organization", value: d.organization }, { label: "Audit ID", value: d.auditId },
              { label: "Period", value: d.auditPeriod }, { label: "Lead auditor", value: d.leadAuditor },
              { label: "Audit team", value: d.auditTeam }, { label: "Auditees", value: d.auditees },
            ]},
            { heading: "2. Scope, objectives & criteria", fields: [
              { label: "Scope", value: d.scope }, { label: "Objectives", value: d.objectives },
              { label: "Criteria", value: d.criteria }, { label: "Methodology", value: d.methodology },
            ]},
            { heading: "3. Findings", table: {
              headers: ["Ref.", "Clause / Annex A", "Type", "Sev.", "Description", "Evidence"],
              widths: [0.6, 1, 0.8, 0.8, 1.8, 1.4],
              rows: d.findings.map((f) => [f.ref, f.clause, f.type, f.severity, f.description, f.evidence]),
            }},
            { heading: "4. Nonconformities & corrective actions", table: {
              headers: ["NC ID", "Owner", "Action", "Due"], widths: [0.7, 1.2, 2.5, 0.9],
              rows: d.actions.map((a) => [a.id, a.owner, a.action, a.due]),
            }},
            { heading: "5. Opportunities for improvement", body: d.opportunities },
            { heading: "6. Audit conclusion", body: d.conclusion },
            { heading: "7. Sign-off", fields: [
              { label: "Lead auditor", value: d.leadAuditor },
              { label: "Reviewed by", value: d.reviewedBy }, { label: "Date", value: d.reportDate },
            ]},
          ],
        });
        doc.save(`iso27001-audit-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
