import { Link } from "react-router-dom";
import { Settings2, Wrench, BookOpen, FileText, GraduationCap, ClipboardList, ArrowRight, Gauge, BarChart3, LineChart } from "lucide-react";
import { ItsmShell } from "./ItsmLayout";
import { useLang } from "@/contexts/LanguageContext";

type Card = {
  to: string;
  icon: typeof Settings2;
  pt: { title: string; metrics: string; desc: string };
  en: { title: string; metrics: string; desc: string };
  tools: string[];
};

const CARDS: Card[] = [
  {
    to: "/itsm",
    icon: Wrench,
    tools: ["GLPI", "Znuny", "iTop", "Zammad", "OpenProject", "Snipe-IT"],
    pt: { title: "Ferramentas Open-Source", metrics: "12 ferramentas · GPL/AGPL · Self-hosted", desc: "Service Desk, CMDB, Asset Management, Project Management — todas open-source e produtivas." },
    en: { title: "Open-Source Tools",       metrics: "12 tools · GPL/AGPL · Self-hosted",        desc: "Service Desk, CMDB, Asset Management, Project Management — all open-source and production-ready." },
  },
  {
    to: "/itsm-center/iso20000",
    icon: BookOpen,
    tools: ["ISO/IEC 20000-1:2018"],
    pt: { title: "ISO/IEC 20000", metrics: "Norma internacional · SMS · 9 cláusulas", desc: "Sistema de Gestão de Serviços (SMS) — requisitos para fornecedores de serviços de TI." },
    en: { title: "ISO/IEC 20000", metrics: "International standard · SMS · 9 clauses",  desc: "Service Management System (SMS) — requirements for IT service providers." },
  },
  {
    to: "/itsm-center/itil5",
    icon: BookOpen,
    tools: ["ITIL 5 (PeopleCert 2026)"],
    pt: { title: "ITIL 5", metrics: "Foundation · Service · Transformation", desc: "Framework ITIL 5 para ambientes habilitados por IA, co-criação de valor e Service Value System." },
    en: { title: "ITIL 5", metrics: "Foundation · Service · Transformation", desc: "ITIL 5 framework for AI-enabled environments, value co-creation and Service Value System." },
  },
  {
    to: "/itsm-center/cobit",
    icon: BookOpen,
    tools: ["COBIT 2019"],
    pt: { title: "COBIT 2019", metrics: "5 domínios · 40 objetivos de governança", desc: "Framework de governança e gestão de TI da ISACA — alinhamento estratégico e value delivery." },
    en: { title: "COBIT 2019", metrics: "5 domains · 40 governance objectives",   desc: "ISACA's IT governance and management framework — strategic alignment and value delivery." },
  },
  {
    to: "/itsm-center/fitsm",
    icon: BookOpen,
    tools: ["FitSM-1, FitSM-2"],
    pt: { title: "FitSM", metrics: "Lightweight · 14 processos · Gratuito", desc: "Norma leve e gratuita de gestão de serviços, ideal para PMEs e federações académicas." },
    en: { title: "FitSM", metrics: "Lightweight · 14 processes · Free",      desc: "Lightweight free service management standard, ideal for SMEs and academic federations." },
  },
  {
    to: "/itsm-center/sla-tools",
    icon: Gauge,
    tools: ["NIS2 24/72h", "CVSS→SLA", "MTTD/MTTR", "RTO/RPO"],
    pt: { title: "SLA — Cibersegurança", metrics: "10 utilitários · SOC · IR · NIS2", desc: "Janelas NIS2 24h/72h/1mês, IR por severidade, prazos por CVSS, takedown phishing, MTTD/MTTC/MTTR e RTO/RPO de ransomware." },
    en: { title: "SLA — Cybersecurity",   metrics: "10 utilities · SOC · IR · NIS2",   desc: "NIS2 24h/72h/1m windows, IR by severity, CVSS deadlines, phishing takedown, MTTD/MTTC/MTTR and ransomware RTO/RPO." },
  },
  {
    to: "/itsm-center/kpi-tools",
    icon: BarChart3,
    tools: ["MTTD", "MTTR", "FPR", "ATT&CK", "Phishing"],
    pt: { title: "KPI — Cibersegurança", metrics: "10 indicadores · SOC · VM · Awareness", desc: "MTTD, MTTR, False Positive Rate, alert/incident, patch coverage, vuln aging CVSS, phishing click/report e ATT&CK coverage." },
    en: { title: "KPI — Cybersecurity",   metrics: "10 indicators · SOC · VM · Awareness", desc: "MTTD, MTTR, False Positive Rate, alert/incident, patch coverage, CVSS vuln aging, phishing click/report and ATT&CK coverage." },
  },
  {
    to: "/itsm-center/soc-dashboard",
    icon: LineChart,
    tools: ["Recharts", "MTTD/MTTR", "NIS2", "Patching"],
    pt: { title: "Dashboard SOC (KPIs)", metrics: "12 semanas · 4 gráficos · resumo automático", desc: "MTTD, MTTR, FPR temporais, volume por severidade, conformidade NIS2 e cobertura de patching." },
    en: { title: "SOC Dashboard (KPIs)",   metrics: "12 weeks · 4 charts · auto summary",          desc: "Temporal MTTD, MTTR, FPR, severity volume, NIS2 compliance and patching coverage." },
  },
  {
    to: "/itsm-center/zabbix",
    icon: LineChart,
    tools: ["Zabbix 6.x/7.x", "SNMP", "Agent2", "Proxies"],
    pt: { title: "Zabbix — Monitorização", metrics: "100+ regras · 50+ exemplos · oficial", desc: "Plataforma open-source de monitorização: agentes, triggers, escalation, SLA, mapas e proxies." },
    en: { title: "Zabbix — Monitoring",      metrics: "100+ rules · 50+ examples · official",  desc: "Open-source monitoring platform: agents, triggers, escalation, SLA, maps and proxies." },
  },
  {
    to: "/itsm-center/wazuh",
    icon: LineChart,
    tools: ["Wazuh 4.x", "FIM", "SCA/CIS", "Active Response"],
    pt: { title: "Wazuh — XDR/SIEM", metrics: "100+ regras · 50+ exemplos · VLAN 10", desc: "Agentes, FIM, SCA, deteção de vulnerabilidades, MITRE ATT&CK e Active Response ligado ao SOAR. Separador completo em /wazuh." },
    en: { title: "Wazuh — XDR/SIEM",  metrics: "100+ rules · 50+ examples · VLAN 10",  desc: "Agents, FIM, SCA, vulnerability detection, MITRE ATT&CK and Active Response wired to SOAR. Full section at /wazuh." },
  },
  {
    to: "/itsm-center/grafana",
    icon: LineChart,
    tools: ["Grafana 10/11", "Prometheus", "Loki", "Tempo"],
    pt: { title: "Grafana — Visualização", metrics: "100+ regras · 50+ exemplos · oficial", desc: "Visualização e alerting unificado para métricas, logs e traces (Prometheus, Loki, Tempo)." },
    en: { title: "Grafana — Visualization",  metrics: "100+ rules · 50+ examples · official",  desc: "Unified visualization and alerting for metrics, logs and traces (Prometheus, Loki, Tempo)." },
  },
  {
    to: "/itsm-center/quizzes",
    icon: ClipboardList,
    tools: ["1000+ perguntas", "ISO 20000", "ITIL 5"],
    pt: { title: "Quizzes ITSM", metrics: "40 perguntas / sessão · sem repetição", desc: "Sessões aleatórias com banco de 1000+ perguntas. Cada quiz nunca repete perguntas na mesma sessão." },
    en: { title: "ITSM Quizzes", metrics: "40 questions / session · no repetition", desc: "Random sessions from a 1000+ question pool. Each quiz never repeats questions in the same session." },
  },
  {
    to: "/itsm-center/flashcards",
    icon: GraduationCap,
    tools: ["1000+ cartões", "PT/EN"],
    pt: { title: "Flashcards ITSM", metrics: "1000+ cartões bilingues", desc: "Memorização espaçada de definições e conceitos ITIL/ISO 20000 em PT e EN." },
    en: { title: "ITSM Flashcards", metrics: "1000+ bilingual cards",   desc: "Spaced repetition of ITIL/ISO 20000 definitions and concepts in PT and EN." },
  },
  {
    to: "/reports",
    icon: FileText,
    tools: ["6 templates ITSM"],
    pt: { title: "Relatórios ITSM", metrics: "6 modelos · Incident, Problem, RFC, SLA, Catalogue, CMDB", desc: "Templates editáveis em PT/EN com instruções de preenchimento — exporta em PDF." },
    en: { title: "ITSM Reports",    metrics: "6 templates · Incident, Problem, RFC, SLA, Catalogue, CMDB", desc: "Editable PT/EN templates with filling instructions — export to PDF." },
  },
];

const STATS = [
  { labelPt: "Ferramentas",  labelEn: "Tools",      value: 12 },
  { labelPt: "Frameworks",   labelEn: "Frameworks", value: 4 },
  { labelPt: "Perguntas",    labelEn: "Questions",  value: 2000 },
  { labelPt: "Relatórios",   labelEn: "Reports",    value: 6 },
];

export default function ItsmCenterIndex() {
  const { t, lang, pick, pickAny } = useLang();
  return (
    <ItsmShell>
      <header className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono mb-1">ITSM Center</div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t("Gestão de Serviços de TI", "IT Service Management")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl">
          {t(
            "Centro integrado de ITSM: ferramentas open-source (GLPI, iTop, Zammad), normas (ISO 20000), frameworks (ITIL 5, COBIT, FitSM), quizzes, flashcards e relatórios.",
            "Integrated ITSM hub: open-source tools (GLPI, iTop, Zammad), standards (ISO 20000), frameworks (ITIL 5, COBIT, FitSM), quizzes, flashcards and reports.",
          )}
        </p>
      </header>

      <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {STATS.map((s) => (
          <div key={s.labelEn} className="rounded-xl border border-border/60 bg-card/60 backdrop-blur px-4 py-3 flex flex-col justify-center" style={{ minHeight: 88 }}>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-mono">
              {pick(s.labelPt, s.labelEn)}
            </div>
            <div className="mt-1 text-2xl font-bold font-mono text-cyan-400 tabular-nums">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CARDS.map((c) => {
          const I = c.icon;
          const text = pickAny(c.pt, c.en);
          return (
            <Link
              key={c.to + text.title}
              to={c.to}
              className="group block rounded-xl border border-border/60 bg-card/40 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-colors p-4"
              style={{ minHeight: 220 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="rounded-lg bg-cyan-500/15 p-2 ring-1 ring-cyan-500/30">
                  <I className="h-4 w-4 text-cyan-400" />
                </div>
                <ArrowRight className="h-4 w-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="text-base font-semibold text-foreground mb-1.5">{text.title}</h2>
              <div className="rounded-md border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-1.5 text-[11px] font-mono text-foreground/85 mb-3">
                {text.metrics}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{text.desc}</p>
              <div className="flex flex-wrap gap-1">
                {c.tools.map((tool) => (
                  <span key={tool} className="rounded border border-border/60 bg-secondary/40 px-1.5 py-0.5 text-[10px] text-foreground/80 font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </ItsmShell>
  );
}
