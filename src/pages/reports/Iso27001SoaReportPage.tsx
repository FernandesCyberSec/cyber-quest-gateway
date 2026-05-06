import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";
import { translateAnyToFr } from "@/contexts/enToFrDictionary";
import { DynamicRows } from "./components/DynamicRows";

interface ControlRow extends Record<string, string> {
  control: string; status: string; justification: string; reference: string;
}

interface Data extends Record<string, unknown> {
  organization: string;
  scope: string;
  isms_version: string;
  controls: ControlRow[];
  justification: string;
  reviewedBy: string;
  approvalDate: string;
}

const empty: Data = {
  organization: "", scope: "", isms_version: "",
  controls: [], justification: "", reviewedBy: "", approvalDate: "",
};

export default function Iso27001SoaReportPage() {
  const { t, pick, lang } = useLang();
  return (
    <ReportShell<Data>
      template="iso27001_soa"
      titlePt="ISO 27001 — Statement of Applicability (SoA)"
      titleEn="ISO 27001 — Statement of Applicability (SoA)"
      legalNotice="ISO/IEC 27001:2022 §6.1.3 d) · Anexo A (93 controlos: A.5 organizacionais, A.6 pessoas, A.7 físicos, A.8 tecnológicos)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
              <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} placeholder={pick("Ex: Acme Tech, S.A.", "e.g. Acme Tech, Inc.")} /></div>
              <div><Label className="text-xs">{t("Versão do SGSI", "ISMS version")}</Label><Input value={d.isms_version} onChange={(e) => set({ isms_version: e.target.value })} placeholder={pick("Ex: v2.1 (2026-04-15)", "e.g. v2.1 (2026-04-15)")} /></div>
              <div className="md:col-span-2"><Label className="text-xs">{t("Âmbito do SGSI", "ISMS scope")}</Label><Textarea rows={2} value={d.scope} onChange={(e) => set({ scope: e.target.value })} placeholder={pick("Define limites: unidades, sistemas, localizações, tipos de dados. Ex: Datacenter Lisboa + serviços SaaS de e-commerce; exclui marketing e RH", "Define boundaries: units, systems, locations, data types. e.g. Lisbon DC + SaaS e-commerce services; excludes marketing & HR")} /></div>
          </div>

          <DynamicRows<ControlRow>
            label={t("Controlos do Anexo A (93 controlos: A.5 organizacionais, A.6 pessoas, A.7 físicos, A.8 tecnológicos)", "Annex A controls (93 controls: A.5 org, A.6 people, A.7 physical, A.8 tech)")}
            rows={d.controls}
            empty={{ control: "", status: "Included", justification: "", reference: "" }}
            onChange={(controls) => set({ controls })}
            fields={[
                { key: "control", label: t("Controlo", "Control"), placeholder: "A.5.7", width: "0.8fr" },
                { key: "status", label: t("Estado", "Status", "Statut"), placeholder: pick("Incluído / Excluído / N/A", "Included / Excluded / N/A"), width: "1fr" },
                { key: "justification", label: t("Justificação", "Justification"), placeholder: pick("Porquê incluído/excluído. Ex: Aplicável — risco MITRE T1190", "Why included/excluded. e.g. Applicable — MITRE T1190 risk"), width: "2fr" },
                { key: "reference", label: t("Doc. ref.", "Doc. ref."), placeholder: "POL-001", width: "0.9fr" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Justificação geral de aplicabilidade", "Overall applicability justification")}</Label><Textarea rows={3} value={d.justification} onChange={(e) => set({ justification: e.target.value })} placeholder={pick("Resume os critérios usados para incluir/excluir controlos. Ex: avaliação de risco ISO 27005 com aceitação se risco residual ≤ Médio", "Summarize criteria used. e.g. ISO 27005 risk assessment, acceptance if residual ≤ Medium")} /></div>
            <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} placeholder={pick("CISO ou equivalente", "CISO or equivalent")} /></div>
            <div><Label className="text-xs">{t("Data de aprovação", "Approval date")}</Label><Input type="date" value={d.approvalDate} onChange={(e) => set({ approvalDate: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const tr = (value: string) => (lang === "fr" ? translateAnyToFr(value, true) : value);
        const doc = renderReportPdf({
          title,
          subtitle: tr("Statement of Applicability (ISO 27001:2022)"),
          legalLine: tr("ISO/IEC 27001:2022 §6.1.3 d) · Annex A controls"),
          org: d.organization, author: d.reviewedBy,
          accent: [16, 185, 129],
          sections: [
            { heading: tr("1. Scope & ISMS version"), fields: [{ label: tr("Scope"), value: d.scope }, { label: tr("ISMS version"), value: d.isms_version }] },
            { heading: tr("2. Controls (Annex A)"), table: {
              headers: [tr("Control"), tr("Status"), tr("Justification"), tr("Doc. ref.")],
              widths: [0.8, 1, 2, 0.9],
              rows: d.controls.map((c) => [c.control, c.status, c.justification, c.reference]),
            }},
            { heading: tr("3. Overall justification"), body: d.justification },
            { heading: tr("4. Approval"), fields: [{ label: tr("Reviewed by"), value: d.reviewedBy }, { label: tr("Approval date"), value: d.approvalDate }] },
          ],
        });
        doc.save(`iso27001-soa-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
