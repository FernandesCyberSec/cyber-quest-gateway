import { Link } from "react-router-dom";
import { Network, Server, Cpu, Bot, FileText, ArrowRight } from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LiveHeader } from "./components/LiveHeader";
import { LegalNotice } from "./components/LegalNotice";
import { useLang } from "@/contexts/LanguageContext";
import { VLAN_PLAN, HARDWARE } from "./data/homeLab";

const REPORT_LINKS = [
  { to: "/reports/ot-risk-assessment", pt: "Avaliação de Risco OT (IEC 62443-3-2 / 3-3)", en: "OT Risk Assessment (IEC 62443-3-2 / 3-3)" },
  { to: "/reports/cis-benchmark-audit", pt: "Auditoria CIS Benchmark", en: "CIS Benchmark Audit" },
];

const SOAR_TIERS = [
  { risk: { pt: "Risco baixo", en: "Low risk" }, action: { pt: "Ação automática — bloqueio de IP, quarentena de ficheiro, enriquecimento de IOC", en: "Automatic action — IP block, file quarantine, IOC enrichment" }, cls: "border-primary/40 bg-primary/5 text-primary" },
  { risk: { pt: "Risco médio", en: "Medium risk" }, action: { pt: "Ação automática reversível + notificação ao analista com janela de rollback", en: "Reversible automatic action + analyst notification with rollback window" }, cls: "border-warning/40 bg-warning/5 text-warning" },
  { risk: { pt: "Risco alto", en: "High risk" }, action: { pt: "Aprovação humana obrigatória — isolamento de VLAN, corte de rota, shutdown de host OT", en: "Human approval required — VLAN isolation, route cut, OT host shutdown" }, cls: "border-destructive/40 bg-destructive/5 text-destructive" },
];

export default function HomeLabPage() {
  const { t, pick } = useLang();
  return (
    <PortfolioShell>
      <LiveHeader centerName="Home Lab" />
      <PageHeader
        eyebrow={t("Portefólio — Laboratório doméstico", "Portfolio — Home lab")}
        title={t("O Meu Laboratório", "My Lab")}
        description={t(
          "Laboratório real segmentado em 9 VLANs no MikroTik RB5009, com Wazuh, Security Onion, honeypot OT (OpenPLC/Conpot) e motor SOAR em Python.",
          "Real lab segmented into 9 VLANs on a MikroTik RB5009, with Wazuh, Security Onion, an OT honeypot (OpenPLC/Conpot) and a Python SOAR engine.",
        )}
      />

      <div className="grid gap-4">
        <Panel title={t("Topologia — 9 VLANs", "Topology — 9 VLANs")} icon={<Network className="h-4 w-4" />} accent="accent">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr className="text-left border-b border-border/50">
                  <th className="py-2 pr-3">VLAN</th>
                  <th className="py-2 pr-3">{t("Nome", "Name")}</th>
                  <th className="py-2 pr-3">Subnet</th>
                  <th className="py-2">{t("Função", "Role")}</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {VLAN_PLAN.map((v) => (
                  <tr key={v.id} className="border-b border-border/30">
                    <td className="py-2 pr-3 text-accent">{v.id}</td>
                    <td className="py-2 pr-3 text-foreground">{v.name}</td>
                    <td className="py-2 pr-3 text-primary">{v.subnet}</td>
                    <td className="py-2 text-muted-foreground font-sans">{pick(v.purpose.pt, v.purpose.en)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            {t(
              "VLAN 99 (RANGE) só tem saída pelo kill switch WireGuard; VLAN 30 (honeypot) não pode alcançar a VLAN 90 (SECOPS).",
              "VLAN 99 (RANGE) egresses only via the WireGuard kill switch; VLAN 30 (honeypot) cannot reach VLAN 90 (SECOPS).",
            )}
          </p>
        </Panel>

        <Panel title={t("Inventário de hardware", "Hardware inventory")} icon={<Cpu className="h-4 w-4" />}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr className="text-left border-b border-border/50">
                  <th className="py-2 pr-3">{t("Equipamento", "Device")}</th>
                  <th className="py-2 pr-3">{t("Função", "Role")}</th>
                  <th className="py-2">VLAN(s)</th>
                </tr>
              </thead>
              <tbody>
                {HARDWARE.map((h) => (
                  <tr key={h.model} className="border-b border-border/30">
                    <td className="py-2 pr-3 font-mono text-foreground">{h.model}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{pick(h.role.pt, h.role.en)}</td>
                    <td className="py-2 font-mono text-accent">{h.vlans}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="SOAR" icon={<Bot className="h-4 w-4" />} accent="accent">
          <p className="text-sm text-muted-foreground">
            {t(
              "Motor de decisão em Python: os alertas do Wazuh (VLAN 10) são normalizados, classificados por risco e traduzidos em ações executadas via API REST do MikroTik (VLAN 5) — bloqueio de endereços, address-lists dinâmicas e isolamento de VLAN.",
              "Python decision engine: Wazuh alerts (VLAN 10) are normalized, risk-scored and translated into actions executed through the MikroTik REST API (VLAN 5) — address blocking, dynamic address-lists and VLAN isolation.",
            )}
          </p>
          <pre className="mt-3 overflow-x-auto rounded-md border border-border/60 bg-background/70 p-3 font-mono text-[11px] text-foreground/85">
{`Wazuh alert  ->  normalize()  ->  score_risk()  ->  decide()  ->  MikroTik REST API
                                            |
                                            +-- tier alto: fila de aprovação humana`}
          </pre>

          <div className="mt-3 space-y-2">
            {SOAR_TIERS.map((tier) => (
              <div key={tier.risk.en} className={`rounded-md border px-3 py-2 text-[12px] ${tier.cls}`}>
                <span className="font-mono font-semibold">{pick(tier.risk.pt, tier.risk.en)}</span>
                <span className="text-foreground/80"> — {pick(tier.action.pt, tier.action.en)}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-[11px] text-destructive">
            {t(
              "Risco: injeção de prompt — conteúdo controlado pelo atacante (logs, nomes de ficheiros, user-agents) pode manipular o motor de decisão. Mitigação: tiers de autonomia (risco baixo = automático, risco alto = aprovação humana), allowlist estrita de ações, limite de caracteres por campo e tratamento de todo o texto de alerta como dados não confiáveis.",
              "Risk: prompt injection — attacker-controlled content (logs, filenames, user-agents) can manipulate the decision engine. Mitigation: autonomy tiers (low risk = automatic, high risk = human approval), strict action allowlist, per-field character limits and treating all alert text as untrusted data.",
            )}
          </div>
        </Panel>

        <Panel title={t("Relatórios do laboratório", "Lab reports")} icon={<FileText className="h-4 w-4" />}>
          <div className="grid gap-2 md:grid-cols-2">
            {REPORT_LINKS.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="group flex items-center justify-between gap-2 rounded-md border border-border/60 bg-card/40 px-3 py-2.5 text-sm transition hover:border-primary/50"
              >
                <span className="text-foreground">{pick(r.pt, r.en)}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </Panel>

        <Panel title={t("Notas de operação", "Operating notes")} icon={<Server className="h-4 w-4" />}>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>{t("Backups 3-2-1 no TrueNAS SCALE (VLAN 40) com snapshots imutáveis para evidência forense.", "3-2-1 backups on TrueNAS SCALE (VLAN 40) with immutable snapshots for forensic evidence.")}</li>
            <li>{t("Security Onion (VLAN 98) recebe espelho de tráfego das VLANs 15, 30 e 99 para NSM/IDS.", "Security Onion (VLAN 98) receives mirrored traffic from VLANs 15, 30 and 99 for NSM/IDS.")}</li>
            <li>{t("Todos os testes ofensivos ficam contidos na VLAN 99 (RANGE), sem rota para VLANs de produção.", "All offensive testing stays contained in VLAN 99 (RANGE), with no route to production VLANs.")}</li>
          </ul>
        </Panel>
      </div>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
