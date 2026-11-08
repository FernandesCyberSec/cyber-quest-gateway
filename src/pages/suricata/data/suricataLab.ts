// Suricata (IDS/IPS/NSM) section data:
// architecture, install instructions, alert views and flow, rule authoring,
// lab integration checklist (mirror port + VLAN 90 sensor) and a Suricata-specific study deck.
import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";

export type InstructionBlock = {
  id: string;
  titlePt: string;
  titleEn: string;
  introPt: string;
  introEn: string;
  code?: string;
  stepsPt: string[];
  stepsEn: string[];
};

/** Componentes da stack Suricata. */
export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "Suricata Engine", port: "— (escuta em modo promíscuo / inline)", pt: "Motor IDS/IPS/NSM multithread. Inspeciona tráfego em tempo real, aplica regras e escreve eventos em EVE JSON.", en: "Multithreaded IDS/IPS/NSM engine. Inspects traffic in real time, applies rules and writes EVE JSON events." },
  { name: "EVE JSON", port: "/var/log/suricata/eve.json", pt: "Saída unificada: alertas, flows, DNS, HTTP, TLS, files e anomalias num só ficheiro JSON por linha.", en: "Unified output: alerts, flows, DNS, HTTP, TLS, files and anomalies in one JSON-per-line file." },
  { name: "suricata-update", port: "HTTPS (downloads)", pt: "Gere fontes de regras (ET Open/Pro, Abuse.ch), compila o conjunto ativo e valida antes de recarregar.", en: "Manages rule sources (ET Open/Pro, Abuse.ch), compiles the active set and validates before reload." },
  { name: "EveBox", port: "5636/TCP", pt: "Interface web leve para explorar alertas EVE, arquivar eventos e consultar o agente de PCAP.", en: "Lightweight web UI to explore EVE alerts, archive events and query the PCAP agent." },
  { name: "Scirius (opcional)", port: "8000/TCP", pt: "Gestão de conjuntos de regras, thresholds e suppressions com histórico de alterações.", en: "Rule-set management, thresholds and suppressions with change history." },
  { name: "Filebeat / Elastic Agent", port: "saída 9200/8220", pt: "Envia o eve.json para o SIEM (Elasticsearch/Kibana ou Wazuh) para correlação e retenção longa.", en: "Ships eve.json to the SIEM (Elasticsearch/Kibana or Wazuh) for correlation and long retention." },
];

/** Instalação e configuração base. */
export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "engine",
    titlePt: "Instalar o motor Suricata (sensor na VLAN 90)",
    titleEn: "Install the Suricata engine (sensor on VLAN 90)",
    introPt: "Sensor dedicado na VLAN 90 (SECOPS) com duas interfaces: uma de gestão e uma de captura ligada à porta mirror do MikroTik. Recomenda-se 4 vCPU / 8 GB RAM para um laboratório gigabit.",
    introEn: "Dedicated sensor on VLAN 90 (SECOPS) with two interfaces: one for management and one capture interface cabled to the MikroTik mirror port. 4 vCPU / 8 GB RAM covers a gigabit lab.",
    code: `sudo add-apt-repository ppa:oisf/suricata-stable
sudo apt update && sudo apt install suricata jq
sudo usermod -aG suricata $USER
suricata --build-info
sudo systemctl enable --now suricata`,
    stepsPt: [
      "Provisiona a VM na VLAN 90 com IP fixo de gestão (ex.: 10.10.90.20/24) e uma segunda interface sem IP para captura.",
      "Ativa o modo promíscuo na interface de captura: sudo ip link set dev ens19 promisc on.",
      "Desativa offloads na interface de captura (ethtool -K ens19 gro off lro off tso off) para o Suricata ver os pacotes originais.",
      "Confirma a versão e os motores compilados com suricata --build-info (AF_PACKET, NFQUEUE, Hyperscan).",
      "Garante que o serviço arranca com o utilizador suricata e não como root.",
    ],
    stepsEn: [
      "Provision the VM on VLAN 90 with a static management IP (e.g. 10.10.90.20/24) and a second IP-less capture interface.",
      "Enable promiscuous mode on the capture interface: sudo ip link set dev ens19 promisc on.",
      "Disable offloads on the capture interface (ethtool -K ens19 gro off lro off tso off) so Suricata sees the original packets.",
      "Confirm version and compiled engines with suricata --build-info (AF_PACKET, NFQUEUE, Hyperscan).",
      "Make sure the service runs as the suricata user, not root.",
    ],
  },
  {
    id: "mirror",
    titlePt: "Configurar a porta mirror no MikroTik",
    titleEn: "Configure the MikroTik mirror port",
    introPt: "O Suricata em modo IDS precisa de uma cópia do tráfego. No MikroTik usa-se o mirror da bridge ou do switch chip para replicar as portas críticas para a interface de captura do sensor.",
    introEn: "Suricata in IDS mode needs a copy of the traffic. On MikroTik you mirror the bridge or switch-chip ports to the sensor's capture interface.",
    code: `/interface ethernet switch set 0 mirror-source=ether2,ether3 mirror-target=ether8
# ou, com bridge (RouterOS 7):
/interface bridge port set [find interface=ether2] ingress-mirroring=yes egress-mirroring=yes
/interface bridge set bridge1 mirror-target=ether8`,
    stepsPt: [
      "Escolhe as portas a espelhar: uplink do router, servidores da VLAN 10 e estações da VLAN 30.",
      "Define a porta mirror-target exclusiva para o sensor — nunca a uses para outro fim.",
      "Verifica que o volume espelhado não excede a capacidade da porta de destino (soma dos fluxos).",
      "Confirma a receção no sensor com tcpdump -i ens19 -c 100 — devem aparecer pacotes das outras VLANs.",
    ],
    stepsEn: [
      "Pick the ports to mirror: router uplink, VLAN 10 servers and VLAN 30 workstations.",
      "Set an exclusive mirror-target port for the sensor — never reuse it for anything else.",
      "Check that mirrored volume does not exceed the destination port capacity (sum of flows).",
      "Confirm reception on the sensor with tcpdump -i ens19 -c 100 — packets from other VLANs should appear.",
    ],
  },
  {
    id: "yaml",
    titlePt: "Afinar suricata.yaml (HOME_NET, af-packet, EVE)",
    titleEn: "Tune suricata.yaml (HOME_NET, af-packet, EVE)",
    introPt: "O ficheiro /etc/suricata/suricata.yaml controla redes, captura e saídas. As três alterações essenciais: HOME_NET correto, af-packet na interface de captura e EVE JSON completo.",
    introEn: "/etc/suricata/suricata.yaml controls networks, capture and outputs. The three essential changes: correct HOME_NET, af-packet on the capture interface and full EVE JSON.",
    code: `vars:
  address-groups:
    HOME_NET: "[10.10.0.0/16]"
    EXTERNAL_NET: "!$HOME_NET"
af-packet:
  - interface: ens19
    cluster-id: 99
    cluster-type: cluster_flow
    defrag: yes
outputs:
  - eve-log:
      enabled: yes
      filetype: regular
      filename: eve.json
      community-id: yes
      types:
        - alert
        - anomaly
        - http
        - dns
        - tls
        - flow
        - files`,
    stepsPt: [
      "Define HOME_NET com todas as sub-redes do laboratório (10.10.0.0/16) — regras com $HOME_NET e $EXTERNAL_NET dependem disto.",
      "Ativa community-id: yes no EVE para correlacionar fluxos com Zeek e Elastic.",
      "Liga os protocolos que interessam ao laboratório: http, dns, tls, smb, ssh, flow e files.",
      "Ajusta detect.profile: high e sgh-mpm-context: full em laboratório para máxima visibilidade.",
      "Valida sempre antes de recarregar: sudo suricata -T -c /etc/suricata/suricata.yaml.",
    ],
    stepsEn: [
      "Set HOME_NET to all lab subnets (10.10.0.0/16) — rules using $HOME_NET and $EXTERNAL_NET depend on it.",
      "Enable community-id: yes in EVE to correlate flows with Zeek and Elastic.",
      "Turn on the protocols the lab cares about: http, dns, tls, smb, ssh, flow and files.",
      "Set detect.profile: high and sgh-mpm-context: full in a lab for maximum visibility.",
      "Always validate before reload: sudo suricata -T -c /etc/suricata/suricata.yaml.",
    ],
  },
  {
    id: "rules",
    titlePt: "Regras com suricata-update (ET Open + Abuse.ch)",
    titleEn: "Rules with suricata-update (ET Open + Abuse.ch)",
    introPt: "Nunca edites regras à mão em /var/lib/suricata/rules — o suricata-update gere fontes, desativações e thresholds de forma reproduzível.",
    introEn: "Never hand-edit rules in /var/lib/suricata/rules — suricata-update manages sources, disables and thresholds reproducibly.",
    code: `sudo suricata-update
sudo suricata-update list-sources
sudo suricata-update enable-source et/open
sudo suricata-update enable-source abuse.ch/sslbl
# desativar uma regra ruidosa
echo "1:2034567 # falso positivo no laboratório" | sudo tee /etc/suricata/disable.conf
sudo suricata-update && sudo suricatasc -c reload-rules`,
    stepsPt: [
      "Corre suricata-update sem argumentos para obter o ET Open por omissão.",
      "Lista fontes extra com list-sources e ativa as relevantes (abuse.ch/sslbl, etnetera/aggressive em laboratório).",
      "Regista desativações em disable.conf e limites em threshold.config — nunca edites o ficheiro compilado.",
      "Recarrega sem downtime com suricatasc -c reload-rules (socket em /var/run/suricata).",
      "Agenda uma atualização diária via cron ou systemd timer, seguida de validação -T.",
    ],
    stepsEn: [
      "Run suricata-update with no arguments to fetch ET Open by default.",
      "List extra sources with list-sources and enable the relevant ones (abuse.ch/sslbl, etnetera/aggressive in a lab).",
      "Record disables in disable.conf and limits in threshold.config — never edit the compiled file.",
      "Reload without downtime using suricatasc -c reload-rules (socket at /var/run/suricata).",
      "Schedule a daily update via cron or systemd timer, followed by a -T validation.",
    ],
  },
  {
    id: "ips",
    titlePt: "Modo IPS inline com NFQUEUE",
    titleEn: "Inline IPS mode with NFQUEUE",
    introPt: "Para passar de deteção para prevenção, o Suricata corre inline entre duas interfaces ou via NFQUEUE com iptables. No laboratório, testa primeiro numa VLAN isolada (ex.: VLAN 99 RANGE).",
    introEn: "To move from detection to prevention, Suricata runs inline between two interfaces or via NFQUEUE with iptables. In the lab, test first on an isolated VLAN (e.g. VLAN 99 RANGE).",
    code: `sudo iptables -I FORWARD -s 10.10.99.0/24 -j NFQUEUE --queue-num 0
# suricata.yaml
nfqueue:
  mode: accept
  repeat-mark: 1
  repeat-mask: 1
# arrancar em modo IPS
sudo suricata -c /etc/suricata/suricata.yaml -q 0`,
    stepsPt: [
      "Muda as regras críticas de alert para drop (ou usa drop.conf do suricata-update).",
      "Encaminha apenas o tráfego da VLAN de teste para a fila NFQUEUE — um erro aqui corta a rede.",
      "Confirma que fail-open está pensado: se o Suricata parar, o tráfego passa ou bloqueia? Documenta a decisão.",
      "Testa com uma regra de drop conhecida (ex.: ICMP de teste) antes de ativar drops reais.",
      "Mede latência e throughput antes e depois — inline adiciona processamento por pacote.",
    ],
    stepsEn: [
      "Switch critical rules from alert to drop (or use suricata-update's drop.conf).",
      "Forward only the test VLAN traffic to the NFQUEUE — a mistake here cuts the network.",
      "Decide fail-open behaviour: if Suricata stops, does traffic pass or block? Document the decision.",
      "Test with a known drop rule (e.g. test ICMP) before enabling real drops.",
      "Measure latency and throughput before and after — inline adds per-packet processing.",
    ],
  },
  {
    id: "siem",
    titlePt: "Enviar EVE para o SIEM (Elastic/Kibana ou Wazuh)",
    titleEn: "Ship EVE to the SIEM (Elastic/Kibana or Wazuh)",
    introPt: "O eve.json local é volátil; o valor real está em centralizar. No laboratório o Elastic Agent com a integração Suricata recolhe o ficheiro e normaliza para ECS.",
    introEn: "Local eve.json is volatile; the real value is centralising. In the lab the Elastic Agent with the Suricata integration collects the file and normalises to ECS.",
    code: `# Elastic Agent: integração "Suricata" apontada a /var/log/suricata/eve.json
# alternativa Filebeat:
filebeat.modules:
  - module: suricata
    eve:
      enabled: true
      var.paths: ["/var/log/suricata/eve.json"]`,
    stepsPt: [
      "Instala o Elastic Agent no sensor com a política da zona SECOPS e ativa a integração Suricata.",
      "Confirma no Kibana que os data streams logs-suricata.eve-* recebem documentos.",
      "Configura rotação do eve.json (logrotate) para não encher o disco do sensor.",
      "Mantém uma cópia local de 24h para análise forense rápida mesmo se o SIEM falhar.",
    ],
    stepsEn: [
      "Install the Elastic Agent on the sensor with the SECOPS zone policy and enable the Suricata integration.",
      "Confirm in Kibana that the logs-suricata.eve-* data streams receive documents.",
      "Configure eve.json rotation (logrotate) so the sensor disk does not fill up.",
      "Keep a 24h local copy for fast forensics even if the SIEM is down.",
    ],
  },
];

/** Vistas de alertas e exploração. */
export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "EveBox — Inbox", pt: "Caixa de entrada de alertas por rever, agrupados por assinatura.", en: "Inbox of unreviewed alerts, grouped by signature.", readPt: "Um pico de uma só assinatura num só host é normalmente ruído; a mesma assinatura em vários hosts é campanha.", readEn: "A spike of one signature on one host is usually noise; the same signature across hosts is a campaign." },
  { name: "EveBox — Events", pt: "Exploração livre de eventos EVE com filtros por IP, porta, protocolo e assinatura.", en: "Free exploration of EVE events filtered by IP, port, protocol and signature.", readPt: "Filtra por dest_ip do servidor afetado e observa a sequência temporal antes/depois do alerta.", readEn: "Filter by the affected server's dest_ip and watch the timeline before/after the alert." },
  { name: "Kibana — logs-suricata.eve-*", pt: "Dashboards Elastic sobre os eventos normalizados ECS: top assinaturas, pares de IP, geografia.", en: "Elastic dashboards over ECS-normalised events: top signatures, IP pairs, geography.", readPt: "Cruza alert.signature com source.ip da VLAN 99 para separar tráfego de teste de incidentes reais.", readEn: "Cross alert.signature with source.ip from VLAN 99 to separate test traffic from real incidents." },
  { name: "suricatasc — stats", pt: "Estatísticas vivas do motor: kernel_drops, memcap, flows por thread.", en: "Live engine stats: kernel_drops, memcap, flows per thread.", readPt: "kernel_drops > 0 significa pacotes perdidos antes da inspeção — a deteção fica cega nesses períodos.", readEn: "kernel_drops > 0 means packets dropped before inspection — detection goes blind in those windows." },
  { name: "PCAP agent (EveBox)", pt: "Recuperação do PCAP associado a um alerta para análise forense no Wireshark.", en: "Retrieval of the PCAP tied to an alert for forensic analysis in Wireshark.", readPt: "Confirma sempre o payload real antes de escalar — a assinatura descreve intenção, o PCAP mostra o que aconteceu.", readEn: "Always confirm the real payload before escalating — the signature describes intent, the PCAP shows what happened." },
  { name: "Flow & anomalias", pt: "Registos flow e anomaly mostram sessões e desvios de protocolo mesmo sem alerta.", en: "Flow and anomaly records show sessions and protocol deviations even without an alert.", readPt: "Fluxos longos com pouco volume para IPs raros são candidatos a C2 low-and-slow.", readEn: "Long, low-volume flows to rare IPs are candidates for low-and-slow C2." },
];

/** Fluxo de um alerta, ponta a ponta. */
export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1 · Captura", pt: "A porta mirror do MikroTik replica o tráfego para a interface de captura do sensor; o af-packet distribui fluxos pelas threads.", en: "The MikroTik mirror port replicates traffic to the sensor's capture interface; af-packet fans flows out across threads." },
  { step: "2 · Decodificação", pt: "O motor reconstrói fluxos TCP, decodifica HTTP/DNS/TLS e extrai ficheiros quando configurado.", en: "The engine reassembles TCP streams, decodes HTTP/DNS/TLS and extracts files when configured." },
  { step: "3 · Deteção", pt: "As regras ativas são avaliadas; uma correspondência gera um evento alert com sid, rev, severity e metadata.", en: "Active rules are evaluated; a match generates an alert event with sid, rev, severity and metadata." },
  { step: "4 · EVE JSON", pt: "O evento é escrito em eve.json com community-id, flow_id e payload opcional.", en: "The event is written to eve.json with community-id, flow_id and optional payload." },
  { step: "5 · SIEM", pt: "O Elastic Agent envia o evento para logs-suricata.eve-*; regras de correlação do Kibana podem gerar alertas de segurança.", en: "The Elastic Agent ships the event to logs-suricata.eve-*; Kibana correlation rules can raise security alerts." },
  { step: "6 · Triagem", pt: "O analista revê no EveBox/Kibana, puxa o PCAP, confirma o payload e classifica: verdadeiro positivo, benigno ou afinar regra.", en: "The analyst reviews in EveBox/Kibana, pulls the PCAP, confirms the payload and classifies: true positive, benign or tune the rule." },
];

/** Escrita e gestão de regras. */
export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "anatomy",
    titlePt: "Anatomia de uma regra Suricata",
    titleEn: "Anatomy of a Suricata rule",
    introPt: "Cada regra tem cabeçalho (ação, protocolo, endereços, portas, direção) e opções entre parênteses. O sid é o identificador único — regras locais usam sids >= 1000000.",
    introEn: "Every rule has a header (action, protocol, addresses, ports, direction) and options in parentheses. The sid is the unique identifier — local rules use sids >= 1000000.",
    code: `alert http $HOME_NET any -> $EXTERNAL_NET any ( \\
  msg:"LAB download de executável por HTTP"; \\
  flow:established,to_server; \\
  http.method; content:"GET"; \\
  filemagic:"PE32 executable"; \\
  classtype:policy-violation; \\
  sid:1000001; rev:1; )`,
    stepsPt: [
      "Ação: alert (registar), drop (bloquear inline), reject (bloquear e informar), pass (ignorar).",
      "Cabeçalho: protocolo (http, dns, tls, tcp…), origem → destino com variáveis $HOME_NET/$EXTERNAL_NET.",
      "Opções de conteúdo: content, pcre, http.uri, dns.query, tls.sni — usa sticky buffers modernos.",
      "Metadados: msg descritiva, classtype, reference (URL/CVE) e metadata com a técnica MITRE.",
      "sid único e rev incrementada a cada alteração — o EveBox agrupa por sid.",
    ],
    stepsEn: [
      "Action: alert (log), drop (block inline), reject (block and inform), pass (ignore).",
      "Header: protocol (http, dns, tls, tcp…), source → destination with $HOME_NET/$EXTERNAL_NET variables.",
      "Content options: content, pcre, http.uri, dns.query, tls.sni — use modern sticky buffers.",
      "Metadata: descriptive msg, classtype, reference (URL/CVE) and metadata with the MITRE technique.",
      "Unique sid and rev incremented on every change — EveBox groups by sid.",
    ],
  },
  {
    id: "test",
    titlePt: "Testar regras antes de ativar",
    titleEn: "Test rules before enabling",
    introPt: "Uma regra mal escrita ou dispara em tudo ou não dispara em nada. O ciclo seguro: validar sintaxe, testar contra PCAP, reproduzir o ataque e só então ativar.",
    introEn: "A badly written rule either fires on everything or on nothing. The safe cycle: validate syntax, test against PCAP, replay the attack and only then enable.",
    code: `# validar sintaxe
sudo suricata -T -c /etc/suricata/suricata.yaml -S /etc/suricata/rules/local.rules
# testar contra um PCAP existente
suricata -c /etc/suricata/suricata.yaml -r ataque.pcap -S /etc/suricata/rules/local.rules -l /tmp/test
jq 'select(.event_type=="alert")' /tmp/test/eve.json`,
    stepsPt: [
      "Escreve a regra em /etc/suricata/rules/local.rules e valida com -T.",
      "Corre contra um PCAP do ataque real (ou gerado na VLAN 99) e confirma o alerta em eve.json.",
      "Confirma também o negativo: corre contra tráfego normal do laboratório para medir falsos positivos.",
      "Só depois inclui a regra no conjunto gerido pelo suricata-update.",
    ],
    stepsEn: [
      "Write the rule in /etc/suricata/rules/local.rules and validate with -T.",
      "Run it against a PCAP of the real attack (or one generated on VLAN 99) and confirm the alert in eve.json.",
      "Check the negative too: run it against normal lab traffic to measure false positives.",
      "Only then include the rule in the set managed by suricata-update.",
    ],
  },
  {
    id: "tuning",
    titlePt: "Thresholds, suppressions e falsos positivos",
    titleEn: "Thresholds, suppressions and false positives",
    introPt: "O ruído mata um IDS. Em vez de desativar regras, usa threshold (limitar frequência) e suppress (excluir pares de IP legítimos), sempre com justificação documentada.",
    introEn: "Noise kills an IDS. Instead of disabling rules, use threshold (rate-limit) and suppress (exclude legitimate IP pairs), always with documented justification.",
    code: `# /etc/suricata/threshold.config
suppress gen_id 1, sig_id 2019416, track by_src, ip 10.10.10.5
threshold gen_id 1, sig_id 2100498, type threshold, track by_src, count 5, seconds 60`,
    stepsPt: [
      "suppress: exclui um par origem/destino específico (ex.: scanner de vulnerabilidades autorizado).",
      "threshold: limita quantas vezes a regra dispara por origem/destino num intervalo.",
      "Nunca uses disable como primeira opção — primeiro percebe porque dispara.",
      "Documenta cada exceção no registo de riscos/afinações com data de revisão.",
    ],
    stepsEn: [
      "suppress: excludes a specific source/destination pair (e.g. an authorised vulnerability scanner).",
      "threshold: limits how often a rule fires per source/destination in a window.",
      "Never use disable as the first option — first understand why it fires.",
      "Document every exception in the tuning register with a review date.",
    ],
  },
  {
    id: "datasets",
    titlePt: "Datasets, inteligência de ameaças e regras avançadas",
    titleEn: "Datasets, threat intel and advanced rules",
    introPt: "Datasets permitem listas dinâmicas (domínios, IPs, hashes) carregadas em memória e atualizáveis sem reiniciar — ideais para IOCs de feeds como Abuse.ch.",
    introEn: "Datasets allow dynamic lists (domains, IPs, hashes) loaded in memory and reloadable without restart — ideal for IOCs from feeds like Abuse.ch.",
    code: `# suricata.yaml
datasets:
  defaults:
    memcap: 100mb
    hashsize: 100000
  lists:
    bl-domínios:
      type: string
      load: /etc/suricata/lists/abuse-ch-domains.lst
# regra que usa o dataset
alert dns $HOME_NET any -> any any (msg:"DNS para domínio em blocklist"; \\
  dns.query; dataset:isset,bl-domínios; sid:1000002; rev:1;)`,
    stepsPt: [
      "Cria a lista de IOCs (um por linha) e referencia-a em datasets no suricata.yaml.",
      "Usa dataset:isset,nome na regra para comparar o campo com a lista.",
      "Atualiza a lista com um script diário e recarrega com suricatasc -c dataset-reload (ou reload-rules).",
      "Combina com iprep para reputação de IP quando o volume justificar.",
    ],
    stepsEn: [
      "Create the IOC list (one per line) and reference it under datasets in suricata.yaml.",
      "Use dataset:isset,name in the rule to compare the field against the list.",
      "Update the list with a daily script and reload with suricatasc -c dataset-reload (or reload-rules).",
      "Combine with iprep for IP reputation when volume justifies it.",
    ],
  },
];

export type ChecklistItem = { id: string; pt: string; en: string; validationPt: string; validationEn: string };
export type ChecklistPhase = { id: string; titlePt: string; titleEn: string; items: ChecklistItem[] };

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "network",
    titlePt: "Fase 1 — Mirror e captura",
    titleEn: "Phase 1 — Mirror and capture",
    items: [
      { id: "mirror-port", pt: "Configurar a porta mirror no MikroTik para a interface de captura do sensor.", en: "Configure the MikroTik mirror port to the sensor's capture interface.", validationPt: "tcpdump -i ens19 mostra tráfego de várias VLANs.", validationEn: "tcpdump -i ens19 shows traffic from several VLANs." },
      { id: "promisc", pt: "Ativar modo promíscuo e desativar offloads na interface de captura.", en: "Enable promiscuous mode and disable offloads on the capture interface.", validationPt: "ip link mostra PROMISC e ethtool -k confirma gro/lro off.", validationEn: "ip link shows PROMISC and ethtool -k confirms gro/lro off." },
      { id: "mgmt-ip", pt: "IP de gestão fixo na VLAN 90 (SECOPS), acessível apenas das VLANs 5 e 90.", en: "Static management IP on VLAN 90 (SECOPS), reachable only from VLANs 5 and 90.", validationPt: "SSH ao sensor falha a partir da VLAN 30.", validationEn: "SSH to the sensor fails from VLAN 30." },
      { id: "ntp", pt: "NTP sincronizado no sensor e no MikroTik.", en: "NTP synchronised on the sensor and the MikroTik.", validationPt: "timedatectl mostra System clock synchronized: yes.", validationEn: "timedatectl shows System clock synchronized: yes." },
    ],
  },
  {
    id: "engine",
    titlePt: "Fase 2 — Motor e regras",
    titleEn: "Phase 2 — Engine and rules",
    items: [
      { id: "install", pt: "Instalar Suricata do PPA oficial e correr como utilizador suricata.", en: "Install Suricata from the official PPA and run as the suricata user.", validationPt: "systemctl is-active suricata devolve active e ps mostra o utilizador suricata.", validationEn: "systemctl is-active suricata returns active and ps shows the suricata user." },
      { id: "home-net", pt: "Definir HOME_NET com todas as sub-redes do laboratório.", en: "Set HOME_NET to all lab subnets.", validationPt: "suricata -T valida sem erros e as regras $HOME_NET disparam no sentido certo.", validationEn: "suricata -T validates cleanly and $HOME_NET rules fire in the right direction." },
      { id: "eve", pt: "Ativar EVE JSON com community-id e protocolos http/dns/tls/flow.", en: "Enable EVE JSON with community-id and http/dns/tls/flow protocols.", validationPt: "jq -c . /var/log/suricata/eve.json devolve eventos válidos.", validationEn: "jq -c . /var/log/suricata/eve.json returns valid events." },
      { id: "update", pt: "Configurar suricata-update com ET Open e atualização diária agendada.", en: "Configure suricata-update with ET Open and a scheduled daily update.", validationPt: "suricata-update lista fontes ativas e o timer systemd correu com sucesso.", validationEn: "suricata-update lists active sources and the systemd timer ran successfully." },
      { id: "eicar", pt: "Validar deteção de ponta a ponta com um teste controlado (ex.: regra de teste ET ou ficheiro EICAR via HTTP).", en: "Validate end-to-end detection with a controlled test (e.g. ET test rule or EICAR file over HTTP).", validationPt: "O alerta de teste aparece no eve.json e no EveBox.", validationEn: "The test alert appears in eve.json and EveBox." },
    ],
  },
  {
    id: "siem",
    titlePt: "Fase 3 — Integração SIEM",
    titleEn: "Phase 3 — SIEM integration",
    items: [
      { id: "agent", pt: "Instalar Elastic Agent no sensor com a integração Suricata.", en: "Install the Elastic Agent on the sensor with the Suricata integration.", validationPt: "logs-suricata.eve-* recebe documentos no Kibana.", validationEn: "logs-suricata.eve-* receives documents in Kibana." },
      { id: "evebox", pt: "Instalar EveBox para exploração local de alertas.", en: "Install EveBox for local alert exploration.", validationPt: "https://10.10.90.20:5636 abre a partir da VLAN 90 e lista alertas.", validationEn: "https://10.10.90.20:5636 opens from VLAN 90 and lists alerts." },
      { id: "rotation", pt: "Configurar logrotate para eve.json e retenção de PCAP.", en: "Configure logrotate for eve.json and PCAP retention.", validationPt: "Disco do sensor mantém-se abaixo de 70% durante uma semana.", validationEn: "Sensor disk stays below 70% over a week." },
    ],
  },
  {
    id: "detections",
    titlePt: "Fase 4 — Deteções do laboratório",
    titleEn: "Phase 4 — Lab detections",
    items: [
      { id: "local-rules", pt: "Escrever 3 regras locais para cenários do laboratório (ex.: executável por HTTP, DNS para blocklist, SSH fora de horas).", en: "Write 3 local rules for lab scenarios (e.g. executable over HTTP, DNS to blocklist, SSH off-hours).", validationPt: "Cada regra dispara num teste controlado e não dispara em tráfego normal.", validationEn: "Each rule fires in a controlled test and stays quiet on normal traffic." },
      { id: "tuning", pt: "Documentar suppressions/thresholds para scanners autorizados.", en: "Document suppressions/thresholds for authorised scanners.", validationPt: "Varredura do OpenVAS não gera tempestade de alertas.", validationEn: "An OpenVAS scan does not generate an alert storm." },
      { id: "mitre", pt: "Mapear as regras ativas a técnicas MITRE ATT&CK.", en: "Map active rules to MITRE ATT&CK techniques.", validationPt: "Lista de cobertura exportada e revista.", validationEn: "Coverage list exported and reviewed." },
    ],
  },
  {
    id: "ops",
    titlePt: "Fase 5 — Operação contínua",
    titleEn: "Phase 5 — Continuous operation",
    items: [
      { id: "drops", pt: "Monitorizar kernel_drops e memcap semanalmente.", en: "Monitor kernel_drops and memcap weekly.", validationPt: "kernel_drops = 0 em horário normal; picos investigados.", validationEn: "kernel_drops = 0 during normal hours; spikes investigated." },
      { id: "backup", pt: "Backup da configuração (suricata.yaml, regras locais, threshold.config) para o TrueNAS.", en: "Back up configuration (suricata.yaml, local rules, threshold.config) to TrueNAS.", validationPt: "Restauro de teste numa VM limpa concluído.", validationEn: "Test restore on a clean VM completed." },
      { id: "review", pt: "Revisão mensal de regras desativadas e falsos positivos.", en: "Monthly review of disabled rules and false positives.", validationPt: "Registo de afinação atualizado com data e justificação.", validationEn: "Tuning register updated with date and justification." },
    ],
  },
];

export const SURICATA_FLASHCARDS: Flashcard[] = [
  { frontPt: "Que modos de operação tem o Suricata?", frontEn: "Which operating modes does Suricata have?", backPt: "IDS (passivo, via mirror/TAP), IPS (inline, NFQUEUE ou af-packet bridge) e NSM (registo completo de protocolos e ficheiros).", backEn: "IDS (passive, via mirror/TAP), IPS (inline, NFQUEUE or af-packet bridge) and NSM (full protocol and file logging)." },
  { frontPt: "O que é o EVE JSON?", frontEn: "What is EVE JSON?", backPt: "Saída unificada do Suricata em /var/log/suricata/eve.json: alertas, flows, DNS, HTTP, TLS, ficheiros e anomalias, um objeto JSON por linha.", backEn: "Suricata's unified output at /var/log/suricata/eve.json: alerts, flows, DNS, HTTP, TLS, files and anomalies, one JSON object per line." },
  { frontPt: "Para que serve o community-id?", frontEn: "What is community-id for?", backPt: "Hash padronizado do 5-tuplo que permite correlacionar o mesmo fluxo entre Suricata, Zeek e Elastic.", backEn: "A standardised 5-tuple hash that lets you correlate the same flow across Suricata, Zeek and Elastic." },
  { frontPt: "Como se gere regras sem editar ficheiros compilados?", frontEn: "How do you manage rules without editing compiled files?", backPt: "Com suricata-update: fontes (enable-source), desativações (disable.conf), drops (drop.conf) e thresholds (threshold.config), seguido de reload-rules.", backEn: "With suricata-update: sources (enable-source), disables (disable.conf), drops (drop.conf) and thresholds (threshold.config), followed by reload-rules." },
  { frontPt: "Qual a diferença entre suppress e threshold?", frontEn: "What is the difference between suppress and threshold?", backPt: "suppress exclui um par origem/destino específico de uma regra; threshold limita a frequência com que a regra dispara num intervalo.", backEn: "suppress excludes a specific source/destination pair from a rule; threshold limits how often the rule fires within a window." },
  { frontPt: "Que sid devem usar regras locais?", frontEn: "Which sid should local rules use?", backPt: "sids >= 1000000 estão reservados a regras locais; os conjuntos públicos usam intervalos próprios (ET: 2xxxxxx).", backEn: "sids >= 1000000 are reserved for local rules; public sets use their own ranges (ET: 2xxxxxx)." },
  { frontPt: "O que indica kernel_drops > 0?", frontEn: "What does kernel_drops > 0 indicate?", backPt: "Pacotes perdidos antes da inspeção — o motor está saturado e há janelas cegas de deteção. Requer afinação de threads/af-packet ou mais hardware.", backEn: "Packets dropped before inspection — the engine is saturated and there are blind detection windows. Requires thread/af-packet tuning or more hardware." },
  { frontPt: "Como testar uma regra sem a ativar em produção?", frontEn: "How do you test a rule without enabling it in production?", backPt: "Validar com suricata -T e correr contra um PCAP com suricata -r ficheiro.pcap -S regra.rules, inspecionando o eve.json resultante.", backEn: "Validate with suricata -T and run against a PCAP with suricata -r file.pcap -S rule.rules, inspecting the resulting eve.json." },
  { frontPt: "O que são datasets no Suricata?", frontEn: "What are Suricata datasets?", backPt: "Listas dinâmicas (domínios, IPs, hashes) carregadas em memória, usadas em regras com dataset:isset e atualizáveis sem reiniciar o motor.", backEn: "Dynamic lists (domains, IPs, hashes) loaded in memory, used in rules with dataset:isset and reloadable without restarting the engine." },
  { frontPt: "Porque desativar offloads na interface de captura?", frontEn: "Why disable offloads on the capture interface?", backPt: "GRO/LRO/TSO agregam ou segmentam pacotes na placa; o Suricata precisa de ver os pacotes tal como passam na rede para detetar corretamente.", backEn: "GRO/LRO/TSO aggregate or segment packets on the NIC; Suricata must see packets as they cross the wire to detect correctly." },
];

export const SURICATA_QUIZ: QuizQuestion[] = [
  { questionPt: "Que componente escreve os eventos de deteção?", questionEn: "Which component writes detection events?", options: [{ pt: "O motor Suricata, em EVE JSON", en: "The Suricata engine, as EVE JSON" }, { pt: "O EveBox", en: "EveBox" }, { pt: "O suricata-update", en: "suricata-update" }, { pt: "O MikroTik", en: "The MikroTik" }], correctIndex: 0, explanationPt: "O motor gera eve.json; o EveBox apenas lê e apresenta.", explanationEn: "The engine generates eve.json; EveBox only reads and presents it." },
  { questionPt: "Em modo IDS, como recebe o sensor o tráfego?", questionEn: "In IDS mode, how does the sensor receive traffic?", options: [{ pt: "Porta mirror/TAP com interface em modo promíscuo", en: "Mirror port/TAP with the interface in promiscuous mode" }, { pt: "Como gateway predefinido", en: "As the default gateway" }, { pt: "Via SNMP", en: "Via SNMP" }, { pt: "Via syslog", en: "Via syslog" }], correctIndex: 0, explanationPt: "IDS é passivo: recebe uma cópia do tráfego e não interfere no encaminhamento.", explanationEn: "IDS is passive: it receives a copy of the traffic and does not interfere with routing." },
  { questionPt: "Que comando valida a configuração antes de recarregar?", questionEn: "Which command validates the configuration before reload?", options: [{ pt: "suricata -T -c /etc/suricata/suricata.yaml", en: "suricata -T -c /etc/suricata/suricata.yaml" }, { pt: "suricata-update", en: "suricata-update" }, { pt: "suricatasc -c reload-rules", en: "suricatasc -c reload-rules" }, { pt: "tcpdump -i ens19", en: "tcpdump -i ens19" }], correctIndex: 0, explanationPt: "O modo -T (test) analisa o YAML e as regras sem arrancar o motor.", explanationEn: "The -T (test) mode parses the YAML and rules without starting the engine." },
  { questionPt: "Uma regra local deve usar que intervalo de sid?", questionEn: "Which sid range should a local rule use?", options: [{ pt: ">= 1000000", en: ">= 1000000" }, { pt: "1–999999", en: "1–999999" }, { pt: "Qualquer sid do ET Open", en: "Any ET Open sid" }, { pt: "0", en: "0" }], correctIndex: 0, explanationPt: "sids a partir de 1000000 são reservados a regras locais e evitam colisões com conjuntos públicos.", explanationEn: "sids from 1000000 are reserved for local rules and avoid collisions with public sets." },
  { questionPt: "Como excluir um scanner autorizado de uma regra ruidosa?", questionEn: "How do you exclude an authorised scanner from a noisy rule?", options: [{ pt: "suppress com track by_src e o IP do scanner", en: "suppress with track by_src and the scanner IP" }, { pt: "Apagar a regra", en: "Delete the rule" }, { pt: "Mudar a ação para pass no ficheiro compilado", en: "Change the action to pass in the compiled file" }, { pt: "Desligar o EVE JSON", en: "Turn off EVE JSON" }], correctIndex: 0, explanationPt: "suppress em threshold.config é reproduzível e sobrevive a atualizações de regras.", explanationEn: "suppress in threshold.config is reproducible and survives rule updates." },
  { questionPt: "O que faz suricatasc -c reload-rules?", questionEn: "What does suricatasc -c reload-rules do?", options: [{ pt: "Recarrega regras sem reiniciar o motor", en: "Reloads rules without restarting the engine" }, { pt: "Reinstala o Suricata", en: "Reinstalls Suricata" }, { pt: "Apaga o eve.json", en: "Deletes eve.json" }, { pt: "Muda para modo IPS", en: "Switches to IPS mode" }], correctIndex: 0, explanationPt: "O socket de controlo permite live reload, evitando janelas sem inspeção.", explanationEn: "The control socket allows live reload, avoiding windows without inspection." },
  { questionPt: "Que métrica revela perda de pacotes antes da inspeção?", questionEn: "Which metric reveals packet loss before inspection?", options: [{ pt: "kernel_drops", en: "kernel_drops" }, { pt: "flow.memuse", en: "flow.memuse" }, { pt: "tcp.sessions", en: "tcp.sessions" }, { pt: "dns.requests", en: "dns.requests" }], correctIndex: 0, explanationPt: "kernel_drops conta pacotes descartados pelo kernel por falta de capacidade de processamento.", explanationEn: "kernel_drops counts packets discarded by the kernel due to insufficient processing capacity." },
  { questionPt: "No laboratório, que VLAN aloja o sensor Suricata?", questionEn: "In the lab, which VLAN hosts the Suricata sensor?", options: [{ pt: "VLAN 90 (SECOPS)", en: "VLAN 90 (SECOPS)" }, { pt: "VLAN 10 (SERVERS)", en: "VLAN 10 (SERVERS)" }, { pt: "VLAN 30 (WORKSTATIONS)", en: "VLAN 30 (WORKSTATIONS)" }, { pt: "VLAN 99 (RANGE)", en: "VLAN 99 (RANGE)" }], correctIndex: 0, explanationPt: "O sensor vive na zona de operações de segurança, com a interface de captura ligada ao mirror do MikroTik.", explanationEn: "The sensor lives in the security operations zone, with the capture interface cabled to the MikroTik mirror." },
  { questionPt: "Para que servem os datasets?", questionEn: "What are datasets for?", options: [{ pt: "Listas de IOCs atualizáveis em memória usadas em regras", en: "In-memory reloadable IOC lists used in rules" }, { pt: "Backup de configuração", en: "Configuration backup" }, { pt: "Compressão de PCAP", en: "PCAP compression" }, { pt: "Gestão de utilizadores", en: "User management" }], correctIndex: 0, explanationPt: "Datasets guardam domínios/IPs/hashes e são consultados com dataset:isset sem reiniciar.", explanationEn: "Datasets store domains/IPs/hashes and are queried with dataset:isset without restart." },
  { questionPt: "Antes de ativar uma regra nova, o que deves fazer?", questionEn: "Before enabling a new rule, what should you do?", options: [{ pt: "Testar contra um PCAP do ataque e contra tráfego normal", en: "Test against an attack PCAP and against normal traffic" }, { pt: "Ativar logo em modo drop", en: "Enable it straight away in drop mode" }, { pt: "Desativar todas as outras regras", en: "Disable all other rules" }, { pt: "Reiniciar o sensor", en: "Restart the sensor" }], correctIndex: 0, explanationPt: "O teste positivo confirma que deteta; o negativo mede falsos positivos antes de produção.", explanationEn: "The positive test confirms detection; the negative one measures false positives before production." },
];
