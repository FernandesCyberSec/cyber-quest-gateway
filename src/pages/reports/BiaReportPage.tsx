import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";

interface Data extends Record<string, unknown> {
  organization: string; process: string; owner: string;
  rto: string; rpo: string; mtpd: string;
  financialImpact: string; reputationalImpact: string; legalImpact: string;
  dependencies: string; resourcesNeeded: string; alternatives: string;
}
const empty: Data = { organization: "", process: "", owner: "", rto: "", rpo: "", mtpd: "", financialImpact: "", reputationalImpact: "", legalImpact: "", dependencies: "", resourcesNeeded: "", alternatives: "" };

export default function BiaReportPage() {
  const { t } = useLang();
  return (
    <ReportShell<Data>
      template="bia"
      titlePt="BIA — Análise de Impacto no Negócio"
      titleEn="BIA — Business Impact Analysis"
      legalNotice="ISO 22301:2019 §8.2.2 · ENISA Business Continuity · NIS2 Art. 21 (medidas de gestão de risco)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="grid md:grid-cols-2 gap-3">
          <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Processo crítico", "Critical process")}</Label><Input value={d.process} onChange={(e) => set({ process: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Responsável", "Owner")}</Label><Input value={d.owner} onChange={(e) => set({ owner: e.target.value })} /></div>
          <div><Label className="text-xs">RTO</Label><Input value={d.rto} onChange={(e) => set({ rto: e.target.value })} placeholder="ex: 4h" /></div>
          <div><Label className="text-xs">RPO</Label><Input value={d.rpo} onChange={(e) => set({ rpo: e.target.value })} placeholder="ex: 1h" /></div>
          <div><Label className="text-xs">MTPD</Label><Input value={d.mtpd} onChange={(e) => set({ mtpd: e.target.value })} placeholder="ex: 24h" /></div>
          <div><Label className="text-xs">{t("Impacto financeiro", "Financial impact")}</Label><Textarea rows={3} value={d.financialImpact} onChange={(e) => set({ financialImpact: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Impacto reputacional", "Reputational impact")}</Label><Textarea rows={3} value={d.reputationalImpact} onChange={(e) => set({ reputationalImpact: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Impacto legal/regulatório", "Legal/regulatory impact")}</Label><Textarea rows={2} value={d.legalImpact} onChange={(e) => set({ legalImpact: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Dependências (sistemas, fornecedores, pessoas)", "Dependencies (systems, suppliers, people)")}</Label><Textarea rows={3} value={d.dependencies} onChange={(e) => set({ dependencies: e.target.value })} /></div>
          <div><Label className="text-xs">{t("Recursos mínimos necessários", "Minimum resources required")}</Label><Textarea rows={3} value={d.resourcesNeeded} onChange={(e) => set({ resourcesNeeded: e.target.value })} /></div>
          <div className="md:col-span-2"><Label className="text-xs">{t("Procedimentos alternativos", "Workaround procedures")}</Label><Textarea rows={3} value={d.alternatives} onChange={(e) => set({ alternatives: e.target.value })} /></div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const doc = renderReportPdf({
          title, subtitle: "Business Impact Analysis (ISO 22301)", legalLine: "ISO 22301:2019 §8.2.2",
          org: d.organization, author: d.owner, accent: [99, 102, 241],
          sections: [
            { heading: "1. Process", fields: [{ label: "Process", value: d.process }, { label: "Owner", value: d.owner }] },
            { heading: "2. Recovery objectives", fields: [{ label: "RTO", value: d.rto }, { label: "RPO", value: d.rpo }, { label: "MTPD", value: d.mtpd }] },
            { heading: "3. Impact assessment", fields: [{ label: "Financial", value: d.financialImpact }, { label: "Reputational", value: d.reputationalImpact }, { label: "Legal/regulatory", value: d.legalImpact }] },
            { heading: "4. Dependencies & resources", fields: [{ label: "Dependencies", value: d.dependencies }, { label: "Resources", value: d.resourcesNeeded }, { label: "Workarounds", value: d.alternatives }] },
          ],
        });
        doc.save(`bia-${new Date().toISOString().slice(0, 10)}.pdf`);
      }}
    />
  );
}
