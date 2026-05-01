import { ReportShell } from "./ReportShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DynamicRows } from "./components/DynamicRows";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Score extends Record<string, string> {
  function: string; category: string; current: string; target: string; gap: string; notes: string;
}
interface Roadmap extends Record<string, string> {
  initiative: string; function: string; owner: string; effort: string; due: string;
}
interface Data extends Record<string, unknown> {
  organization: string; sector: string; assessor: string; assessmentDate: string; profile: string;
  scores: Score[]; roadmap: Roadmap[];
  strengths: string; gaps: string; approver: string;
}

// Seed with the 6 NIST CSF 2.0 functions so users can fill tier per function quickly.
const CSF_FUNCTIONS: Score[] = [
  { function: "GV (Govern)", category: "", current: "", target: "", gap: "", notes: "" },
  { function: "ID (Identify)", category: "", current: "", target: "", gap: "", notes: "" },
  { function: "PR (Protect)", category: "", current: "", target: "", gap: "", notes: "" },
  { function: "DE (Detect)", category: "", current: "", target: "", gap: "", notes: "" },
  { function: "RS (Respond)", category: "", current: "", target: "", gap: "", notes: "" },
  { function: "RC (Recover)", category: "", current: "", target: "", gap: "", notes: "" },
];

const empty: Data = {
  organization: "", sector: "", assessor: "", assessmentDate: "",
  profile: "Tier 2 (Risk Informed) → Tier 3 (Repeatable)",
  scores: CSF_FUNCTIONS, roadmap: [],
  strengths: "", gaps: "", approver: "",
};

export default function NistCsfAssessmentReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="nist_csf_assessment"
      titlePt="NIST CSF 2.0 — Avaliação de Maturidade"
      titleEn="NIST CSF 2.0 — Maturity Assessment"
      legalNotice="NIST Cybersecurity Framework 2.0 (Fev 2024) · NIST IR 8286 (integração de risco) · Tiers 1 (Partial) → 4 (Adaptive)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Setor", "Sector")}</Label><Input value={d.sector} onChange={(e) => set({ sector: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Avaliador", "Assessor")}</Label><Input value={d.assessor} onChange={(e) => set({ assessor: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Data", "Date", "Date")}</Label><Input type="date" value={d.assessmentDate} onChange={(e) => set({ assessmentDate: e.target.value })} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Perfil (atual → alvo)", "Profile (current → target)")}</Label><Input value={d.profile} onChange={(e) => set({ profile: e.target.value })} /></div>
          </div>

          <DynamicRows<Score>
            label={t("Maturidade por Função / Categoria (Tier 1-4)", "Maturity by Function / Category (Tier 1-4)")}
            rows={d.scores}
            empty={{ function: "", category: "", current: "", target: "", gap: "", notes: "" }}
            onChange={(rows) => set({ scores: rows })}
            addLabel={t("Adicionar categoria", "Add category")}
            fields={[
              { key: "function", label: t("Função", "Function"), placeholder: "GV / ID / PR / DE / RS / RC", width: "130px" },
              { key: "category", label: t("Categoria", "Category", "Catégorie"), placeholder: "GV.OC / ID.AM / PR.AC ..." },
              { key: "current", label: t("Atual", "Current"), placeholder: "1-4", width: "70px" },
              { key: "target", label: t("Alvo", "Target"), placeholder: "1-4", width: "70px" },
              { key: "gap", label: "Δ", width: "60px" },
              { key: "notes", label: t("Notas", "Notes") },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Pontos fortes", "Strengths")}</Label><Textarea rows={3} value={d.strengths} onChange={(e) => set({ strengths: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Lacunas e prioridades", "Gaps & priorities")}</Label><Textarea rows={3} value={d.gaps} onChange={(e) => set({ gaps: e.target.value })} /></div>
          </div>

          <DynamicRows<Roadmap>
            label={t("Roadmap (12-24 meses)", "Roadmap (12-24 months)")}
            rows={d.roadmap}
            empty={{ initiative: "", function: "", owner: "", effort: "", due: "" }}
            onChange={(rows) => set({ roadmap: rows })}
            addLabel={t("Adicionar iniciativa", "Add initiative")}
            fields={[
              { key: "initiative", label: t("Iniciativa", "Initiative") },
              { key: "function", label: t("Função", "Function"), width: "100px" },
              { key: "owner", label: t("Responsável", "Owner"), width: "150px" },
              { key: "effort", label: t("Esforço", "Effort"), placeholder: "S/M/L", width: "80px" },
              { key: "due", label: t("Prazo", "Due"), width: "120px" },
            ]}
          />

          <div><Label className="text-xs">{t("Aprovador", "Approver")}</Label><Input value={d.approver} onChange={(e) => set({ approver: e.target.value })} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "NIST Cybersecurity Framework 2.0 — Maturity Assessment",
          legalLine: "NIST CSF 2.0 (Feb 2024) · NIST IR 8286",
          org: d.organization, author: d.assessor, accent: [37, 99, 235],
          sections: [
            { heading: "1. Assessment context", fields: [
              { label: "Organization", value: d.organization }, { label: "Sector", value: d.sector },
              { label: "Assessor", value: d.assessor }, { label: "Date", value: d.assessmentDate },
              { label: "Profile", value: d.profile },
            ]},
            { heading: "2. Maturity by Function & Category", table: {
              headers: ["Function", "Category", "Current", "Target", "Gap", "Notes"],
              widths: [0.7, 1.6, 0.8, 0.8, 0.6, 1.8],
              rows: d.scores.map((r) => [r.function, r.category, r.current, r.target, r.gap, r.notes]),
            }},
            { heading: "3. Strengths", body: d.strengths },
            { heading: "4. Gaps & priorities", body: d.gaps },
            { heading: "5. Roadmap (12-24 months)", table: {
              headers: ["Initiative", "Function", "Owner", "Effort", "Due"], widths: [2, 0.8, 1.1, 0.7, 0.9],
              rows: d.roadmap.map((r) => [r.initiative, r.function, r.owner, r.effort, r.due]),
            }},
            { heading: "6. Approval", fields: [{ label: "Assessor", value: d.assessor }, { label: "Approver", value: d.approver }] },
          ],
        });
        doc.save(`nist-csf-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
