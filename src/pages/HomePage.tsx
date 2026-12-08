import { useLang } from "@/contexts/LanguageContext";
import { Shield, BookOpen, Terminal, Code, Laptop, GraduationCap, Wifi, Search, ClipboardCheck, ArrowRight, Lock, ShieldCheck, Activity, FileText, Settings2, Briefcase, Building2, LayoutGrid, Database, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { ToolFinder } from "@/components/ToolFinder";

const sections = [
  { icon: BookOpen, path: "/legislacao", titlePt: "Legislação", titleEn: "Legislation", descPt: "NIS2, DORA, ISO 27001 e mais", descEn: "NIS2, DORA, ISO 27001 and more", gradient: "from-emerald-500/20 to-teal-500/10" },
  { icon: Shield, path: "/gestao-risco/cyber-risk-assessment", titlePt: "Cyber Risk Assessment", titleEn: "Cyber Risk Assessment", descPt: "Avaliação de risco, matriz 5×5, ALE e quiz", descEn: "Risk assessment, 5×5 matrix, ALE and quiz", gradient: "from-primary/20 to-accent/10" },
  { icon: ShieldCheck, path: "/gestao-risco/cyber-risk-management", titlePt: "Cyber Risk Management", titleEn: "Cyber Risk Management", descPt: "Tratamento, governação e registo de riscos", descEn: "Treatment, governance and risk register", gradient: "from-accent/20 to-primary/10" },
  { icon: Shield, path: "/siem", titlePt: "EDR, XDR, SIEM, SOAR", titleEn: "EDR, XDR, SIEM, SOAR", descPt: "Splunk, Wazuh, CrowdStrike e mais", descEn: "Splunk, Wazuh, CrowdStrike and more", gradient: "from-sky-500/20 to-blue-500/10" },
  { icon: Code, path: "/programacao", titlePt: "Programação", titleEn: "Programming", descPt: "Python, SQL, Rust, Bash e mais", descEn: "Python, SQL, Rust, Bash and more", gradient: "from-violet-500/20 to-purple-500/10" },
  { icon: Terminal, path: "/ferramentas", titlePt: "Ferramentas", titleEn: "Tools", descPt: "Nmap, Wireshark, Burp Suite e mais", descEn: "Nmap, Wireshark, Burp Suite and more", gradient: "from-amber-500/20 to-orange-500/10" },
  { icon: Laptop, path: "/kali-parrot", titlePt: "Kali & Parrot", titleEn: "Kali & Parrot", descPt: "Instalação, ferramentas e uso diário", descEn: "Installation, tools and daily use", gradient: "from-emerald-500/20 to-green-500/10" },
  { icon: Wifi, path: "/redes", titlePt: "Segurança de Redes", titleEn: "Network Security", descPt: "Redes, protocolos e segurança", descEn: "Networks, protocols and security", gradient: "from-cyan-500/20 to-sky-500/10" },
  { icon: Search, path: "/osint", titlePt: "OSINT Ferramentas", titleEn: "OSINT Tools", descPt: "Maltego, Shodan, theHarvester e mais", descEn: "Maltego, Shodan, theHarvester and more", gradient: "from-amber-500/20 to-yellow-500/10" },
  { icon: ClipboardCheck, path: "/grc", titlePt: "GRC Ferramentas", titleEn: "GRC Tools", descPt: "ISO 27001, NIST, RGPD, Risk Register", descEn: "ISO 27001, NIST, GDPR, Risk Register", gradient: "from-violet-500/20 to-indigo-500/10" },
  { icon: GraduationCap, path: "/cursos", titlePt: "Cursos Gratuitos", titleEn: "Free Courses", descPt: "CISCO, Google, Microsoft, CNCS", descEn: "CISCO, Google, Microsoft, CNCS", gradient: "from-emerald-500/20 to-teal-500/10" },
];

export default function HomePage() {
  const { t } = useLang();
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero — fixed min-height to lock LCP */}
      <div className="relative mb-12 md:mb-16" style={{ minHeight: 200 }}>
        <div className="relative flex items-center gap-6 flex-wrap">
          <picture>
            <source srcSet="/cyberprostudent-logo-v3.webp" type="image/webp" />
            <img
              src="/cyberprostudent-logo-v3.png"
              alt="CyberPro Student logo"
              width={160}
              height={160}
              className="h-32 w-32 md:h-40 md:w-40 object-contain shrink-0 drop-shadow-[0_4px_18px_rgba(56,130,255,0.35)]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <div className="flex-1 min-w-[260px]">
            <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 mb-4 w-fit">
              <Lock className="h-3 w-3 text-primary" />
              <span className="text-xs font-medium text-primary">
                {t("Plataforma Educativa", "Educational Platform", "Plateforme Éducative")}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              <span className="text-foreground">Cyber</span>
              <span className="text-gradient-cyber">Pro</span>
              <span className="block text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground mt-1">
                Student
              </span>
            </h1>

            <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
              {t("A tua plataforma de cibersegurança.", "Your cybersecurity platform.", "Ta plateforme de cybersécurité.")}
            </p>
          </div>
        </div>
      </div>

      <ToolFinder />

      {/* Kordelio — moved ABOVE SOC Dashboard */}
      <Link
        to="/kordelio"
        className="group relative block mb-4 overflow-hidden rounded-xl border border-accent/30 bg-gradient-to-br from-accent/10 via-card to-card p-5 md:p-6 card-hover"
        style={{ minHeight: 100 }}
        aria-label={t("Abrir IA Kordelio", "Open AI Kordelio", "Ouvrir IA Kordelio")}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-accent/15 to-transparent" />
        <div className="relative flex items-center gap-4">
          <div className="rounded-lg bg-accent/15 p-3 ring-1 ring-accent/30 shrink-0">
            <img src="/icons/kordelio-helmet-48.webp" alt="" width={24} height={24} className="h-6 w-6" loading="lazy" decoding="async" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-accent font-mono">
                {t("Assistente IA", "AI Assistant", "Assistant IA")}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono">
                <Activity className="h-2.5 w-2.5" /> ONLINE
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-foreground">Kordelio</h2>
            <p className="text-sm text-muted-foreground">
              {t(
                "Assistente de IA especializado em cibersegurança — pergunta sobre EDR, OSINT, GRC e mais.",
                "AI assistant specialized in cybersecurity — ask about EDR, OSINT, GRC and more.",
              )}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-accent group-hover:translate-x-1 transition-transform shrink-0" />
        </div>
      </Link>

      {/* Suricata / Kibana / OpenVAS — between Kordelio and Wazuh row */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4">
        <Link
          to="/suricata"
          className="group relative overflow-hidden rounded-xl border border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Suricata", "Open Suricata", "Ouvrir Suricata")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-rose-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-rose-500/15 p-2.5 ring-1 ring-rose-500/30">
                <Shield className="h-5 w-5 text-rose-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-rose-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-rose-400 font-mono">IDS / IPS</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Suricata</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Instalação, regras ET, EVE JSON, dashboards, checklist e estudo.", "Install, ET rules, EVE JSON, dashboards, checklist and study.", "Installation, règles ET, EVE JSON, tableaux de bord, checklist et étude.")}
            </p>
          </div>
        </Link>
        <Link
          to="/kibana"
          className="group relative overflow-hidden rounded-xl border border-fuchsia-500/30 bg-gradient-to-br from-fuchsia-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Kibana", "Open Kibana", "Ouvrir Kibana")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-fuchsia-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-fuchsia-500/15 p-2.5 ring-1 ring-fuchsia-500/30">
                <Activity className="h-5 w-5 text-fuchsia-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-fuchsia-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-fuchsia-400 font-mono">DASHBOARDS / KQL</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Kibana</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("KQL, Lens, Spaces, alertas, checklist e estudo.", "KQL, Lens, Spaces, alerts, checklist and study.", "KQL, Lens, Spaces, alertes, checklist et étude.")}
            </p>
          </div>
        </Link>
        <Link
          to="/openvas"
          className="group relative overflow-hidden rounded-xl border border-lime-500/30 bg-gradient-to-br from-lime-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir OpenVAS", "Open OpenVAS", "Ouvrir OpenVAS")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-lime-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-lime-500/15 p-2.5 ring-1 ring-lime-500/30">
                <Search className="h-5 w-5 text-lime-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-lime-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-lime-400 font-mono">VULN SCAN</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">OpenVAS</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Alvos, scans, relatórios, configurações, checklist e estudo.", "Targets, scans, reports, configs, checklist and study.", "Cibles, scans, rapports, configurations, checklist et étude.")}
            </p>
          </div>
        </Link>
      </div>

      <Link to="/projetos/cybershield-dfir" className="group flex items-center gap-4 mb-4 rounded-lg border border-primary/30 bg-card p-5 card-hover" aria-label="Abrir CyberShield DFIR">
        <ShieldCheck className="h-6 w-6 shrink-0 text-primary" /><div className="flex-1 min-w-0"><h2 className="font-semibold text-foreground">CyberShield DFIR</h2><p className="text-sm text-muted-foreground">Consola educativa Linux e Windows · regras Sigma, simulador de deteção e triagem DFIR.</p></div><ArrowRight className="h-5 w-5 shrink-0 text-primary" />
      </Link>

      {/* Wazuh / OWASP ZAP / Elastic Stack — 3 columns below Kordelio */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4">
        <Link
          to="/wazuh"
          className="group relative overflow-hidden rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Wazuh", "Open Wazuh", "Ouvrir Wazuh")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-sky-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-sky-500/15 p-2.5 ring-1 ring-sky-500/30">
                <LayoutGrid className="h-5 w-5 text-sky-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-sky-400 font-mono">XDR / SIEM</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Wazuh</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Instalação, agentes, dashboards, regras, checklist e estudo.", "Install, agents, dashboards, rules, checklist and study.", "Installation, agents, tableaux de bord, règles, checklist et étude.")}
            </p>
          </div>
        </Link>

        <Link
          to="/zap"
          className="group relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir OWASP ZAP", "Open OWASP ZAP", "Ouvrir OWASP ZAP")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-amber-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-amber-500/15 p-2.5 ring-1 ring-amber-500/30">
                <Target className="h-5 w-5 text-amber-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-amber-400 font-mono">DAST / WEB</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">OWASP ZAP</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Proxy, scans, regras, checklist e estudo.", "Proxy, scans, rules, checklist and study.", "Proxy, scans, règles, checklist et étude.")}
            </p>
          </div>
        </Link>

        <Link
          to="/elastic"
          className="group relative overflow-hidden rounded-xl border border-teal-500/30 bg-gradient-to-br from-teal-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Elastic Stack", "Open Elastic Stack", "Ouvrir Elastic Stack")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-teal-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-teal-500/15 p-2.5 ring-1 ring-teal-500/30">
                <Database className="h-5 w-5 text-teal-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-teal-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-teal-400 font-mono">SIEM / ELK</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Elastic Stack</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Elasticsearch, Kibana, Fleet, regras de deteção e laboratório.", "Elasticsearch, Kibana, Fleet, detection rules and lab.", "Elasticsearch, Kibana, Fleet, règles de détection et laboratoire.")}
            </p>
          </div>
        </Link>
      </div>

      {/* SOC Dashboard / Junior Edge / Smart Cities — 3 columns */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4">
        <Link
          to="/soc"
          className="group relative overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir SOC Dashboard", "Open SOC Dashboard", "Ouvrir SOC Dashboard")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-emerald-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-emerald-500/15 p-2.5 ring-1 ring-emerald-500/30">
                <Activity className="h-5 w-5 text-emerald-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-mono">{t("Operações", "Operations", "Opérations")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">SOC Dashboard</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Threat intel, ferramentas de investigação, protocolos de defesa e scripts rápidos.", "Threat intel, investigation tools, defense protocols and quick scripts.", "Threat intel, outils d'investigation, protocoles de défense et scripts rapides.")}
            </p>
          </div>
        </Link>

        <Link
          to="/portfolio/junior-edge"
          className="group relative overflow-hidden rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Junior Edge", "Open Junior Edge", "Ouvrir Junior Edge")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-amber-400/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-amber-400/15 p-2.5 ring-1 ring-amber-400/30">
                <Briefcase className="h-5 w-5 text-amber-300" />
              </div>
              <ArrowRight className="h-4 w-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-amber-300 font-mono">{t("Toolkit Estagiário", "Intern Toolkit", "Toolkit Stagiaire")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Junior Edge</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Triage SOC L1, CVSS 3.1, NIST CSF 2.0, análise de phishing e CISA KEV.", "SOC L1 triage, CVSS 3.1, NIST CSF 2.0, phishing analysis and CISA KEV.", "Triage SOC L1, CVSS 3.1, NIST CSF 2.0, analyse phishing et CISA KEV.")}
            </p>
          </div>
        </Link>

        <Link
          to="/portfolio/smart-cities"
          className="group relative overflow-hidden rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Smart Cities", "Open Smart Cities", "Ouvrir Smart Cities")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-cyan-500/15 p-2.5 ring-1 ring-cyan-500/30">
                <Building2 className="h-5 w-5 text-cyan-300" />
              </div>
              <ArrowRight className="h-4 w-4 text-cyan-300 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-cyan-300 font-mono">Smart Cities</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">Smart Cities</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Ferramentas IoT/OT, edge, dados e privacidade para projetos de cidades inteligentes.", "IoT/OT, edge, data and privacy tools for smart-city projects.", "Outils IoT/OT, edge, données et vie privée pour projets de villes intelligentes.")}
            </p>
          </div>
        </Link>
      </div>

      {/* SecOps / GRC / OSINT — 3 columns like the section grid below */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4">
        <Link
          to="/portfolio"
          className="group relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir SecOps Center", "Open SecOps Center", "Ouvrir SecOps Center")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-primary/15 p-2.5 ring-1 ring-primary/30">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-primary font-mono">{t("Projetos", "Projects", "Projets")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">SecOps Center</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Dashboard SOC: EDR/XDR, SIEM, IR Timeline, OSINT, GRC.", "SOC dashboard: EDR/XDR, SIEM, IR Timeline, OSINT, GRC.", "Tableau de bord SOC : EDR/XDR, SIEM, IR Timeline, OSINT, GRC.")}
            </p>
          </div>
        </Link>

        <Link
          to="/grc-center"
          className="group relative overflow-hidden rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir GRC Center", "Open GRC Center", "Ouvrir GRC Center")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-violet-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-violet-500/15 p-2.5 ring-1 ring-violet-500/30">
                <ClipboardCheck className="h-5 w-5 text-violet-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-violet-400 font-mono">{t("Compliance", "Compliance", "Conformité")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">GRC Center</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("ISO 27001, NIST CSF 2.0, RGPD, Risk Register, BIA.", "ISO 27001, NIST CSF 2.0, GDPR, Risk Register, BIA.", "ISO 27001, NIST CSF 2.0, RGPD, Risk Register, BIA.")}
            </p>
          </div>
        </Link>

        <Link
          to="/osint-center"
          className="group relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir OSINT Center", "Open OSINT Center", "Ouvrir OSINT Center")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-amber-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-amber-500/15 p-2.5 ring-1 ring-amber-500/30">
                <Search className="h-5 w-5 text-amber-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-amber-400 font-mono">{t("Reconhecimento", "Reconnaissance", "Reconnaissance")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">OSINT Center</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Domínios, metadados, dorks — fontes públicas, ambiente de laboratório.", "Domains, metadata, dorks — public sources, lab environment.", "Domaines, métadonnées, dorks — sources publiques, environnement de laboratoire.")}
            </p>
          </div>
        </Link>
      </div>

      {/* Reports / ITSM Center / ITSM — 3 columns like SecOps/GRC/OSINT above */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-4">
        <Link
          to="/reports"
          className="group relative overflow-hidden rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Relatórios", "Open Reports", "Ouvrir Rapports")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-sky-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-sky-500/15 p-2.5 ring-1 ring-sky-500/30">
                <FileText className="h-5 w-5 text-sky-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-sky-400 font-mono">{t("Documentação", "Documentation", "Documentation")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">{t("Relatórios", "Reports", "Rapports")}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("DPIA, ISO 27001 SoA, NIS2, BIA, IR, Pentest e mais — exporta em PDF.", "DPIA, ISO 27001 SoA, NIS2, BIA, IR, Pentest and more — export to PDF.", "DPIA, ISO 27001 SoA, NIS2, BIA, IR, Pentest et plus — export PDF.")}
            </p>
          </div>
        </Link>

        <Link
          to="/itsm-center"
          className="group relative overflow-hidden rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir ITSM Center", "Open ITSM Center", "Ouvrir ITSM Center")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-cyan-500/15 p-2.5 ring-1 ring-cyan-500/30">
                <Settings2 className="h-5 w-5 text-cyan-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-mono">ITSM</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">ITSM Center</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("Hub ITSM: ISO 20000, ITIL 5, COBIT, FitSM, quizzes, flashcards e relatórios.", "ITSM hub: ISO 20000, ITIL 5, COBIT, FitSM, quizzes, flashcards and reports.", "Hub ITSM : ISO 20000, ITIL 5, COBIT, FitSM, quiz, flashcards et rapports.")}
            </p>
          </div>
        </Link>

        <Link
          to="/itsm"
          className="group relative overflow-hidden rounded-xl border border-teal-500/30 bg-gradient-to-br from-teal-500/10 via-card to-card p-5 md:p-6 card-hover"
          style={{ minHeight: 168 }}
          aria-label={t("Abrir Ferramentas ITSM", "Open ITSM Tools", "Ouvrir Outils ITSM")}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-teal-500/15 to-transparent" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-lg bg-teal-500/15 p-2.5 ring-1 ring-teal-500/30">
                <Settings2 className="h-5 w-5 text-teal-400" />
              </div>
              <ArrowRight className="h-4 w-4 text-teal-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center gap-2 mb-1.5" style={{ minHeight: 14 }}>
              <span className="text-[10px] uppercase tracking-[0.18em] text-teal-400 font-mono">{t("Serviços de TI", "IT Services", "Services IT")}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-accent font-mono"><Activity className="h-2.5 w-2.5" /> LIVE</span>
            </div>
            <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">{t("ITSM - Gestão de Serviços de TI", "ITSM - IT Service Management", "ITSM - Gestion des Services IT")}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("GLPI, OTRS/Znuny, iTop, Zammad — 12 ferramentas open-source.", "GLPI, OTRS/Znuny, iTop, Zammad — 12 open-source tools.", "GLPI, OTRS/Znuny, iTop, Zammad — 12 outils open-source.")}
            </p>
          </div>
        </Link>
      </div>

      {/* Section Grid — Ferramentas & Referências (3 colunas) */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.path}
            to={s.path}
            className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-5 md:p-6 card-hover"
            style={{ minHeight: 168 }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-lg bg-muted/50 p-2.5 group-hover:bg-primary/10 transition-colors duration-200">
                  <s.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
              </div>
              <h2 className="font-semibold text-foreground mb-1.5 text-[15px]">
                {t(s.titlePt, s.titleEn)}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(s.descPt, s.descEn)}
              </p>
            </div>
          </Link>
        ))}
      </div>



      <p className="text-center text-xs text-muted-foreground pt-6 mt-8 border-t border-border">
        {t(
          "Conteúdo exclusivamente para fins educativos. Em conformidade com os direitos de autor e legislação em vigor.",
          "Content exclusively for educational purposes. In compliance with copyright and applicable legislation.",
        )}
      </p>
    </div>
  );
}
