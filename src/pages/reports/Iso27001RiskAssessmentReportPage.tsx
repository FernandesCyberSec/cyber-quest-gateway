import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Risk extends Record<string, string> {
  id: string; asset: string; threat: string; vulnerability: string;
  likelihood: string; impact: string; inherent: string; treatment: string; residual: string; owner: string;
}
interface Treatment extends Record<string, string> {
  riskId: string; control: string; action: string; owner: string; due: string;
}
interface Data extends Record<string, unknown> {
  organization: string; scope: string; methodology: string; acceptanceCriteria: string;
  risks: Risk[]; treatments: Treatment[];
  riskOwner: string; approver: string; reportDate: string;
}
const empty: Data = {
  organization: "", scope: "", methodology: "ISO 27005:2022 (qualitativo, escala 1-5)",
  acceptanceCriteria: "", risks: [], treatments: [],
  riskOwner: "", approver: "", reportDate: "",
};

export default function Iso27001RiskAssessmentReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="iso27001_risk_assessment"
      titlePt="ISO 27001 — Avaliação e Tratamento de Risco"
      titleEn="ISO 27001 — Risk Assessment & Treatment"
      legalNotice="ISO/IEC 27001:2022 §6.1.2 / §6.1.3 · ISO/IEC 27005:2022 (orientações para gestão de risco SI)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Âmbito do SGSI", "ISMS scope")}</Label><Input value={d.scope} onChange={(e) => set({ scope: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Metodologia", "Methodology")}</Label><Textarea rows={2} value={d.methodology} onChange={(e) => set({ methodology: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Critérios de aceitação de risco", "Risk acceptance criteria")}</Label><Textarea rows={2} value={d.acceptanceCriteria} onChange={(e) => set({ acceptanceCriteria: e.target.value })} placeholder={t("Ex: aceitar risco residual ≤ Médio (≤6)", "e.g. accept residual risk ≤ Medium (≤6)")} /></div>
          </div>

          <DynamicRows<Risk>
            label={t("Registo de riscos", "Risk register")}
            rows={d.risks}
            empty={{ id: "", asset: "", threat: "", vulnerability: "", likelihood: "", impact: "", inherent: "", treatment: "", residual: "", owner: "" }}
            onChange={(rows) => set({ risks: rows })}
            addLabel={t("Adicionar risco", "Add risk")}
            fields={[
              { key: "id", label: "ID", placeholder: "R-01", width: "70px" },
              { key: "asset", label: t("Ativo", "Asset") },
              { key: "threat", label: t("Ameaça", "Threat") },
              { key: "vulnerability", label: t("Vulnerab.", "Vuln.") },
              { key: "likelihood", label: "L (1-5)", width: "70px" },
              { key: "impact", label: "I (1-5)", width: "70px" },
              { key: "inherent", label: t("Inerente", "Inherent"), width: "80px" },
              { key: "treatment", label: t("Tratamento", "Treatment"), placeholder: "Mitigar/Aceitar/Transferir/Evitar", width: "130px" },
              { key: "residual", label: t("Residual", "Residual"), width: "80px" },
              { key: "owner", label: t("Dono", "Owner"), width: "120px" },
            ]}
          />

          <DynamicRows<Treatment>
            label={t("Plano de tratamento", "Treatment plan")}
            rows={d.treatments}
            empty={{ riskId: "", control: "", action: "", owner: "", due: "" }}
            onChange={(rows) => set({ treatments: rows })}
            addLabel={t("Adicionar ação", "Add action")}
            fields={[
              { key: "riskId", label: t("Risco", "Risk"), placeholder: "R-01", width: "80px" },
              { key: "control", label: t("Controlo (Anexo A)", "Control (Annex A)"), placeholder: "A.8.16", width: "140px" },
              { key: "action", label: t("Ação", "Action") },
              { key: "owner", label: t("Responsável", "Owner"), width: "140px" },
              { key: "due", label: t("Prazo", "Due"), width: "120px" },
            ]}
          />

          <div className="grid md:grid-cols-3 gap-3">
            <div><Label className="text-xs">{t("Risk owner", "Risk owner")}</Label><Input value={d.riskOwner} onChange={(e) => set({ riskOwner: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Aprovador (Direção)", "Approver (top mgmt)")}</Label><Input value={d.approver} onChange={(e) => set({ approver: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Data", "Date", "Date")}</Label><Input type="date" value={d.reportDate} onChange={(e) => set({ reportDate: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "ISO 27001 Risk Assessment & Treatment (ISO 27005)",
          legalLine: "ISO/IEC 27001:2022 §6.1.2 / §6.1.3 · ISO/IEC 27005:2022",
          org: d.organization, author: d.riskOwner, accent: [220, 38, 38],
          sections: [
            { heading: "1. Context", fields: [
              { label: "Organization", value: d.organization }, { label: "ISMS scope", value: d.scope },
              { label: "Methodology", value: d.methodology }, { label: "Acceptance criteria", value: d.acceptanceCriteria },
            ]},
            { heading: "2. Risk register", table: {
              headers: ["ID", "Asset", "Threat", "Vuln.", "L", "I", "Inh.", "Treat.", "Res.", "Owner"],
              widths: [0.5, 1.1, 1.1, 1.1, 0.5, 0.5, 0.6, 0.9, 0.6, 1],
              rows: d.risks.map((r) => [r.id, r.asset, r.threat, r.vulnerability, r.likelihood, r.impact, r.inherent, r.treatment, r.residual, r.owner]),
            }},
            { heading: "3. Treatment plan", table: {
              headers: ["Risk", "Control", "Action", "Owner", "Due"], widths: [0.6, 1.4, 2.2, 1.1, 0.9],
              rows: d.treatments.map((tr) => [tr.riskId, tr.control, tr.action, tr.owner, tr.due]),
            }},
            { heading: "4. Acceptance & sign-off", fields: [
              { label: "Risk owner", value: d.riskOwner }, { label: "Approver", value: d.approver }, { label: "Date", value: d.reportDate },
            ]},
          ],
        });
        doc.save(`iso27001-risk-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
