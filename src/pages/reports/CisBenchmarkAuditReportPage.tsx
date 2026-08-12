import { ReportShell } from "./ReportShell";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { renderReportPdf } from "./lib/renderReportPdf";
import { useLang } from "@/contexts/LanguageContext";
import { translateAnyToFr } from "@/contexts/enToFrDictionary";
import { DynamicRows } from "./components/DynamicRows";

interface CheckRow extends Record<string, string> {
  cisId: string; title: string; current: string; expected: string; isoControl: string; priority: string;
}

interface Data extends Record<string, unknown> {
  system: string;
  tool: string;
  auditDate: string;
  checks: CheckRow[];
  actions: string;
  reauditDate: string;
  scoreBefore: string;
  scoreAfter: string;
  reauditResult: string;
  auditor: string;
}

const empty: Data = {
  system: "", tool: "", auditDate: "", checks: [],
  actions: "", reauditDate: "", scoreBefore: "", scoreAfter: "", reauditResult: "", auditor: "",
};

export default function CisBenchmarkAuditReportPage() {
  const { t, pick, lang } = useLang();
  return (
    <ReportShell<Data>
      template="cis_benchmark_audit"
      titlePt="Auditoria CIS Benchmark"
      titleEn="CIS Benchmark Audit"
      legalNotice="CIS Benchmarks (Level 1/Level 2) · CIS-CAT Pro / Lynis / OpenSCAP · mapeamento ISO/IEC 27001:2022 Anexo A"
      emptyData={empty}
      renderForm={(d, set) => (
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div><Label className="text-xs">{t("Sistema auditado", "Audited system")}</Label><Input value={d.system} onChange={(e) => set({ system: e.target.value })} placeholder={pick("Ex: HP ProDesk 400 G6 — Windows 11 Pro (VLAN 30)", "e.g. HP ProDesk 400 G6 — Windows 11 Pro (VLAN 30)")} /></div>
            <div><Label className="text-xs">{t("Ferramenta + versão", "Tool + version")}</Label><Input value={d.tool} onChange={(e) => set({ tool: e.target.value })} placeholder={pick("Ex: CIS-CAT Pro Assessor v4.40 / Lynis 3.1.1", "e.g. CIS-CAT Pro Assessor v4.40 / Lynis 3.1.1")} /></div>
            <div><Label className="text-xs">{t("Data", "Date")}</Label><Input type="date" value={d.auditDate} onChange={(e) => set({ auditDate: e.target.value })} /></div>
            <div><Label className="text-xs">{t("Auditor", "Auditor")}</Label><Input value={d.auditor} onChange={(e) => set({ auditor: e.target.value })} placeholder={pick("Nome do auditor", "Auditor name")} /></div>
          </div>

          <DynamicRows<CheckRow>
            label={t("Verificações CIS (valor atual vs esperado)", "CIS checks (current vs expected value)")}
            addLabel={t("Adicionar verificação", "Add check")}
            rows={d.checks}
            empty={{ cisId: "", title: "", current: "", expected: "", isoControl: "", priority: "P2" }}
            onChange={(checks) => set({ checks })}
            fields={[
              { key: "cisId", label: t("ID CIS", "CIS ID"), placeholder: "1.1.1", width: "0.7fr" },
              { key: "title", label: t("Título", "Title"), placeholder: pick("Ex: Enforce password history", "e.g. Enforce password history"), width: "1.8fr" },
              { key: "current", label: t("Atual", "Current"), placeholder: "0", width: "0.8fr" },
              { key: "expected", label: t("Esperado", "Expected"), placeholder: "24", width: "0.8fr" },
              { key: "isoControl", label: t("ISO 27001 A.x", "ISO 27001 A.x"), placeholder: "A.5.17", width: "0.9fr" },
              { key: "priority", label: t("Prioridade", "Priority"), placeholder: "P0–P3", width: "0.8fr" },
            ]}
          />

          <div className="grid md:grid-cols-2 gap-3">
            <div className="md:col-span-2"><Label className="text-xs">{t("Ações aplicadas (remediação)", "Actions applied (remediation)")}</Label><Textarea rows={3} value={d.actions} onChange={(e) => set({ actions: e.target.value })} placeholder={pick("Ex: GPO baseline aplicada, SMBv1 desativado, política de password history = 24", "e.g. baseline GPO applied, SMBv1 disabled, password history = 24")} /></div>
            <div><Label className="text-xs">{t("Data da reauditoria", "Re-audit date")}</Label><Input type="date" value={d.reauditDate} onChange={(e) => set({ reauditDate: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">{t("Score antes", "Score before")}</Label><Input value={d.scoreBefore} onChange={(e) => set({ scoreBefore: e.target.value })} placeholder="61%" /></div>
              <div><Label className="text-xs">{t("Score depois", "Score after")}</Label><Input value={d.scoreAfter} onChange={(e) => set({ scoreAfter: e.target.value })} placeholder="92%" /></div>
            </div>
            <div className="md:col-span-2"><Label className="text-xs">{t("Resultado da reauditoria", "Re-audit result")}</Label><Textarea rows={2} value={d.reauditResult} onChange={(e) => set({ reauditResult: e.target.value })} placeholder={pick("Ex: 18 de 21 falhas fechadas; 3 aceites com justificação (compatibilidade OT)", "e.g. 18 of 21 failures closed; 3 accepted with justification (OT compatibility)")} /></div>
          </div>
        </div>
      )}
      generatePdf={async (d, title) => {
        const tr = (value: string) => (lang === "fr" ? translateAnyToFr(value, true) : value);
        const doc = renderReportPdf({
          title,
          subtitle: tr("CIS Benchmark Audit"),
          legalLine: tr("CIS Benchmarks (Level 1/2) · CIS-CAT Pro / Lynis / OpenSCAP · ISO/IEC 27001:2022 Annex A mapping"),
          org: d.system, author: d.auditor,
          accent: [16, 185, 129],
          sections: [
            { heading: tr("1. Identification"), fields: [
              { label: tr("Audited system"), value: d.system },
              { label: tr("Tool + version"), value: d.tool },
              { label: tr("Date"), value: d.auditDate },
            ]},
            { heading: tr("2. CIS checks"), table: {
              headers: [tr("CIS ID"), tr("Title"), tr("Current"), tr("Expected"), "ISO 27001", tr("Priority")],
              widths: [0.7, 1.8, 0.8, 0.8, 0.9, 0.8],
              rows: d.checks.map((c) => [c.cisId, c.title, c.current, c.expected, c.isoControl, c.priority]),
            }},
            { heading: tr("3. Remediation actions"), body: d.actions },
            { heading: tr("4. Re-audit"), fields: [
              { label: tr("Re-audit date"), value: d.reauditDate },
              { label: tr("Score before"), value: d.scoreBefore },
              { label: tr("Score after"), value: d.scoreAfter },
            ], body: d.reauditResult },
          ],
        });
        doc.save(`cis-benchmark-audit-${Date.now()}.pdf`);
      }}
    />
  );
}
