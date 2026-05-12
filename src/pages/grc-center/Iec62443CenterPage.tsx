import { lazy, Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { GrcShell } from "./GrcLayout";
import { PageHeader, Panel } from "../portfolio/components/Panel";
import { LiveHeader } from "../portfolio/components/LiveHeader";
import { LegalNotice } from "../portfolio/components/LegalNotice";
import { RemediationDialog } from "@/components/RemediationDialog";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const NistRadar = lazy(() => import("./charts/NistRadar"));

const FRS = [
  { code: "FR1", pt: "IAC — Identificação & Autenticação", en: "IAC — Identification & Authentication", status: "ok" },
  { code: "FR2", pt: "UC — Use Control", en: "UC — Use Control", status: "warn" },
  { code: "FR3", pt: "SI — System Integrity", en: "SI — System Integrity", status: "ok" },
  { code: "FR4", pt: "DC — Data Confidentiality", en: "DC — Data Confidentiality", status: "warn" },
  { code: "FR5", pt: "RDF — Restricted Data Flow", en: "RDF — Restricted Data Flow", status: "fail" },
  { code: "FR6", pt: "TRE — Timely Response to Events", en: "TRE — Timely Response to Events", status: "warn" },
  { code: "FR7", pt: "RA — Resource Availability", en: "RA — Resource Availability", status: "ok" },
];
const ICON: Record<string, string> = { ok: "✅", warn: "⚠️", fail: "❌" };

const PARTS = [
  { code: "1-1", pt: "Terminologia & conceitos", en: "Terminology & concepts" },
  { code: "2-1", pt: "CSMS — Asset Owner", en: "CSMS — Asset Owner" },
  { code: "2-3", pt: "Patch management IACS", en: "IACS patch management" },
  { code: "2-4", pt: "Service Providers", en: "Service Providers" },
  { code: "3-2", pt: "Risk Assessment · Zonas/Conduits", en: "Risk Assessment · Zones/Conduits" },
  { code: "3-3", pt: "System Requirements (SR/RE)", en: "System Requirements (SR/RE)" },
  { code: "4-1", pt: "Secure Development Lifecycle", en: "Secure Development Lifecycle" },
  { code: "4-2", pt: "Component Requirements (CR)", en: "Component Requirements (CR)" },
];

export default function Iec62443CenterPage() {
  const { t, pick } = useLang();
  return (
    <GrcShell>
      <LiveHeader centerName="ISA/IEC 62443 — IACS Cybersecurity" />
      <PageHeader
        eyebrow="ISA/IEC 62443"
        title={t("ISA/IEC 62443 — Cibersegurança em IACS", "ISA/IEC 62443 — IACS Cybersecurity")}
        description={t(
          "Avaliação por Foundational Requirements (FR1–FR7) e Security Levels (SL 0–4) — Asset Owner, System Integrator e Vendor.",
          "Foundational Requirements (FR1–FR7) and Security Levels (SL 0–4) assessment — Asset Owner, System Integrator and Vendor.",
        )}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={t("Maturidade FR (radar)", "FR maturity (radar)")} className="md:col-span-1" accent="accent">
          <div style={{ height: 220 }}>
            <Suspense fallback={<div className="h-full w-full animate-pulse rounded-md bg-muted/30" />}>
              <NistRadar />
            </Suspense>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground font-mono">{t("Mock — calibra com gap analysis ZCR (3-2).", "Mock — calibrate via ZCR gap analysis (3-2).")}</p>
        </Panel>

        <Panel title={t("Foundational Requirements", "Foundational Requirements")} icon={<ShieldCheck className="h-4 w-4" />} className="md:col-span-2" accent="accent">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[12px]" style={{ minHeight: 220 }}>
            {FRS.map((f) => (
              <li key={f.code} className="flex items-center justify-between border-b border-border/30 pb-1">
                <span><span className="text-violet-300">{f.code}</span> · {pick(f.pt, f.en)}</span>
                <span>{ICON[f.status]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">FR5 (RDF) → {t("Remediar", "Remediate")}</Button>}
              toolName="62443 · FR5 RDF"
              actionPt="Implementar segmentação por zonas/conduits e firewall industrial"
              actionEn="Implement zone/conduit segmentation and industrial firewall"
              command="iec62443-toolkit zcr --segment --plan 60d"
              simulatedOutput={["[+] gap: zona Level-2 sem conduit dedicado", "[ok] action plan: 60 dias · owner: OT Engineer"]}
              references={["IEC 62443-3-2 ZCR-1", "IEC 62443-3-3 SR 5.x"]}
            />
            <RemediationDialog
              trigger={<Button size="sm" variant="outline" className="font-mono text-[11px]">FR6 (TRE) → {t("Remediar", "Remediate")}</Button>}
              toolName="62443 · FR6 TRE"
              actionPt="Ativar SIEM/IDS OT (Claroty/Nozomi) com playbooks de resposta"
              actionEn="Enable OT SIEM/IDS (Claroty/Nozomi) with response playbooks"
              command="iec62443-toolkit tre --siem ot --playbook 30d"
              simulatedOutput={["[+] gap: monitorização passiva ausente", "[ok] action plan: 30 dias · owner: SOC OT"]}
              references={["IEC 62443-3-3 SR 6.x", "ENISA Good Practices for OT"]}
            />
          </div>
        </Panel>
      </div>

      <Panel title={t("Mapa da família 62443", "62443 family map")} className="mt-4" accent="accent">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-[12px]">
          {PARTS.map((p) => (
            <div key={p.code} className="rounded-md border border-violet-500/20 bg-violet-500/5 px-2.5 py-2">
              <div className="text-violet-300">Part {p.code}</div>
              <div className="text-foreground/85">{pick(p.pt, p.en)}</div>
            </div>
          ))}
        </div>
      </Panel>

      <LegalNotice variant="grc" />
    </GrcShell>
  );
}
