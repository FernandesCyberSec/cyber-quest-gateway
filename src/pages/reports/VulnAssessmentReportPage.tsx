import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  scope: string; methodology: string; toolsUsed: string;
  totalAssets: string; criticalCount: string; highCount: string; mediumCount: string; lowCount: string;
  topFindings: string; remediationPlan: string;
  assessor: string; reviewedBy: string; reportDate: string;
}
const empty: Data = { scope: "", methodology: "NIST SP 800-115", toolsUsed: "", totalAssets: "", criticalCount: "0", highCount: "0", mediumCount: "0", lowCount: "0", topFindings: "", remediationPlan: "", assessor: "", reviewedBy: "", reportDate: "" };

export default function VulnAssessmentReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="vulnerability_assessment"
      titlePt="Avaliação de Vulnerabilidades"
      titleEn="Vulnerability Assessment"
      legalNotice="NIST SP 800-115 · OWASP ASVS · CVSS v3.1"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div className="md:col-span-2"><Label className="text-xs">{t("Âmbito (sistemas, IPs, URLs autorizados)", "Scope (systems, IPs, authorized URLs)")}</Label><Textarea rows={3} value={d.scope} onChange={(e) => set({ scope: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Metodologia", "Methodology")}</Label><Input value={d.methodology} onChange={(e) => set({ methodology: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Ferramentas utilizadas", "Tools used")}</Label><Input value={d.toolsUsed} onChange={(e) => set({ toolsUsed: e.target.value })} placeholder="Nessus, OpenVAS, Nikto…" /></div>
          <div><Label className="text-xs">{t("Activos totais", "Total assets")}</Label><Input value={d.totalAssets} onChange={(e) => set({ totalAssets: e.target.value })} /></div>
          <div className="grid grid-cols-4 gap-2 md:col-span-2">
            <div><Label className="text-[10px] text-destructive">Critical</Label><Input value={d.criticalCount} onChange={(e) => set({ criticalCount: e.target.value })} /></div>
            <div><Label className="text-[10px] text-warning">High</Label><Input value={d.highCount} onChange={(e) => set({ highCount: e.target.value })} /></div>
            <div><Label className="text-[10px] text-primary">Medium</Label><Input value={d.mediumCount} onChange={(e) => set({ mediumCount: e.target.value })} /></div>
            <div><Label className="text-[10px] text-muted-foreground">Low</Label><Input value={d.lowCount} onChange={(e) => set({ lowCount: e.target.value })} /></div>
          </div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Top achados (CVE, ativo, CVSS)", "Top findings (CVE, asset, CVSS)")}</Label><Textarea rows={6} value={d.topFindings} onChange={(e) => set({ topFindings: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Plano de remediação", "Remediation plan")}</Label><Textarea rows={4} value={d.remediationPlan} onChange={(e) => set({ remediationPlan: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Responsável pela avaliação", "Assessor")}</Label><Input value={d.assessor} onChange={(e) => set({ assessor: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Data do relatório", "Report date")}</Label><Input type="date" value={d.reportDate} onChange={(e) => set({ reportDate: e.target.value })} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Vulnerability Assessment (NIST SP 800-115)",
          legalLine: "Authorized scope only. Unauthorized scanning is prohibited (PT Lei 109/2009 Art. 6).",
          author: d.assessor, accent: [220, 38, 38],
          sections: [
            { heading: "1. Scope & methodology", fields: [{ label: "Scope", value: d.scope }, { label: "Methodology", value: d.methodology }, { label: "Tools", value: d.toolsUsed }] },
            { heading: "2. Findings summary", fields: [
              { label: "Total assets", value: d.totalAssets },
              { label: "Critical", value: d.criticalCount }, { label: "High", value: d.highCount },
              { label: "Medium", value: d.mediumCount }, { label: "Low", value: d.lowCount },
            ]},
            { heading: "3. Top findings", body: d.topFindings },
            { heading: "4. Remediation plan", body: d.remediationPlan },
            { heading: "5. Approval", fields: [{ label: "Assessor", value: d.assessor }, { label: "Reviewed by", value: d.reviewedBy }, { label: "Date", value: d.reportDate }] },
          ],
        });
        doc.save(`vuln-assessment-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
