import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Finding extends Record<string, string> {
  ref: string; control: string; severity: string; description: string; evidence: string; recommendation: string;
}
interface Action extends Record<string, string> {
  action: string; owner: string; due: string; status: string;
}
interface Data extends Record<string, unknown> {
  organization: string; auditId: string; auditPeriod: string; leadAuditor: string; auditees: string;
  scope: string; objectives: string; criteria: string; methodology: string;
  executiveSummary: string;
  findings: Finding[]; actions: Action[];
  conclusion: string; reviewedBy: string; reportDate: string;
}
const empty: Data = {
  organization: "", auditId: "", auditPeriod: "", leadAuditor: "", auditees: "",
  scope: "", objectives: "", criteria: "", methodology: "",
  executiveSummary: "", findings: [], actions: [],
  conclusion: "", reviewedBy: "", reportDate: "",
};

export default function InternalAuditReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="internal_audit"
      titlePt="Relatório de Auditoria Interna"
      titleEn="Internal Audit Report"
      legalNotice="ISO 19011:2018 · COSO Internal Control — Integrated Framework · NIST SP 800-53A (assessment procedures)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-3 gap-3">
            <div><Label className="text-xs">{t("Organização / área", "Organization / area")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
            <div><Label className="text-xs">{t("ID auditoria", "Audit ID")}</Label><Input value={d.auditId} onChange={(e) => set({ auditId: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Período", "Period")}</Label><Input value={d.auditPeriod} onChange={(e) => set({ auditPeriod: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Auditor coordenador", "Lead auditor")}</Label><Input value={d.leadAuditor} onChange={(e) => set({ leadAuditor: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Auditados", "Auditees")}</Label><Input value={d.auditees} onChange={(e) => set({ auditees: e.target.value })} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Âmbito", "Scope")}</Label><Textarea rows={3} value={d.scope} onChange={(e) => set({ scope: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Objetivos", "Objectives")}</Label><Textarea rows={3} value={d.objectives} onChange={(e) => set({ objectives: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Critérios / normas", "Criteria / standards")}</Label><Textarea rows={2} value={d.criteria} onChange={(e) => set({ criteria: e.target.value })} placeholder={t("Ex: ISO 27001:2022 Anexo A.5–A.8; NIST SP 800-53 AC, AU, CM", "e.g. ISO 27001:2022 Annex A.5–A.8; NIST SP 800-53 AC, AU, CM")} /></div>
            <div><Label className="text-xs">{t("Metodologia", "Methodology")}</Label><Textarea rows={2} value={d.methodology} onChange={(e) => set({ methodology: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Sumário executivo", "Executive summary")}</Label><Textarea rows={3} value={d.executiveSummary} onChange={(e) => set({ executiveSummary: e.target.value })} /></div>
          </div>

          <DynamicRows<Finding>
            label={t("Achados", "Findings")}
            rows={d.findings} empty={{ ref: "", control: "", severity: "", description: "", evidence: "", recommendation: "" }}
            onChange={(rows) => set({ findings: rows })} addLabel={t("Adicionar achado", "Add finding")}
            fields={[
              { key: "ref", label: "Ref.", placeholder: "F-01", width: "70px" },
              { key: "control", label: t("Controlo / processo", "Control / process") },
              { key: "severity", label: t("Sev.", "Sev."), placeholder: "Alta/Média/Baixa", width: "110px" },
              { key: "description", label: t("Descrição", "Description", "Description") },
              { key: "evidence", label: t("Evidência", "Evidence") },
              { key: "recommendation", label: t("Recomendação", "Recommendation") },
            ]}
          />

          <DynamicRows<Action>
            label={t("Plano de ação", "Action plan")}
            rows={d.actions} empty={{ action: "", owner: "", due: "", status: "" }}
            onChange={(rows) => set({ actions: rows })} addLabel={t("Adicionar ação", "Add action")}
            fields={[
              { key: "action", label: t("Ação", "Action") },
              { key: "owner", label: t("Responsável", "Owner"), width: "160px" },
              { key: "due", label: t("Prazo", "Due"), width: "120px" },
              { key: "status", label: t("Estado", "Status", "Statut"), placeholder: "Aberta/Em curso/Concluída", width: "150px" },
            ]}
          />

          <div className="grid md:grid-cols-3 gap-3">
            <div className="md:col-span-3"><Label className="text-xs">{t("Conclusão / opinião", "Conclusion / opinion")}</Label><Textarea rows={3} value={d.conclusion} onChange={(e) => set({ conclusion: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Data", "Date", "Date")}</Label><Input type="date" value={d.reportDate} onChange={(e) => set({ reportDate: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Internal Audit Report",
          legalLine: "ISO 19011:2018 · COSO IC · NIST SP 800-53A",
          org: d.organization, author: d.leadAuditor, accent: [99, 102, 241],
          sections: [
            { heading: "1. Audit identification", fields: [
              { label: "Organization", value: d.organization }, { label: "Audit ID", value: d.auditId },
              { label: "Period", value: d.auditPeriod }, { label: "Lead auditor", value: d.leadAuditor },
              { label: "Auditees", value: d.auditees },
            ]},
            { heading: "2. Scope, objectives & criteria", fields: [
              { label: "Scope", value: d.scope }, { label: "Objectives", value: d.objectives },
              { label: "Criteria", value: d.criteria }, { label: "Methodology", value: d.methodology },
            ]},
            { heading: "3. Executive summary", body: d.executiveSummary },
            { heading: "4. Findings", table: {
              headers: ["Ref.", "Control", "Sev.", "Description", "Evidence", "Recommendation"],
              widths: [0.5, 1.3, 0.7, 1.8, 1.4, 1.6],
              rows: d.findings.map((f) => [f.ref, f.control, f.severity, f.description, f.evidence, f.recommendation]),
            }},
            { heading: "5. Action plan", table: {
              headers: ["Action", "Owner", "Due", "Status"], widths: [3, 1.2, 0.9, 0.9],
              rows: d.actions.map((a) => [a.action, a.owner, a.due, a.status]),
            }},
            { heading: "6. Conclusion & opinion", body: d.conclusion },
            { heading: "7. Sign-off", fields: [
              { label: "Lead auditor", value: d.leadAuditor },
              { label: "Reviewed by", value: d.reviewedBy }, { label: "Date", value: d.reportDate },
            ]},
          ],
        });
        doc.save(`internal-audit-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
