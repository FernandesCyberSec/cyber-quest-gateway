import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";
import { translateAnyToFr } from "@/contexts/enToFrDictionary";
import { DynamicRows } from "./components/DynamicRows";

interface ZoneRow extends Record<string, string> {
  zone: string; vlan: string; slt: string; sla: string; gap: string; requirement: string;
}

interface Data extends Record<string, unknown> {
  organization: string;
  scope: string;
  zones: ZoneRow[];
  conclusion: string;
  reviewedBy: string;
  approvalDate: string;
}

const empty: Data = {
  organization: "", scope: "", zones: [], conclusion: "", reviewedBy: "", approvalDate: "",
};

export default function OtRiskAssessmentReportPage() {
  const { t, pick, lang } = useLang();
  return (
    <ReportShell<Data>
      template="ot_risk_assessment"
      titlePt="Avaliação de Risco OT (IEC 62443-3-2 / 3-3)"
      titleEn="OT Risk Assessment (IEC 62443-3-2 / 3-3)"
      legalNotice="IEC 62443-3-2 (avaliação de risco) + IEC 62443-3-3 (requisitos técnicos por nível de segurança, SR 1.1–7.x)"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="rounded-md border border-warning/40 bg-warning/5 px-3 py-2 text-[11px] text-warning">
            {t(
              "Em OT, a prioridade de segurança inverte-se face a TI: Disponibilidade > Integridade > Confidencialidade",
              "In OT, the security priority is inverted vs IT: Availability > Integrity > Confidentiality",
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Organização", "Organization")}</Label><Input value={d.organization} onChange={(e) => set({ organization: e.target.value })} placeholder={pick("Ex: OGMA — Indústria Aeronáutica de Portugal", "e.g. OGMA — Aeronautical Industry of Portugal")} /></div>
            <div><Label className="text-xs">{t("Revisto por", "Reviewed by")}</Label><Input value={d.reviewedBy} onChange={(e) => set({ reviewedBy: e.target.value })} placeholder={pick("Responsável OT / CISO", "OT lead / CISO")} /></div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Âmbito da avaliação", "Assessment scope")}</Label><Textarea rows={3} value={d.scope} onChange={(e) => set({ scope: e.target.value })} placeholder={pick("SUC (System under Consideration): zonas, conduits, PLCs, HMIs, VLANs. Ex: célula OpenPLC (VLAN 30) + histórico em VLAN 10, conduit via firewall MikroTik", "SUC (System under Consideration): zones, conduits, PLCs, HMIs, VLANs. e.g. OpenPLC cell (VLAN 30) + historian in VLAN 10, conduit via MikroTik firewall")} /></div>
          </div>

          <DynamicRows<ZoneRow>
            label={t("Zonas e conduits — SL-T vs SL-A e gaps (IEC 62443-3-3)", "Zones and conduits — SL-T vs SL-A and gaps (IEC 62443-3-3)")}
            addLabel={t("Adicionar zona", "Add zone")}
            rows={d.zones}
            empty={{ zone: "", vlan: "", slt: "SL-2", sla: "SL-1", gap: "", requirement: "" }}
            onChange={(zones) => set({ zones })}
            fields={[
              { key: "zone", label: t("Zona", "Zone"), placeholder: pick("Ex: Célula de controlo OT", "e.g. OT control cell"), width: "1.4fr" },
              { key: "vlan", label: "VLAN", placeholder: "30", width: "0.6fr" },
              { key: "slt", label: "SL-T", placeholder: "SL-2", width: "0.6fr" },
              { key: "sla", label: "SL-A", placeholder: "SL-1", width: "0.6fr" },
              { key: "gap", label: "Gap", placeholder: pick("Ex: sem autenticação no protocolo Modbus", "e.g. no authentication on Modbus protocol"), width: "1.6fr" },
              { key: "requirement", label: t("Requisito 62443-3-3", "62443-3-3 requirement"), placeholder: "SR 1.1 / SR 5.1", width: "1.2fr" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Conclusão e plano de tratamento", "Conclusion and treatment plan")}</Label><Textarea rows={3} value={d.conclusion} onChange={(e) => set({ conclusion: e.target.value })} placeholder={pick("Prioriza por impacto na disponibilidade do processo. Ex: segmentação do conduit + monitorização passiva antes de qualquer patching", "Prioritize by impact on process availability. e.g. conduit segmentation + passive monitoring before any patching")} /></div>
            <div><Label className="text-xs">{t("Data de aprovação", "Approval date")}</Label><Input type="date" value={d.approvalDate} onChange={(e) => set({ approvalDate: e.target.value })} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const tr = (value: string) => (lang === "fr" ? translateAnyToFr(value, true) : value);
        const doc = renderReportPdf({
          title,
          subtitle: tr("OT Risk Assessment (IEC 62443-3-2 / 3-3)"),
          legalLine: tr("IEC 62443-3-2 (risk assessment) + IEC 62443-3-3 (technical requirements per security level, SR 1.1–7.x)"),
          org: d.organization, author: d.reviewedBy,
          accent: [234, 179, 8],
          sections: [
            { heading: tr("1. Scope (System under Consideration)"), body: d.scope },
            { heading: tr("2. OT priority note"), body: tr("In OT, the security priority is inverted vs IT: Availability > Integrity > Confidentiality") },
            { heading: tr("3. Zones, conduits and security levels"), table: {
              headers: [tr("Zone"), "VLAN", "SL-T", "SL-A", tr("Gap"), tr("62443-3-3 requirement")],
              widths: [1.4, 0.6, 0.6, 0.6, 1.6, 1.2],
              rows: d.zones.map((z) => [z.zone, z.vlan, z.slt, z.sla, z.gap, z.requirement]),
            }},
            { heading: tr("4. Conclusion and treatment plan"), body: d.conclusion },
            { heading: tr("5. Approval"), fields: [{ label: tr("Reviewed by"), value: d.reviewedBy }, { label: tr("Approval date"), value: d.approvalDate }] },
          ],
        });
        doc.save(`ot-risk-assessment-${Date.now()}.pdf`);
      }}
    />
  );
}
