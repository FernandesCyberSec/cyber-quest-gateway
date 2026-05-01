import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Measure extends Record<string, string> {
  idx: string; measure: string; status: string; evidence: string; gap: string;
}
interface Data extends Record<string, unknown> {
  entity: string; sector: string; classification: string; responsible: string; assessmentDate: string;
  measures: Measure[]; supplyChain: string;
  mgmtApproval: string; mgmtTraining: string; oversightCadence: string; actionPlan: string;
}

const ART21_MEASURES = [
  { idx: "a", pt: "Políticas de análise de risco e segurança dos sistemas de informação", en: "Risk analysis and information system security policies" },
  { idx: "b", pt: "Tratamento de incidentes", en: "Incident handling" },
  { idx: "c", pt: "Continuidade de negócio (cópias, recuperação, gestão de crise)", en: "Business continuity (backups, recovery, crisis management)" },
  { idx: "d", pt: "Segurança da cadeia de fornecimento", en: "Supply-chain security" },
  { idx: "e", pt: "Segurança na aquisição, desenvolvimento e manutenção de sistemas", en: "Security in acquisition, development and maintenance" },
  { idx: "f", pt: "Avaliação da eficácia das medidas de gestão de risco", en: "Effectiveness assessment of risk-management measures" },
  { idx: "g", pt: "Práticas básicas de ciber-higiene e formação", en: "Basic cyber hygiene practices and training" },
  { idx: "h", pt: "Políticas e procedimentos de criptografia, incl. cifragem", en: "Cryptography policies and procedures, incl. encryption" },
  { idx: "i", pt: "Segurança de RH, controlo de acessos, gestão de ativos", en: "HR security, access control, asset management" },
  { idx: "j", pt: "MFA, comunicações seguras de voz/vídeo/texto e emergência", en: "MFA, secure voice/video/text and emergency comms" },
];

const empty: Data = {
  entity: "", sector: "", classification: "Essencial / Importante",
  responsible: "", assessmentDate: "",
  measures: ART21_MEASURES.map((m) => ({ idx: m.idx, measure: m.pt, status: "", evidence: "", gap: "" })),
  supplyChain: "", mgmtApproval: "", mgmtTraining: "", oversightCadence: "", actionPlan: "",
};

export default function Nis2RiskManagementReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="nis2_risk_management"
      titlePt="NIS2 — Medidas de Gestão de Risco (Art. 21)"
      titleEn="NIS2 — Risk Management Measures (Art. 21)"
      legalNotice="Diretiva (UE) 2022/2555 Art. 20 (responsabilização) e Art. 21 (medidas mínimas) · DL 65/2021 (PT) · ENISA NIS2 Implementation Guide"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-3 gap-3">
            <div><Label className="text-xs">{t("Entidade", "Entity")}</Label><Input value={d.entity} onChange={(e) => set({ entity: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Setor (Anexo I/II)", "Sector (Annex I/II)")}</Label><Input value={d.sector} onChange={(e) => set({ sector: e.target.value })} placeholder={t("Ex: Saúde / Anexo I", "e.g. Health / Annex I")} /></div>
            <div><Label className="text-xs">{t("Classificação", "Classification")}</Label><Input value={d.classification} onChange={(e) => set({ classification: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Responsável (CISO / órgão de gestão)", "Responsible (CISO / mgmt body)")}</Label><Input value={d.responsible} onChange={(e) => set({ responsible: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Data avaliação", "Assessment date")}</Label><Input type="date" value={d.assessmentDate} onChange={(e) => set({ assessmentDate: e.target.value })} /></div>
          </div>

          <DynamicRows<Measure>
            label={t("Medidas Art. 21(2) — estado e evidência", "Art. 21(2) measures — status & evidence")}
            rows={d.measures} empty={{ idx: "", measure: "", status: "", evidence: "", gap: "" }}
            onChange={(rows) => set({ measures: rows })} addLabel={t("Adicionar medida", "Add measure")}
            fields={[
              { key: "idx", label: "#", width: "50px" },
              { key: "measure", label: t("Medida", "Measure") },
              { key: "status", label: t("Estado", "Status", "Statut"), placeholder: "Implementado / Parcial / Em curso / Lacuna", width: "150px" },
              { key: "evidence", label: t("Evidência / controlo", "Evidence / control") },
              { key: "gap", label: t("Lacuna", "Gap") },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Segurança da cadeia de fornecimento", "Supply-chain security")}</Label><Textarea rows={3} value={d.supplyChain} onChange={(e) => set({ supplyChain: e.target.value })} placeholder={t("Fornecedores críticos, cláusulas contratuais, avaliação periódica.", "Critical suppliers, contractual clauses, periodic assessment.")} /></div>
            <div><Label className="text-xs">{t("Aprovação pelo órgão de gestão", "Management body approval")}</Label><Input value={d.mgmtApproval} onChange={(e) => set({ mgmtApproval: e.target.value })} placeholder={t("Data/ata", "Date/minutes")} /></div>
            <div><Label className="text-xs">{t("Formação concluída (Art. 20)", "Training completed (Art. 20)")}</Label><Input value={d.mgmtTraining} onChange={(e) => set({ mgmtTraining: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Cadência de revisão", "Oversight cadence")}</Label><Input value={d.oversightCadence} onChange={(e) => set({ oversightCadence: e.target.value })} placeholder={t("Ex: trimestral", "e.g. quarterly")} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Plano de ação", "Action plan")}</Label><Textarea rows={3} value={d.actionPlan} onChange={(e) => set({ actionPlan: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "NIS2 Risk Management Measures (Art. 21)",
          legalLine: "Directive (EU) 2022/2555 Art. 20-21 · DL 65/2021 · ENISA NIS2",
          org: d.entity, author: d.responsible, accent: [220, 38, 38],
          sections: [
            { heading: "1. Entity & scope", fields: [
              { label: "Entity", value: d.entity }, { label: "Sector", value: d.sector },
              { label: "Classification", value: d.classification }, { label: "Responsible", value: d.responsible },
              { label: "Assessment date", value: d.assessmentDate },
            ]},
            { heading: "2. Art. 21 mandatory measures", table: {
              headers: ["#", "Measure", "Status", "Evidence", "Gap"], widths: [0.4, 2.2, 0.8, 1.8, 1.4],
              rows: d.measures.map((m) => [m.idx, m.measure, m.status, m.evidence, m.gap]),
            }},
            { heading: "3. Supply-chain security", body: d.supplyChain },
            { heading: "4. Management body accountability", fields: [
              { label: "Approval", value: d.mgmtApproval }, { label: "Training", value: d.mgmtTraining },
              { label: "Oversight cadence", value: d.oversightCadence },
            ]},
            { heading: "5. Action plan", body: d.actionPlan },
          ],
        });
        doc.save(`nis2-risk-mgmt-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
