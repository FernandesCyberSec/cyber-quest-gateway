import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  organization: string;
  scope: string;
  isms_version: string;
  controlsIncluded: string;
  controlsExcluded: string;
  justification: string;
  reviewedBy: string;
  approvalDate: string;
}
const empty: Data = { organization: "", scope: "", isms_version: "", controlsIncluded: "", controlsExcluded: "", justification: "", reviewedBy: "", approvalDate: "" };

export default function Iso27001SoaReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="iso27001_soa"
      titlePt="ISO 27001 — Statement of Applicability (SoA)"
      titleEn="ISO 27001 — Statement of Applicability (SoA)"
      legalNotice="ISO/IEC 27001:2022 §6.1.3 d) · Anexo A (93 controlos)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Versão do SGSI", "ISMS version")}</Label><Input value={d.isms_version} onChange={(e) => set({ isms_version: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Âmbito do SGSI", "ISMS scope")}</Label><Textarea rows={2} value={d.scope} onChange={(e) => set({ scope: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Controlos incluídos (lista A.5–A.8)", "Included controls (A.5–A.8)")}</Label><Textarea rows={6} value={d.controlsIncluded} onChange={(e) => set({ controlsIncluded: e.target.value })} placeholder="A.5.1, A.5.7, A.6.1…" /></div>
          <div><Label className="text-xs">{t("Controlos excluídos + justificação", "Excluded controls + justification")}</Label><Textarea rows={6} value={d.controlsExcluded} onChange={(e) => set({ controlsExcluded: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Justificação geral de aplicabilidade", "Overall applicability justification")}</Label><Textarea rows={3} value={d.justification} onChange={(e) => set({ justification: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Data de aprovação", "Approval date")}</Label><Input type="date" value={d.approvalDate} onChange={(e) => set({ approvalDate: e.target.value })} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Statement of Applicability (ISO 27001:2022)",
          legalLine: "ISO/IEC 27001:2022 §6.1.3 d) · Annex A controls", org: d.organization, author: d.reviewedBy,
          accent: [16, 185, 129],
          sections: [
            { heading: "1. Scope & ISMS version", fields: [{ label: "Scope", value: d.scope }, { label: "ISMS version", value: d.isms_version }] },
            { heading: "2. Included controls", body: d.controlsIncluded },
            { heading: "3. Excluded controls + justification", body: d.controlsExcluded },
            { heading: "4. Overall justification", body: d.justification },
            { heading: "5. Approval", fields: [{ label: "Reviewed by", value: d.reviewedBy }, { label: "Approval date", value: d.approvalDate }] },
          ],
        });
        doc.save(`iso27001-soa-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
