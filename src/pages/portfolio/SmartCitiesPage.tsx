import { useMemo, useState } from "react";
import {
  Building2, Cpu, Network, ShieldCheck, Database, MapPin, ExternalLink, Search,
  Radio, Lock, Activity, FileSearch, Globe2, Cloud, Eye, Layers, Gauge, Siren,
  Workflow, Wifi, Bot, ScrollText, ClipboardCheck,
} from "lucide-react";
import { PageHeader, Panel } from "./components/Panel";
import { PortfolioShell } from "./PortfolioLayout";
import { LegalNotice } from "./components/LegalNotice";
import { SmartCitiesAuditTools } from "./components/SmartCitiesAuditTools";
import { useLang } from "@/contexts/LanguageContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { LucideIcon } from "lucide-react";

/* =========================================================================
   Smart Cities — Intern Toolkit (Orientador-Grade)
   20 ferramentas/funções imprescindíveis para um estagiário CET-5 em
   projetos de Smart Cities (IoT/OT, redes urbanas, dados, GRC e privacidade).
   100% educativo, fontes públicas/open-source. Sem PII.
   ========================================================================= */

type Tool = {
  id: string;
  name: string;
  icon: LucideIcon;
  category: "iot" | "net" | "data" | "grc";
  ptWhat: string; enWhat: string;
  ptWhy: string; enWhy: string;
  example?: string;
  url: string;
  tags: string[];
};

const TOOLS: Tool[] = [
  // ---------- IoT / OT (5) ----------
  {
    id: "shodan-ics", name: "Shodan ICS Dorks", icon: Search, category: "iot",
    ptWhat: "Inventaria dispositivos urbanos expostos (semáforos, PLCs, câmaras, parquímetros, EV chargers).",
    enWhat: "Inventories exposed urban devices (traffic lights, PLCs, cameras, parking meters, EV chargers).",
    ptWhy: "Permite ao estagiário descobrir, em minutos, ativos da cidade publicados sem querer na Internet — base de qualquer projeto de hardening.",
    enWhy: "Lets the intern discover, in minutes, city assets accidentally exposed on the Internet — foundation of any hardening project.",
    example: 'country:"PT" port:502 product:"Modicon" — // Modbus PLCs',
    url: "https://www.shodan.io/search/filters",
    tags: ["ICS", "Modbus", "BACnet"],
  },
  {
    id: "censys-ot", name: "Censys ASM (OT view)", icon: Globe2, category: "iot",
    ptWhat: "Mapeia superfície de ataque OT/IoT por organização (operadora de mobilidade, águas, energia).",
    enWhat: "Maps OT/IoT attack surface per organization (mobility, water, energy operator).",
    ptWhy: "Excelente para o relatório inicial de exposição num projeto Smart City, com evidências defensáveis.",
    enWhy: "Great for the initial exposure report in a Smart City project, with defensible evidence.",
    url: "https://search.censys.io/",
    tags: ["ASM", "Discovery"],
  },
  {
    id: "nmap-ics", name: "Nmap NSE — ICS scripts", icon: Cpu, category: "iot",
    ptWhat: "Scripts NSE específicos para Modbus, S7, BACnet, EtherNet/IP e DNP3 (modo passivo/seguro em OT).",
    enWhat: "NSE scripts for Modbus, S7, BACnet, EtherNet/IP and DNP3 (passive/safe mode in OT).",
    ptWhy: "Demonstra que o estagiário sabe que NUNCA se faz scan agressivo a OT — usa --script safe e timing T1.",
    enWhy: "Shows the intern knows you NEVER aggressive-scan OT — uses --script safe and timing T1.",
    example: "nmap -sT -Pn --script modbus-discover -p 502 --script-args='modbus-discover.aggressive=false' 10.10.0.0/24",
    url: "https://nmap.org/nsedoc/categories/discovery.html",
    tags: ["Modbus", "S7", "BACnet"],
  },
  {
    id: "wireshark-iot", name: "Wireshark dissectors IoT/OT", icon: Activity, category: "iot",
    ptWhat: "Dissectors nativos para MQTT, CoAP, LoRaWAN, Zigbee, Modbus/TCP, Profinet e DLMS/COSEM.",
    enWhat: "Native dissectors for MQTT, CoAP, LoRaWAN, Zigbee, Modbus/TCP, Profinet and DLMS/COSEM.",
    ptWhy: "Permite validar telemetria de sensores urbanos e identificar tráfego em claro (chave do hardening).",
    enWhy: "Lets you validate urban sensor telemetry and identify cleartext traffic (key to hardening).",
    example: "tshark -i eth0 -Y 'mqtt.msgtype == 3' -T fields -e mqtt.topic -e mqtt.msg",
    url: "https://wiki.wireshark.org/IoT",
    tags: ["MQTT", "CoAP", "LoRaWAN"],
  },
  {
    id: "iec62443", name: "IEC 62443 (Zones & Conduits)", icon: Layers, category: "iot",
    ptWhat: "Framework internacional para segurança de sistemas industriais e cidades inteligentes.",
    enWhat: "International framework for security of industrial systems and smart cities.",
    ptWhy: "É a referência que a Siemens/Inetum usam em RFP de Smart City — saber falar SL-T 1–4 e Zones/Conduits é diferenciador.",
    enWhy: "The reference Siemens/Inetum use in Smart City RFPs — speaking SL-T 1–4 and Zones/Conduits is a differentiator.",
    url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards",
    tags: ["OT", "ISA/IEC"],
  },

  // ---------- Network & Edge (5) ----------
  {
    id: "zeek", name: "Zeek (Bro)", icon: Network, category: "net",
    ptWhat: "Sensor passivo de rede que produz logs ricos (conn, dns, http, ssl, x509, weird).",
    enWhat: "Passive network sensor producing rich logs (conn, dns, http, ssl, x509, weird).",
    ptWhy: "Ideal para uplinks de barramentos urbanos onde não se pode injetar tráfego — só observar.",
    enWhy: "Perfect for urban uplinks where you can't inject traffic — only observe.",
    example: "zeek -i eth1 local",
    url: "https://zeek.org/",
    tags: ["NDR", "Passive"],
  },
  {
    id: "suricata-iot", name: "Suricata + ET IoT/SCADA", icon: Siren, category: "net",
    ptWhat: "IDS/IPS com regras Emerging Threats específicas para SCADA, Modbus, DNP3 e botnets IoT (Mirai).",
    enWhat: "IDS/IPS with Emerging Threats rules for SCADA, Modbus, DNP3 and IoT botnets (Mirai).",
    ptWhy: "Detecção out-of-the-box para os ataques mais comuns contra infraestrutura urbana.",
    enWhy: "Out-of-the-box detection for the most common attacks against urban infrastructure.",
    example: "suricata -c /etc/suricata/suricata.yaml -i eth0 -S /etc/suricata/rules/scada.rules",
    url: "https://rules.emergingthreats.net/",
    tags: ["IDS", "SCADA"],
  },
  {
    id: "mosquitto", name: "Mosquitto MQTT hardening", icon: Radio, category: "net",
    ptWhat: "Broker MQTT — configuração TLS mútuo, ACL por tópico e autenticação por certificado para sensores.",
    enWhat: "MQTT broker — mTLS, per-topic ACL and certificate-based auth for sensors.",
    ptWhy: "MQTT é a espinha dorsal de quase toda Smart City; saber endurecê-lo é estagiário-de-elite.",
    enWhy: "MQTT is the backbone of almost every Smart City; hardening it is elite-intern level.",
    example: "listener 8883\ncafile /etc/mosquitto/ca.crt\nrequire_certificate true\nuse_identity_as_username true",
    url: "https://mosquitto.org/documentation/authentication-methods/",
    tags: ["MQTT", "TLS"],
  },
  {
    id: "lorawan-sec", name: "LoRaWAN Security (ChirpStack)", icon: Wifi, category: "net",
    ptWhat: "Stack open-source para gerir gateways LoRa — rotação de AppKey, Join Server, ADR e frame counters.",
    enWhat: "Open-source stack to manage LoRa gateways — AppKey rotation, Join Server, ADR and frame counters.",
    ptWhy: "Sensores de qualidade do ar, parqueamento e iluminação usam LoRaWAN — chaves comprometidas = cidade comprometida.",
    enWhy: "Air-quality, parking and lighting sensors use LoRaWAN — compromised keys = compromised city.",
    url: "https://www.chirpstack.io/",
    tags: ["LoRaWAN", "LPWAN"],
  },
  {
    id: "edge-hardening", name: "Edge Gateway Hardening (CIS)", icon: Lock, category: "net",
    ptWhat: "Aplicar CIS Benchmarks a gateways edge (Debian/Ubuntu, Docker), com auditoria via Lynis e Trivy.",
    enWhat: "Apply CIS Benchmarks to edge gateways (Debian/Ubuntu, Docker), audited via Lynis and Trivy.",
    ptWhy: "Os edge gateways são alvo nº1 (instalados em postes, armários de rua) — hardening é mandatório.",
    enWhy: "Edge gateways are target #1 (mounted on poles, street cabinets) — hardening is mandatory.",
    example: "lynis audit system --quick && trivy fs --severity HIGH,CRITICAL /opt/edge",
    url: "https://www.cisecurity.org/cis-benchmarks",
    tags: ["CIS", "Edge"],
  },

  // ---------- Data & Cloud (5) ----------
  {
    id: "kafka-sec", name: "Apache Kafka (SASL/mTLS + ACLs)", icon: Workflow, category: "data",
    ptWhat: "Bus de eventos para telemetria urbana — autenticação SASL/SCRAM ou mTLS + ACLs por tópico.",
    enWhat: "Event bus for urban telemetry — SASL/SCRAM or mTLS auth + per-topic ACLs.",
    ptWhy: "Sem ACLs, qualquer micro-serviço lê dados de tráfego, câmaras e contadores — isolamento por domínio é crítico.",
    enWhy: "Without ACLs, any microservice reads traffic, camera and meter data — domain isolation is critical.",
    example: "kafka-acls --bootstrap-server :9092 --add --allow-principal User:traffic --topic city.traffic --operation Read",
    url: "https://kafka.apache.org/documentation/#security",
    tags: ["Kafka", "Streaming"],
  },
  {
    id: "fiware", name: "FIWARE NGSI-LD (Orion-LD)", icon: Cloud, category: "data",
    ptWhat: "Standard europeu para context brokers de Smart Cities (ETSI ISG CIM).",
    enWhat: "European standard for Smart City context brokers (ETSI ISG CIM).",
    ptWhy: "Lisboa, Porto, Santander e Valencia usam FIWARE — falar NGSI-LD impressiona qualquer orientador.",
    enWhy: "Lisbon, Porto, Santander and Valencia use FIWARE — speaking NGSI-LD impresses any mentor.",
    url: "https://fiware-orion.readthedocs.io/",
    tags: ["FIWARE", "NGSI-LD"],
  },
  {
    id: "opencti", name: "OpenCTI + Smart City CTI", icon: Eye, category: "data",
    ptWhat: "Plataforma CTI para correlacionar IoCs específicos de OT/Smart City (CISA ICS-CERT, Dragos, MITRE ATT&CK for ICS).",
    enWhat: "CTI platform to correlate OT/Smart City IoCs (CISA ICS-CERT, Dragos, MITRE ATT&CK for ICS).",
    ptWhy: "Mostra ao orientador que o estagiário consome inteligência sectorial, não apenas IT genérica.",
    enWhy: "Shows the mentor the intern consumes sector intel, not just generic IT.",
    url: "https://www.opencti.io/",
    tags: ["CTI", "ATT&CK ICS"],
  },
  {
    id: "grafana-city", name: "Grafana + Prometheus (city KPIs)", icon: Gauge, category: "data",
    ptWhat: "Dashboards de saúde de sensores, latência de gateways, uptime de Mosquitto/Kafka, alertas via Alertmanager.",
    enWhat: "Dashboards for sensor health, gateway latency, Mosquitto/Kafka uptime, alerts via Alertmanager.",
    ptWhy: "Operações de cidade são 24/7 — sem observability, não há SLA defensável.",
    enWhy: "City ops are 24/7 — no observability, no defensible SLA.",
    url: "https://grafana.com/grafana/dashboards/?dataSource=prometheus&search=iot",
    tags: ["Observability"],
  },
  {
    id: "minio-immutable", name: "MinIO Object Lock (evidence)", icon: Database, category: "data",
    ptWhat: "Storage S3-compat com WORM/Object-Lock para guardar imagens CCTV e logs com integridade legal.",
    enWhat: "S3-compatible storage with WORM/Object-Lock to keep CCTV footage and logs with legal integrity.",
    ptWhy: "Câmaras municipais e LPRs geram prova judicial — imutabilidade é exigência GDPR e Lei 109/2009.",
    enWhy: "Municipal cameras and LPRs generate court evidence — immutability is required by GDPR and Law 109/2009.",
    url: "https://min.io/docs/minio/linux/administration/object-management/object-retention.html",
    tags: ["WORM", "S3"],
  },

  // ---------- GRC, Privacy & Frameworks (5) ----------
  {
    id: "enisa-sc", name: "ENISA Smart Cities Guidelines", icon: ScrollText, category: "grc",
    ptWhat: "Boas práticas oficiais da ENISA para mobilidade inteligente, IoT em cidades e procurement seguro.",
    enWhat: "Official ENISA best practices for smart mobility, urban IoT and secure procurement.",
    ptWhy: "Em concursos públicos europeus, citar ENISA dá pontos imediatos.",
    enWhy: "In European public tenders, citing ENISA scores immediate points.",
    url: "https://www.enisa.europa.eu/topics/critical-information-infrastructures-and-services/smart-infrastructures",
    tags: ["ENISA", "EU"],
  },
  {
    id: "dpia-sensors", name: "DPIA / AIPD para Sensores", icon: FileSearch, category: "grc",
    ptWhat: "Avaliação de impacto sobre proteção de dados (RGPD Art. 35) específica para câmaras, LPR, Wi-Fi tracking, contadores.",
    enWhat: "Data Protection Impact Assessment (GDPR Art. 35) for cameras, LPR, Wi-Fi tracking, smart meters.",
    ptWhy: "Sem DPIA aprovado pela CNPD/EDPB, o projeto não arranca legalmente em Portugal/UE.",
    enWhy: "Without a DPIA approved by CNPD/EDPB, the project can't legally launch in Portugal/EU.",
    url: "https://www.cnpd.pt/organizacoes/avaliacao-de-impacto/",
    tags: ["RGPD", "Art. 35"],
  },
  {
    id: "iso27701", name: "ISO/IEC 27701 (PIMS)", icon: ShieldCheck, category: "grc",
    ptWhat: "Sistema de Gestão da Privacidade da Informação — extensão do ISO 27001 para tratar dados pessoais.",
    enWhat: "Privacy Information Management System — ISO 27001 extension for personal data.",
    ptWhy: "Smart Cities tratam dados de cidadãos em massa; PIMS é o que separa um projeto sério de um piloto.",
    enWhy: "Smart Cities process citizen data at scale; PIMS separates a serious project from a pilot.",
    url: "https://www.iso.org/standard/71670.html",
    tags: ["ISO 27701", "PIMS"],
  },
  {
    id: "nis2-essential", name: "NIS2 — Setores Essenciais (Águas, Energia, Transportes)", icon: Building2, category: "grc",
    ptWhat: "Diretiva (UE) 2022/2555 transposta pela Lei 49/2024 — obrigações para entidades essenciais e importantes.",
    enWhat: "Directive (EU) 2022/2555 transposed by Law 49/2024 — duties for essential and important entities.",
    ptWhy: "Câmaras municipais que operam infraestruturas críticas estão abrangidas — saber prazos de notificação (24h/72h/1mês) é obrigatório.",
    enWhy: "Municipalities running critical infrastructure are covered — knowing notification windows (24h/72h/1m) is mandatory.",
    url: "https://www.cncs.gov.pt/pt/diretiva-nis-2/",
    tags: ["NIS2", "CNCS"],
  },
  {
    id: "attack-ics", name: "MITRE ATT&CK for ICS", icon: Bot, category: "grc",
    ptWhat: "Matriz de TTPs específicos para sistemas industriais — referência mundial para deteção e Threat Hunting OT.",
    enWhat: "TTP matrix specific to industrial systems — world reference for detection and OT threat hunting.",
    ptWhy: "Mapear deteções (Suricata/Zeek) a técnicas ATT&CK ICS dá maturidade D5 a um SOC municipal.",
    enWhy: "Mapping detections (Suricata/Zeek) to ATT&CK ICS techniques gives a municipal SOC D5 maturity.",
    url: "https://attack.mitre.org/matrices/ics/",
    tags: ["ATT&CK", "OT"],
  },
];

const CATEGORIES = [
  { id: "iot",   ptLabel: "IoT & OT",            enLabel: "IoT & OT",            icon: Cpu },
  { id: "net",   ptLabel: "Rede & Edge",         enLabel: "Network & Edge",      icon: Network },
  { id: "data",  ptLabel: "Dados & Cloud",       enLabel: "Data & Cloud",        icon: Database },
  { id: "grc",   ptLabel: "GRC & Privacidade",   enLabel: "GRC & Privacy",       icon: ShieldCheck },
] as const;

function ToolCard({ tool }: { tool: Tool }) {
  const { pick } = useLang();
  const Icon = tool.icon;
  return (
    <article className="rounded-xl border border-border/60 bg-card/60 p-4 hover:border-primary/40 transition-colors">
      <header className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="rounded-md bg-primary/10 p-1.5 ring-1 ring-primary/20 shrink-0">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <h3 className="text-sm font-semibold truncate">{tool.name}</h3>
        </div>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-primary inline-flex items-center gap-1 hover:underline shrink-0"
          aria-label={`Open ${tool.name} reference`}
        >
          docs <ExternalLink className="h-3 w-3" />
        </a>
      </header>
      <p className="text-xs text-foreground/90 mb-2">{pick(tool.ptWhat, tool.enWhat)}</p>
      <p className="text-[11px] text-muted-foreground italic mb-2">
        <span className="not-italic font-semibold text-foreground/80">{pick("Porquê: ", "Why: ")}</span>
        {pick(tool.ptWhy, tool.enWhy)}
      </p>
      {tool.example && (
        <pre className="rounded-md border border-border/60 bg-background/80 p-2 text-[11px] font-mono text-foreground/90 overflow-x-auto whitespace-pre-wrap"><code>{tool.example}</code></pre>
      )}
      <div className="mt-2 flex flex-wrap gap-1">
        {tool.tags.map((t) => (
          <Badge key={t} variant="outline" className="text-[9px] font-mono uppercase tracking-wider">{t}</Badge>
        ))}
      </div>
    </article>
  );
}

export default function SmartCitiesPage() {
  const { t, pick } = useLang();
  const [tab, setTab] = useState<"all" | (typeof CATEGORIES)[number]["id"]>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return TOOLS.filter((t2) => (tab === "all" || t2.category === tab))
      .filter((t2) => {
        if (!term) return true;
        return [t2.name, t2.ptWhat, t2.enWhat, ...t2.tags].join(" ").toLowerCase().includes(term);
      });
  }, [tab, q]);

  return (
    <PortfolioShell>
      <PageHeader
        eyebrow={t("Smart Cities", "Smart Cities")}
        title={t(
          "Smart Cities — Ferramentas para o Estagiário",
          "Smart Cities — Intern Toolkit",
        )}
        description={t(
          "Conjunto de utilitários e referências para o dia-a-dia em projetos de mobilidade, energia, águas, iluminação, vídeo urbano e sensores ambientais. Catálogo de tecnologias e ferramentas interativas de auditoria.",
          "Utilities and references for day-to-day work on mobility, energy, water, lighting, urban video and environmental sensor projects. Technology catalog and interactive audit tools.",
        )}
      />

      <Tabs defaultValue="catalog" className="w-full">
        <TabsList className="grid grid-cols-2 gap-1 h-auto mb-3">
          <TabsTrigger value="catalog" className="text-xs gap-1"><Building2 className="h-3.5 w-3.5" />{t("Catálogo de tecnologias", "Technology catalog")}</TabsTrigger>
          <TabsTrigger value="audit" className="text-xs gap-1"><ClipboardCheck className="h-3.5 w-3.5" />{t("Ferramentas de Auditoria", "Audit Tools")}</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <div className="mb-4 grid gap-3 md:grid-cols-[1fr_auto] items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("Filtrar por nome, tag ou descrição…", "Filter by name, tag or description…")}
                className="w-full rounded-xl border border-border/60 bg-card/70 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                aria-label={t("Filtrar ferramentas", "Filter tools")}
              />
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              {filtered.length}/{TOOLS.length} {t("ferramentas", "tools")}
            </span>
          </div>

          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="w-full">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1 h-auto">
              <TabsTrigger value="all" className="text-xs gap-1"><MapPin className="h-3.5 w-3.5" />{t("Tudo", "All")}</TabsTrigger>
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                return (
                  <TabsTrigger key={c.id} value={c.id} className="text-xs gap-1">
                    <Icon className="h-3.5 w-3.5" />{pick(c.ptLabel, c.enLabel)}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            <TabsContent value={tab} className="mt-4">
              <Panel
                title={t("Catálogo curado", "Curated catalog")}
                icon={<Building2 className="h-4 w-4" />}
                accent="primary"
              >
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((t2) => <ToolCard key={t2.id} tool={t2} />)}
                  {filtered.length === 0 && (
                    <p className="text-sm text-muted-foreground col-span-full text-center py-6">
                      {t("Sem resultados para esse filtro.", "No results for this filter.")}
                    </p>
                  )}
                </div>
              </Panel>
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="audit" className="mt-2">
          <Panel
            title={t("Ferramentas Interativas de Auditoria", "Interactive Audit Tools")}
            icon={<ClipboardCheck className="h-4 w-4" />}
            accent="accent"
          >
            <SmartCitiesAuditTools />
          </Panel>
        </TabsContent>
      </Tabs>

      <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-foreground/90">
        {t(
          "Conteúdo educativo. Toda a operação contra ativos OT/IoT requer autorização escrita do município/operador e janela de manutenção acordada — Lei 109/2009 e Diretiva NIS2 aplicam-se.",
          "Educational content. Any operation against OT/IoT assets requires written authorization from the municipality/operator and an agreed maintenance window — Portuguese Law 109/2009 and NIS2 Directive apply.",
        )}
      </div>

      <LegalNotice variant="secops" />
    </PortfolioShell>
  );
}
