// OpenVAS / Greenbone Community Edition section data:
// architecture, install instructions, reports/severity flow, scan config & NVT authoring,
// lab integration checklist (VLAN 90 scanner) and an OpenVAS-specific study deck.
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

/** Componentes da stack Greenbone / OpenVAS. */
export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "gvmd (Greenbone Vulnerability Manager)", port: "9390/TCP (GMP)", pt: "Cérebro da solução: guarda alvos, tarefas, configurações de scan, resultados e utilizadores na base de dados PostgreSQL.", en: "The brain: stores targets, tasks, scan configs, results and users in the PostgreSQL database." },
  { name: "openvas-scanner / ospd-openvas", port: "socket local (OSP)", pt: "Executa os testes (NVTs) contra os alvos e devolve os resultados ao gvmd via protocolo OSP.", en: "Runs the tests (NVTs) against targets and returns results to gvmd over the OSP protocol." },
  { name: "GSA (Greenbone Security Assistant)", port: "9392/TCP (HTTPS)", pt: "Interface web: alvos, tarefas, relatórios, sobreposições (overrides), notas e agendamentos.", en: "Web UI: targets, tasks, reports, overrides, notes and schedules." },
  { name: "Feed NVT / SCAP / CERT", port: "saída 24/TCP (rsync) ou 443", pt: "Atualiza os testes de vulnerabilidade, as definições CVE/CPE do SCAP e os avisos CERT-Bund/DFN.", en: "Updates vulnerability tests, SCAP CVE/CPE definitions and CERT-Bund/DFN advisories." },
  { name: "PostgreSQL", port: "5432/TCP (local)", pt: "Armazena toda a base de dados do gvmd: histórico de scans, resultados e ativos.", en: "Holds the whole gvmd database: scan history, results and assets." },
  { name: "Redis", port: "socket local", pt: "Cache de execução do scanner: guarda o Knowledge Base de cada host durante o scan.", en: "Scanner runtime cache: keeps each host's Knowledge Base during the scan." },
];

/** Instalação e configuração base. */
export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "install",
    titlePt: "Instalar o Greenbone Community Edition (VLAN 90)",
    titleEn: "Install Greenbone Community Edition (VLAN 90)",
    introPt: "O scanner vive na VLAN 90 (SECOPS) para poder alcançar as VLANs de servidores, workstations e DMZ. Recomenda-se 4 vCPU / 8 GB RAM / 80 GB disco.",
    introEn: "The scanner lives on VLAN 90 (SECOPS) so it can reach the server, workstation and DMZ VLANs. 4 vCPU / 8 GB RAM / 80 GB disk is recommended.",
    code: `# Debian/Ubuntu (pacote da distribuição)
sudo apt update && sudo apt install gvm
sudo gvm-setup            # cria BD, utilizador admin e sincroniza os feeds
sudo gvm-check-setup      # valida a instalação passo a passo
sudo runuser -u _gvm -- gvmd --user=admin --new-password='<PASSWORD_FORTE>'

# Alternativa em contentores (Greenbone Community Containers)
curl -f -L https://greenbone.github.io/docs/latest/_static/docker-compose-22.4.yml \\
  -o docker-compose.yml
docker compose -f docker-compose.yml -p greenbone up -d`,
    stepsPt: [
      "Provisiona a VM na VLAN 90 (SECOPS) com IP fixo, ex.: 10.10.90.20/24, e DNS interno gvm.lab.local.",
      "Corre gvm-setup e espera pela sincronização inicial dos feeds — pode levar 30 a 60 minutos.",
      "Valida com gvm-check-setup: todos os passos têm de terminar em OK antes do primeiro scan.",
      "Define a password do admin com gvmd --user=admin --new-password e guarda-a no cofre.",
      "Expõe o GSA (9392/TCP) apenas às VLANs 5 (MGMT) e 90 (SECOPS).",
      "Confirma o estado do feed em Administration → Feed Status: NVT, SCAP e CERT devem estar Current.",
    ],
    stepsEn: [
      "Provision the VM on VLAN 90 (SECOPS) with a static IP, e.g. 10.10.90.20/24, and internal DNS gvm.lab.local.",
      "Run gvm-setup and wait for the initial feed sync — it can take 30 to 60 minutes.",
      "Validate with gvm-check-setup: every step must end in OK before the first scan.",
      "Set the admin password with gvmd --user=admin --new-password and store it in a vault.",
      "Expose the GSA (9392/TCP) only to VLAN 5 (MGMT) and VLAN 90 (SECOPS).",
      "Check Administration → Feed Status: NVT, SCAP and CERT must all read Current.",
    ],
  },
  {
    id: "feeds",
    titlePt: "Atualizar e manter os feeds (NVT, SCAP, CERT)",
    titleEn: "Update and maintain the feeds (NVT, SCAP, CERT)",
    introPt: "Um scanner com feed desatualizado é um falso sentido de segurança: as vulnerabilidades novas simplesmente não são testadas.",
    introEn: "A scanner with a stale feed is false assurance: new vulnerabilities are simply never tested.",
    code: `sudo runuser -u _gvm -- greenbone-nvt-sync
sudo runuser -u _gvm -- greenbone-feed-sync --type SCAP
sudo runuser -u _gvm -- greenbone-feed-sync --type CERT
sudo systemctl restart ospd-openvas gvmd

# agendar diariamente
echo "0 3 * * * _gvm /usr/bin/greenbone-nvt-sync" | sudo tee /etc/cron.d/gvm-feeds`,
    stepsPt: [
      "Permite saída para o feed da Greenbone (rsync 24/TCP ou HTTPS 443) na firewall MikroTik.",
      "Sincroniza primeiro o NVT, depois SCAP e por fim CERT — a ordem evita erros de dependência.",
      "Reinicia ospd-openvas e gvmd para o scanner recarregar os NVTs.",
      "Agenda a sincronização diária fora da janela de scans para não competir por CPU.",
      "Verifica em Administration → Feed Status que a data do feed é de hoje ou de ontem.",
      "Registra a versão do feed em cada relatório — é evidência de auditoria (ISO 27001 A.8.8).",
    ],
    stepsEn: [
      "Allow egress to the Greenbone feed (rsync 24/TCP or HTTPS 443) on the MikroTik firewall.",
      "Sync NVT first, then SCAP and finally CERT — this order avoids dependency errors.",
      "Restart ospd-openvas and gvmd so the scanner reloads the NVTs.",
      "Schedule the daily sync outside the scan window so it does not compete for CPU.",
      "Verify in Administration → Feed Status that the feed date is today or yesterday.",
      "Record the feed version in every report — it is audit evidence (ISO 27001 A.8.8).",
    ],
  },
  {
    id: "targets",
    titlePt: "Criar alvos e credenciais para scan autenticado",
    titleEn: "Create targets and credentials for authenticated scanning",
    introPt: "O scan não autenticado vê só a superfície de rede. O scan autenticado (SSH em Linux, SMB/WinRM em Windows) enumera pacotes e patches e reduz drasticamente os falsos positivos.",
    introEn: "An unauthenticated scan only sees the network surface. Authenticated scanning (SSH on Linux, SMB/WinRM on Windows) enumerates packages and patches, cutting false positives dramatically.",
    code: `# Alvos por VLAN do laboratório
VLAN 10 SERVERS       10.10.10.0/24
VLAN 20 DMZ           10.10.20.0/24
VLAN 30 WORKSTATIONS  10.10.30.0/24
VLAN 40 STORAGE       10.10.40.0/24

# Credenciais (Configuration → Credentials)
Linux : Username + SSH Key   (utilizador scan-ro, sudo apenas de leitura)
Windows: Username + Password (conta de domínio svc-gvm-scan, membro de Backup Operators)`,
    stepsPt: [
      "Cria um alvo por VLAN em Configuration → Targets, com a lista de portas All IANA assigned TCP.",
      "Exclui explicitamente o kill switch, o honeypot e os equipamentos OT frágeis da lista de alvos.",
      "Cria a credencial SSH com chave dedicada (utilizador scan-ro, sem shell interativa se possível).",
      "Cria a credencial Windows com uma conta de serviço dedicada e password no cofre — nunca o Administrador de domínio.",
      "Associa as credenciais ao alvo para ativar o scan autenticado (Local Security Checks).",
      "Testa primeiro num único host com Alive Test = Consider Alive para validar acesso e credenciais.",
    ],
    stepsEn: [
      "Create one target per VLAN in Configuration → Targets, using the All IANA assigned TCP port list.",
      "Explicitly exclude the kill switch, the honeypot and fragile OT gear from the target list.",
      "Create the SSH credential with a dedicated key (scan-ro user, no interactive shell if possible).",
      "Create the Windows credential with a dedicated service account and a vaulted password — never a domain admin.",
      "Attach the credentials to the target to enable authenticated scanning (Local Security Checks).",
      "Test on a single host first with Alive Test = Consider Alive to validate access and credentials.",
    ],
  },
  {
    id: "tasks",
    titlePt: "Tarefas, agendamentos e janelas de scan",
    titleEn: "Tasks, schedules and scan windows",
    introPt: "Uma tarefa liga um alvo a uma configuração de scan. Agendar bem evita saturar links, adulterar leituras de OT ou disparar o motor SOAR contra o próprio scanner.",
    introEn: "A task binds a target to a scan config. Good scheduling avoids saturating links, disturbing OT readings or triggering the SOAR engine against your own scanner.",
    code: `# via CLI GMP (gvm-tools)
gvm-cli --gmp-username admin --gmp-password '<PASS>' socket --xml \\
  "<create_task>
     <name>VLAN10-Servers-Full</name>
     <config id='daba56c8-73ec-11df-a475-002264764cea'/>
     <target id='<TARGET_ID>'/>
     <schedule id='<SCHEDULE_ID>'/>
   </create_task>"

gvm-cli ... --xml "<start_task task_id='<TASK_ID>'/>"
gvm-cli ... --xml "<get_tasks task_id='<TASK_ID>'/>"`,
    stepsPt: [
      "Cria uma tarefa por VLAN, para os relatórios ficarem separados por zona de rede.",
      "Usa Full and fast nas VLANs 10/20/30 e uma config reduzida e sem testes destrutivos na VLAN 50 (OT).",
      "Agenda scans completos ao fim de semana e scans rápidos de portas durante a semana.",
      "Limita Maximum concurrently scanned hosts (ex.: 8) e NVTs por host (ex.: 4) para não saturar o MikroTik.",
      "Adiciona o IP do scanner a uma allowlist no motor SOAR — senão o próprio scan gera bloqueio.",
      "Ativa Add results to Assets para alimentar o inventário de ativos e comparar scans no tempo.",
    ],
    stepsEn: [
      "Create one task per VLAN so reports stay separated by network zone.",
      "Use Full and fast on VLANs 10/20/30 and a reduced, non-destructive config on VLAN 50 (OT).",
      "Schedule full scans at the weekend and quick port scans during the week.",
      "Cap Maximum concurrently scanned hosts (e.g. 8) and NVTs per host (e.g. 4) so the MikroTik is not saturated.",
      "Add the scanner IP to a SOAR allowlist — otherwise the scan itself triggers a block.",
      "Enable Add results to Assets to feed the asset inventory and compare scans over time.",
    ],
  },
  {
    id: "api",
    titlePt: "Automação via GMP e integração com o laboratório",
    titleEn: "Automation via GMP and lab integration",
    introPt: "O protocolo GMP (XML sobre socket/TLS) permite lançar scans, exportar relatórios e alimentar o SIEM e o registo de risco sem tocar na interface web.",
    introEn: "The GMP protocol (XML over socket/TLS) lets you launch scans, export reports and feed the SIEM and risk register without touching the web UI.",
    code: `pip install gvm-tools

# exportar relatório em CSV para o dossiê de auditoria
gvm-script --gmp-username admin --gmp-password '<PASS>' socket export.gmp.py

# exportar em XML e enviar para o SIEM
gvm-cli socket --xml \\
  "<get_reports report_id='<ID>' format_id='c1645568-627a-11e3-a660-406186ea4fc5'/>" \\
  > relatorio.csv`,
    stepsPt: [
      "Instala o gvm-tools na máquina de gestão (VLAN 5) e liga por socket local ou TLS 9390.",
      "Cria um utilizador GMP dedicado com permissões só de leitura para a automação de relatórios.",
      "Exporta CSV/XML após cada scan e guarda-o com data no dossiê de evidências.",
      "Envia o XML para o Wazuh/Elastic para correlacionar vulnerabilidades com alertas de deteção.",
      "Alimenta o Registo de Risco com os achados críticos e liga-os aos prazos SLA de patching.",
      "Nunca guardes credenciais no script — usa variáveis de ambiente ou o cofre.",
    ],
    stepsEn: [
      "Install gvm-tools on the management box (VLAN 5) and connect over local socket or TLS 9390.",
      "Create a dedicated read-only GMP user for report automation.",
      "Export CSV/XML after each scan and store it, dated, in the evidence dossier.",
      "Ship the XML into Wazuh/Elastic to correlate vulnerabilities with detection alerts.",
      "Feed critical findings into the Risk Register and link them to the patching SLA deadlines.",
      "Never hardcode credentials in the script — use environment variables or the vault.",
    ],
  },
];

/** Relatórios e vistas nativas, e o que ler em cada. */
export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "Dashboards → Scans", pt: "Tarefas por estado, severidade dos últimos relatórios e tendência de achados.", en: "Tasks by status, severity of recent reports and finding trend.", readPt: "Se a contagem de High cair para zero de um dia para o outro, suspeita de scan falhado, não de sistema corrigido.", readEn: "If the High count drops to zero overnight, suspect a failed scan, not a fixed system." },
  { name: "Scans → Reports", pt: "Lista de relatórios por tarefa, com data, duração e severidade máxima.", en: "Reports per task, with date, duration and max severity.", readPt: "Compara dois relatórios da mesma tarefa (Delta report) para ver o que foi corrigido e o que apareceu.", readEn: "Diff two reports of the same task (Delta report) to see what was fixed and what appeared." },
  { name: "Scans → Results", pt: "Achados individuais com CVSS, QoD, host, porta e NVT que os detetou.", en: "Individual findings with CVSS, QoD, host, port and the NVT that found them.", readPt: "Filtra qod>=70 antes de reportar: abaixo disso a confiança da deteção é baixa.", readEn: "Filter qod>=70 before reporting: below that, detection confidence is low." },
  { name: "Assets → Hosts / Operating Systems", pt: "Inventário construído a partir dos scans, com severidade agregada por host.", en: "Inventory built from scans, with severity aggregated per host.", readPt: "Hosts que aparecem aqui e não no teu CMDB são shadow IT — trata isso primeiro.", readEn: "Hosts here that are missing from your CMDB are shadow IT — deal with that first." },
  { name: "SecInfo → NVTs / CVEs / CERT", pt: "Base de conhecimento: testes disponíveis, CVEs do SCAP e avisos CERT.", en: "Knowledge base: available tests, SCAP CVEs and CERT advisories.", readPt: "Usa o SecInfo para justificar a severidade de um achado num relatório executivo.", readEn: "Use SecInfo to justify a finding's severity in an executive report." },
  { name: "Administration → Feed Status", pt: "Data e versão dos feeds NVT, SCAP e CERT.", en: "Date and version of the NVT, SCAP and CERT feeds.", readPt: "Feed com mais de 7 dias invalida o relatório para efeitos de auditoria.", readEn: "A feed older than 7 days invalidates the report for audit purposes." },
];

/** Fluxo de um scan, ponta a ponta. */
export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1. Alvo", pt: "Defines o alvo (gama IP da VLAN), a lista de portas e as exclusões (kill switch, honeypot, OT).", en: "You define the target (VLAN IP range), the port list and the exclusions (kill switch, honeypot, OT)." },
  { step: "2. Alive test", pt: "O scanner determina que hosts estão vivos (ICMP, ARP, TCP ACK) antes de gastar tempo com testes.", en: "The scanner determines which hosts are alive (ICMP, ARP, TCP ACK) before spending time on tests." },
  { step: "3. Deteção de portas e serviços", pt: "Port scan e service detection identificam versões de serviços e sistemas operativos.", en: "Port scan and service detection identify service versions and operating systems." },
  { step: "4. Execução de NVTs", pt: "Os testes correm por família; com credenciais, os Local Security Checks enumeram pacotes e patches.", en: "Tests run per family; with credentials, Local Security Checks enumerate packages and patches." },
  { step: "5. Resultado + QoD", pt: "Cada achado recebe CVSS, severidade e um Quality of Detection (0–100%) que mede a confiança.", en: "Each finding gets a CVSS score, a severity and a Quality of Detection (0–100%) confidence value." },
  { step: "6. Relatório", pt: "O gvmd agrega os resultados num relatório exportável em PDF, CSV, XML ou formato ARF.", en: "gvmd aggregates the results into a report exportable as PDF, CSV, XML or ARF." },
  { step: "7. Overrides e notas", pt: "Falsos positivos e riscos aceites são tratados com Overrides (mudar severidade) e Notes (contexto).", en: "False positives and accepted risks are handled with Overrides (change severity) and Notes (context)." },
  { step: "8. Remediação e SLA", pt: "Os achados entram no processo de patching com prazos por severidade (e override KEV) e voltam a ser scaneados para validação.", en: "Findings enter the patching process with severity-based deadlines (and KEV override) and are rescanned for validation." },
];

/** Configurações de scan, NVTs e afinação. */
export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "configs",
    titlePt: "Configurações de scan: qual usar e quando",
    titleEn: "Scan configs: which to use and when",
    introPt: "A configuração define que famílias de NVTs correm e com que agressividade. Escolher mal produz scans de 12 horas ou serviços em baixo.",
    introEn: "The config defines which NVT families run and how aggressively. A bad choice means 12-hour scans or downed services.",
    stepsPt: [
      "Base: apenas deteção de portas e serviços — útil para inventário rápido de uma VLAN.",
      "Discovery: identifica hosts, SO e serviços sem testar vulnerabilidades — ideal para mapear o laboratório.",
      "Full and fast: a escolha padrão — usa os NVTs otimizados com base na informação já recolhida.",
      "Full and very deep: testa mesmo sem informação prévia; muito lento, só para um host crítico.",
      "System Discovery: enumeração de sistemas para popular a lista de ativos.",
      "Clona sempre uma config antes de a editar — as configs de fábrica são substituídas nas atualizações do feed.",
      "Na VLAN 50 (OT) desativa as famílias Denial of Service e Brute force: um PLC pode parar com um único teste.",
    ],
    stepsEn: [
      "Base: port and service detection only — handy for a quick VLAN inventory.",
      "Discovery: identifies hosts, OS and services without testing vulnerabilities — ideal for mapping the lab.",
      "Full and fast: the default choice — runs optimised NVTs based on already gathered information.",
      "Full and very deep: tests even without prior information; very slow, use on one critical host only.",
      "System Discovery: system enumeration to populate the asset list.",
      "Always clone a config before editing it — factory configs are replaced by feed updates.",
      "On VLAN 50 (OT) disable the Denial of Service and Brute force families: one test can halt a PLC.",
    ],
  },
  {
    id: "qod",
    titlePt: "Severidade, CVSS e Quality of Detection (QoD)",
    titleEn: "Severity, CVSS and Quality of Detection (QoD)",
    introPt: "O QoD é a característica que distingue o OpenVAS de muitos scanners: mede a confiança da deteção, não a gravidade.",
    introEn: "QoD is what sets OpenVAS apart from many scanners: it measures detection confidence, not severity.",
    code: `Severidade (CVSS v3):
  Critical  9.0 – 10.0
  High      7.0 – 8.9
  Medium    4.0 – 6.9
  Low       0.1 – 3.9
  Log       0.0

QoD (Quality of Detection):
  100%  exploit confirmado
   97%  patch/versão verificada com credenciais
   80%  deteção remota fiável (padrão do filtro)
   70%  limite mínimo recomendado para reportar
   30%  apenas banner/versão — muito provável falso positivo`,
    stepsPt: [
      "Interpreta severidade e QoD sempre em conjunto: High com QoD 30% é uma pista, não um achado.",
      "O filtro por omissão do GSA é qod>=70 — ao baixá-lo esperas mais ruído, não mais segurança.",
      "Prioriza Critical/High com QoD ≥ 97% (confirmado com credenciais) para o primeiro ciclo de patching.",
      "Cruza os CVE dos achados com a lista KEV da CISA: KEV força o prazo mais curto, mesmo com CVSS médio.",
      "Considera o contexto de exposição: um Medium na DMZ (VLAN 20) supera um High numa VLAN isolada.",
      "Alimenta a calculadora de SLA de vulnerabilidades com severidade, KEV e data de deteção.",
    ],
    stepsEn: [
      "Always read severity and QoD together: a High with QoD 30% is a lead, not a finding.",
      "The default GSA filter is qod>=70 — lowering it brings more noise, not more security.",
      "Prioritise Critical/High with QoD ≥ 97% (credentialed confirmation) for the first patch cycle.",
      "Cross-check finding CVEs against the CISA KEV list: KEV forces the shortest deadline even at medium CVSS.",
      "Weigh exposure context: a Medium in the DMZ (VLAN 20) outranks a High on an isolated VLAN.",
      "Feed severity, KEV status and detection date into the vulnerability SLA calculator.",
    ],
  },
  {
    id: "overrides",
    titlePt: "Overrides, notas e falsos positivos",
    titleEn: "Overrides, notes and false positives",
    introPt: "Nunca apagas um achado: documentas. O Override altera a severidade com justificação e o Note acrescenta contexto operacional.",
    introEn: "You never delete a finding: you document it. An Override changes severity with justification, a Note adds operational context.",
    code: `# Override típico de falso positivo
NVT      : 1.3.6.1.4.1.25623.1.0.XXXXX
Hosts    : 10.10.10.25
Port     : 443/tcp
New sev. : False Positive
Validade : 90 dias
Texto    : "Cipher reportado não está ativo — confirmado com
            nmap --script ssl-enum-ciphers em 2026-09-16. Rever em 90 dias."`,
    stepsPt: [
      "Reproduz o achado manualmente antes de o classificar como falso positivo (nmap, curl, openssl s_client).",
      "Cria o Override com âmbito mínimo: aquele NVT, aquele host, aquela porta — nunca global.",
      "Escreve sempre a justificação, a evidência e a data no texto do Override.",
      "Define validade (ex.: 90 dias) para o Override expirar e o achado reaparecer para revisão.",
      "Usa Notes para riscos aceites com compensação (ex.: sistema legado atrás de segmentação).",
      "Revê overrides trimestralmente — um override esquecido é uma vulnerabilidade escondida.",
      "Liga cada risco aceite ao Registo de Risco e ao plano de tratamento (RTP).",
    ],
    stepsEn: [
      "Reproduce the finding manually before calling it a false positive (nmap, curl, openssl s_client).",
      "Create the Override with the narrowest scope: that NVT, that host, that port — never global.",
      "Always write the justification, the evidence and the date in the Override text.",
      "Set an expiry (e.g. 90 days) so the Override lapses and the finding returns for review.",
      "Use Notes for accepted risks with compensating controls (e.g. legacy system behind segmentation).",
      "Review overrides quarterly — a forgotten override is a hidden vulnerability.",
      "Link every accepted risk to the Risk Register and the risk treatment plan (RTP).",
    ],
  },
  {
    id: "nasl",
    titlePt: "Escrever um NVT próprio em NASL",
    titleEn: "Writing your own NVT in NASL",
    introPt: "Para verificações específicas do laboratório (banner interno, ficheiro de configuração próprio) escreves um plugin NASL local.",
    introEn: "For lab-specific checks (an internal banner, a bespoke config file) you write a local NASL plugin.",
    code: `# /var/lib/openvas/plugins/lab_banner_check.nasl
if (description) {
  script_oid("1.3.6.1.4.1.25623.1.0.900001");
  script_version("2026-09-16");
  script_name("LAB: banner de gestão exposto");
  script_category(ACT_GATHER_INFO);
  script_family("General");
  script_cvss_base("5.0");
  script_dependencies("find_service.nasl");
  script_require_ports("Services/www", 80);
  exit(0);
}
include("http_func.inc");
port = get_http_port(default:80);
res = http_get_cache(item:"/", port:port);
if ("LAB-MGMT" >< res) {
  security_message(port:port, data:"Banner de gestão LAB-MGMT exposto.");
}`,
    stepsPt: [
      "Reserva um OID no teu próprio ramo (…1.0.9000xx) para não colidir com os NVTs do feed.",
      "Coloca o ficheiro em /var/lib/openvas/plugins e corre openvas --update-vt-info.",
      "Reinicia ospd-openvas e confirma que o NVT aparece em SecInfo → NVTs.",
      "Testa num único host antes de o incluir numa configuração de scan clonada.",
      "Usa ACT_GATHER_INFO para testes passivos; ACT_DESTRUCTIVE_ATTACK apenas em ambiente descartável.",
      "Versiona os teus NVTs em Git — fazem parte da engenharia de deteção do laboratório.",
    ],
    stepsEn: [
      "Reserve an OID in your own branch (…1.0.9000xx) so it never collides with feed NVTs.",
      "Drop the file in /var/lib/openvas/plugins and run openvas --update-vt-info.",
      "Restart ospd-openvas and confirm the NVT shows in SecInfo → NVTs.",
      "Test on a single host before adding it to a cloned scan config.",
      "Use ACT_GATHER_INFO for passive checks; ACT_DESTRUCTIVE_ATTACK only in a disposable environment.",
      "Version your NVTs in Git — they are part of the lab's detection engineering.",
    ],
  },
  {
    id: "remediation",
    titlePt: "Do achado à remediação: ciclo fechado",
    titleEn: "From finding to remediation: closing the loop",
    introPt: "Um scanner só tem valor se o relatório terminar em patch aplicado e re-scan de validação, dentro do prazo de SLA.",
    introEn: "A scanner only pays off if the report ends in an applied patch and a validation rescan, within the SLA deadline.",
    stepsPt: [
      "Exporta o relatório filtrado por qod>=70 e severidade ≥ Medium.",
      "Agrupa os achados por pacote/componente — um patch corrige normalmente vários CVE.",
      "Atribui prazos com a calculadora de SLA de vulnerabilidades (Critical 7d, High 30d, com override KEV).",
      "Abre um pedido de mudança por grupo de patches e testa primeiro na VLAN 99 (RANGE).",
      "Aplica em janela de manutenção e corre um Delta report para provar o fecho.",
      "Se o achado permanecer, confirma se o serviço foi reiniciado — muitos patches só contam após reboot.",
      "Registra a evidência (relatório antes/depois) no dossiê de auditoria NIS2/ISO 27001.",
    ],
    stepsEn: [
      "Export the report filtered by qod>=70 and severity ≥ Medium.",
      "Group findings by package/component — one patch usually fixes several CVEs.",
      "Assign deadlines with the vulnerability SLA calculator (Critical 7d, High 30d, with KEV override).",
      "Raise one change request per patch group and test on VLAN 99 (RANGE) first.",
      "Apply in a maintenance window and run a Delta report to prove closure.",
      "If the finding persists, check the service was restarted — many patches only count after reboot.",
      "File the evidence (before/after report) in the NIS2/ISO 27001 audit dossier.",
    ],
  },
];

export type ChecklistItem = { id: string; pt: string; en: string; validationPt: string; validationEn: string };
export type ChecklistPhase = { id: string; titlePt: string; titleEn: string; items: ChecklistItem[] };

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "network",
    titlePt: "Fase 1 — Rede e posicionamento do scanner",
    titleEn: "Phase 1 — Network and scanner placement",
    items: [
      { id: "ov-ip", pt: "Reservar IP fixo na VLAN 90 (SECOPS) para o scanner, ex.: 10.10.90.20/24.", en: "Reserve a static IP on VLAN 90 (SECOPS) for the scanner, e.g. 10.10.90.20/24.", validationPt: "ping 10.10.90.20 responde a partir da VLAN 5.", validationEn: "ping 10.10.90.20 replies from VLAN 5." },
      { id: "ov-routes", pt: "Abrir no MikroTik o acesso do scanner às VLANs 10, 20, 30 e 40.", en: "Allow the scanner to reach VLANs 10, 20, 30 and 40 on the MikroTik.", validationPt: "nmap -sn a cada VLAN a partir do scanner devolve hosts vivos.", validationEn: "nmap -sn against each VLAN from the scanner returns live hosts." },
      { id: "ov-gsa", pt: "Restringir o GSA (9392/TCP) às VLANs 5 (MGMT) e 90 (SECOPS).", en: "Restrict the GSA (9392/TCP) to VLAN 5 (MGMT) and VLAN 90 (SECOPS).", validationPt: "Acesso a https://10.10.90.20:9392 falha a partir da VLAN 30.", validationEn: "https://10.10.90.20:9392 is unreachable from VLAN 30." },
      { id: "ov-allowlist", pt: "Adicionar o IP do scanner à allowlist do motor SOAR e das regras de brute force.", en: "Add the scanner IP to the SOAR engine allowlist and to the brute force rules.", validationPt: "Scan completo não gera bloqueio automático do próprio scanner.", validationEn: "A full scan does not trigger an automatic block of the scanner itself." },
      { id: "ov-exclude", pt: "Excluir kill switch, honeypot e equipamentos OT frágeis das listas de alvos.", en: "Exclude the kill switch, honeypot and fragile OT gear from the target lists.", validationPt: "Lista de exclusões documentada e presente em cada alvo.", validationEn: "The exclusion list is documented and present on every target." },
    ],
  },
  {
    id: "install",
    titlePt: "Fase 2 — Instalação e feeds",
    titleEn: "Phase 2 — Install and feeds",
    items: [
      { id: "ov-setup", pt: "Instalar o Greenbone Community Edition e correr gvm-setup.", en: "Install Greenbone Community Edition and run gvm-setup.", validationPt: "gvm-check-setup termina com todos os passos OK.", validationEn: "gvm-check-setup finishes with every step OK." },
      { id: "ov-feeds", pt: "Sincronizar os feeds NVT, SCAP e CERT e agendar a atualização diária.", en: "Sync the NVT, SCAP and CERT feeds and schedule the daily update.", validationPt: "Feed Status mostra os três feeds Current com data de hoje.", validationEn: "Feed Status shows all three feeds Current with today's date." },
      { id: "ov-users", pt: "Criar utilizadores separados: admin, analista (read-only) e conta de automação GMP.", en: "Create separate users: admin, read-only analyst and a GMP automation account.", validationPt: "O analista não consegue criar nem apagar tarefas.", validationEn: "The analyst cannot create or delete tasks." },
      { id: "ov-tls", pt: "Substituir o certificado autoassinado do GSA por um da CA interna.", en: "Replace the GSA self-signed certificate with one from the internal CA.", validationPt: "Navegador na VLAN 5 abre o GSA sem aviso de certificado.", validationEn: "A browser on VLAN 5 opens the GSA with no certificate warning." },
      { id: "ov-backup", pt: "Agendar backup da base PostgreSQL do gvmd para o TrueNAS (VLAN 40).", en: "Schedule a PostgreSQL gvmd database backup to TrueNAS (VLAN 40).", validationPt: "Restauro de teste do dump conclui com histórico de scans intacto.", validationEn: "A test restore of the dump completes with the scan history intact." },
    ],
  },
  {
    id: "targets",
    titlePt: "Fase 3 — Alvos, credenciais e tarefas",
    titleEn: "Phase 3 — Targets, credentials and tasks",
    items: [
      { id: "ov-targets", pt: "Criar um alvo por VLAN (10, 20, 30, 40) com lista de portas adequada.", en: "Create one target per VLAN (10, 20, 30, 40) with a suitable port list.", validationPt: "Cada alvo mostra a contagem esperada de hosts vivos.", validationEn: "Each target shows the expected live host count." },
      { id: "ov-cred-ssh", pt: "Criar credencial SSH dedicada (scan-ro) para os servidores Linux.", en: "Create a dedicated SSH credential (scan-ro) for the Linux servers.", validationPt: "Relatório inclui Local Security Checks com lista de pacotes.", validationEn: "The report includes Local Security Checks with a package list." },
      { id: "ov-cred-win", pt: "Criar conta de serviço svc-gvm-scan no AD para scan autenticado em Windows.", en: "Create the svc-gvm-scan AD service account for authenticated Windows scanning.", validationPt: "Achados de patches Windows (KB) aparecem no relatório.", validationEn: "Windows patch findings (KBs) appear in the report." },
      { id: "ov-tasks", pt: "Criar tarefas por VLAN com Full and fast e config reduzida para OT.", en: "Create per-VLAN tasks with Full and fast, plus a reduced config for OT.", validationPt: "Primeiro scan de cada tarefa termina sem erros nem timeout.", validationEn: "The first scan of each task completes with no errors or timeouts." },
      { id: "ov-schedule", pt: "Agendar scan completo semanal (fim de semana) e scan rápido diário.", en: "Schedule a weekly full scan (weekend) and a daily quick scan.", validationPt: "Dois relatórios consecutivos gerados automaticamente.", validationEn: "Two consecutive reports generated automatically." },
    ],
  },
  {
    id: "analysis",
    titlePt: "Fase 4 — Análise e validação",
    titleEn: "Phase 4 — Analysis and validation",
    items: [
      { id: "ov-baseline", pt: "Estabelecer o baseline: primeiro relatório completo guardado como referência.", en: "Establish the baseline: first full report stored as reference.", validationPt: "Relatório PDF/CSV arquivado com data e versão do feed.", validationEn: "PDF/CSV report archived with date and feed version." },
      { id: "ov-qod", pt: "Filtrar por qod>=70 e severidade ≥ Medium antes de reportar.", en: "Filter by qod>=70 and severity ≥ Medium before reporting.", validationPt: "Contagem de achados reportados difere da contagem bruta.", validationEn: "The reported finding count differs from the raw count." },
      { id: "ov-fp", pt: "Validar manualmente pelo menos três achados High e documentar Overrides quando falsos.", en: "Manually validate at least three High findings and document Overrides when false.", validationPt: "Cada Override tem justificação, evidência, data e validade.", validationEn: "Every Override has justification, evidence, date and expiry." },
      { id: "ov-kev", pt: "Cruzar os CVE encontrados com a lista KEV da CISA.", en: "Cross-check the found CVEs against the CISA KEV list.", validationPt: "Achados KEV marcados com o prazo mais curto no plano de patching.", validationEn: "KEV findings tagged with the shortest deadline in the patch plan." },
      { id: "ov-siem", pt: "Exportar o XML para o Wazuh/Elastic e correlacionar com alertas de deteção.", en: "Export the XML into Wazuh/Elastic and correlate with detection alerts.", validationPt: "Um host com vulnerabilidade crítica aparece enriquecido no SIEM.", validationEn: "A host with a critical vulnerability shows enriched in the SIEM." },
      { id: "ov-delta", pt: "Após patching, correr um Delta report para provar o fecho dos achados.", en: "After patching, run a Delta report to prove the findings are closed.", validationPt: "Delta report mostra os achados como Fixed.", validationEn: "The Delta report shows the findings as Fixed." },
    ],
  },
  {
    id: "ops",
    titlePt: "Fase 5 — Operação e conformidade",
    titleEn: "Phase 5 — Operations and compliance",
    items: [
      { id: "ov-sla", pt: "Aplicar prazos de SLA por severidade (com override KEV) a todos os achados abertos.", en: "Apply severity-based SLA deadlines (with KEV override) to every open finding.", validationPt: "Nenhum achado Critical ultrapassa 7 dias sem plano documentado.", validationEn: "No Critical finding exceeds 7 days without a documented plan." },
      { id: "ov-trend", pt: "Registar a tendência mensal de achados por severidade como KPI.", en: "Record the monthly finding trend per severity as a KPI.", validationPt: "Série temporal com pelo menos 3 meses de medições.", validationEn: "Time series with at least 3 months of measurements." },
      { id: "ov-risk", pt: "Ligar os achados aceites ao Registo de Risco e ao plano de tratamento (RTP).", en: "Link accepted findings to the Risk Register and the risk treatment plan (RTP).", validationPt: "Cada risco aceite tem dono, controlo compensatório e data de revisão.", validationEn: "Every accepted risk has an owner, a compensating control and a review date." },
      { id: "ov-review", pt: "Revisão trimestral de overrides, notas e exclusões de alvos.", en: "Quarterly review of overrides, notes and target exclusions.", validationPt: "Ata de revisão com decisões e overrides removidos.", validationEn: "Review minutes with decisions and removed overrides." },
      { id: "ov-evidence", pt: "Arquivar relatórios mensais como evidência ISO 27001 A.8.8 e NIS2.", en: "Archive monthly reports as ISO 27001 A.8.8 and NIS2 evidence.", validationPt: "Dossiê com relatórios contínuos, sem meses em falta.", validationEn: "Dossier with continuous reports and no missing months." },
    ],
  },
];

/** Deck de estudo específico do separador OpenVAS. */
export const OPENVAS_FLASHCARDS: Flashcard[] = [
  { frontPt: "Que portas usa a stack Greenbone/OpenVAS?", frontEn: "Which ports does the Greenbone/OpenVAS stack use?", backPt: "9392/TCP para o GSA (interface web HTTPS) e 9390/TCP para o GMP (API XML); o scanner comunica com o gvmd por socket OSP local.", backEn: "9392/TCP for the GSA (HTTPS web UI) and 9390/TCP for GMP (XML API); the scanner talks to gvmd over a local OSP socket." },
  { frontPt: "O que é o QoD?", frontEn: "What is QoD?", backPt: "Quality of Detection: 0–100% que mede a confiança da deteção. 97–100% indica confirmação por credenciais ou exploit; ≤30% é normalmente falso positivo.", backEn: "Quality of Detection: a 0–100% confidence value. 97–100% means credentialed or exploit confirmation; ≤30% is usually a false positive." },
  { frontPt: "O que é um NVT?", frontEn: "What is an NVT?", backPt: "Network Vulnerability Test: um plugin escrito em NASL que executa uma verificação específica; o feed traz mais de 100 000 NVTs.", backEn: "Network Vulnerability Test: a NASL plugin running one specific check; the feed ships over 100,000 NVTs." },
  { frontPt: "Diferença entre Override e Note?", frontEn: "Difference between an Override and a Note?", backPt: "O Override altera a severidade de um achado (incluindo marcar False Positive) com justificação; a Note apenas acrescenta contexto sem mudar a severidade.", backEn: "An Override changes a finding's severity (including marking it False Positive) with justification; a Note only adds context without changing severity." },
  { frontPt: "Para que serve o scan autenticado?", frontEn: "What is authenticated scanning for?", backPt: "Com credenciais SSH/SMB o scanner corre Local Security Checks: enumera pacotes e patches, aumentando o QoD e reduzindo falsos positivos.", backEn: "With SSH/SMB credentials the scanner runs Local Security Checks: it enumerates packages and patches, raising QoD and cutting false positives." },
  { frontPt: "Qual a diferença entre Full and fast e Full and very deep?", frontEn: "Difference between Full and fast and Full and very deep?", backPt: "Full and fast usa a informação já recolhida para escolher NVTs (rápido); Full and very deep testa tudo sem pressupostos — muito mais lento e intrusivo.", backEn: "Full and fast uses already gathered information to select NVTs (fast); Full and very deep tests everything without assumptions — far slower and more intrusive." },
  { frontPt: "Que componente guarda alvos, tarefas e resultados?", frontEn: "Which component stores targets, tasks and results?", backPt: "O gvmd (Greenbone Vulnerability Manager), sobre PostgreSQL; o GSA é apenas a interface e o openvas-scanner executa os testes.", backEn: "gvmd (Greenbone Vulnerability Manager) on PostgreSQL; the GSA is only the UI and openvas-scanner runs the tests." },
  { frontPt: "O que é o Alive Test?", frontEn: "What is the Alive Test?", backPt: "Método usado para decidir se um host está vivo (ICMP, ARP, TCP ACK, ou Consider Alive) antes de correr NVTs.", backEn: "The method used to decide whether a host is alive (ICMP, ARP, TCP ACK, or Consider Alive) before running NVTs." },
  { frontPt: "Porque não se deve editar uma configuração de scan de fábrica?", frontEn: "Why should you not edit a factory scan config?", backPt: "As configs de fábrica são substituídas nas atualizações do feed; deve-se cloná-las e editar a cópia.", backEn: "Factory configs are replaced by feed updates; clone them and edit the copy instead." },
  { frontPt: "Que famílias de NVT desativar em ambiente OT?", frontEn: "Which NVT families should be disabled in OT environments?", backPt: "Denial of Service e Brute force — um único teste pode parar um PLC ou saturar um controlador industrial.", backEn: "Denial of Service and Brute force — a single test can halt a PLC or saturate an industrial controller." },
  { frontPt: "O que é um Delta report?", frontEn: "What is a Delta report?", backPt: "A comparação entre dois relatórios da mesma tarefa: mostra achados novos, corrigidos (Fixed) e persistentes — é a prova de remediação.", backEn: "A comparison of two reports from the same task: it shows new, fixed and persistent findings — the remediation evidence." },
  { frontPt: "Como priorizar achados além do CVSS?", frontEn: "How to prioritise findings beyond CVSS?", backPt: "Combinar CVSS + QoD + exposição (DMZ vs VLAN isolada) + presença na lista KEV da CISA, que força o prazo mais curto.", backEn: "Combine CVSS + QoD + exposure (DMZ vs isolated VLAN) + presence on the CISA KEV list, which forces the shortest deadline." },
];

export const OPENVAS_QUIZ: QuizQuestion[] = [
  { questionPt: "Que porta serve a interface web do Greenbone (GSA)?", questionEn: "Which port serves the Greenbone web UI (GSA)?", options: [{ pt: "9392/TCP", en: "9392/TCP" }, { pt: "9390/TCP", en: "9390/TCP" }, { pt: "5601/TCP", en: "5601/TCP" }, { pt: "443/TCP", en: "443/TCP" }], correctIndex: 0, explanationPt: "9392/TCP é o GSA; 9390/TCP é o GMP (API XML).", explanationEn: "9392/TCP is the GSA; 9390/TCP is GMP (the XML API)." },
  { questionPt: "O que mede o QoD?", questionEn: "What does QoD measure?", options: [{ pt: "A confiança da deteção", en: "Detection confidence" }, { pt: "A gravidade da vulnerabilidade", en: "Vulnerability severity" }, { pt: "A duração do scan", en: "Scan duration" }, { pt: "O impacto no negócio", en: "Business impact" }], correctIndex: 0, explanationPt: "QoD é confiança na deteção; a gravidade é dada pelo CVSS.", explanationEn: "QoD is detection confidence; severity comes from CVSS." },
  { questionPt: "Que valor de QoD indica confirmação por credenciais/versão de patch?", questionEn: "Which QoD value indicates credentialed/patch-version confirmation?", options: [{ pt: "97%", en: "97%" }, { pt: "70%", en: "70%" }, { pt: "50%", en: "50%" }, { pt: "30%", en: "30%" }], correctIndex: 0, explanationPt: "97% corresponde a verificação do patch/versão com credenciais; 100% a exploit confirmado.", explanationEn: "97% maps to credentialed patch/version verification; 100% to a confirmed exploit." },
  { questionPt: "Em que linguagem se escrevem os NVTs?", questionEn: "Which language are NVTs written in?", options: [{ pt: "NASL", en: "NASL" }, { pt: "Sigma", en: "Sigma" }, { pt: "YARA", en: "YARA" }, { pt: "KQL", en: "KQL" }], correctIndex: 0, explanationPt: "NASL (Nessus Attack Scripting Language) é a linguagem dos plugins do OpenVAS.", explanationEn: "NASL (Nessus Attack Scripting Language) is the OpenVAS plugin language." },
  { questionPt: "Qual a forma correta de tratar um falso positivo confirmado?", questionEn: "What is the correct way to handle a confirmed false positive?", options: [{ pt: "Criar um Override com justificação e validade", en: "Create an Override with justification and expiry" }, { pt: "Apagar o resultado", en: "Delete the result" }, { pt: "Desativar o NVT globalmente", en: "Disable the NVT globally" }, { pt: "Remover o host do alvo", en: "Remove the host from the target" }], correctIndex: 0, explanationPt: "O Override documenta a decisão, mantém o histórico e pode expirar para revisão.", explanationEn: "The Override documents the decision, keeps history and can expire for review." },
  { questionPt: "Que componente executa efetivamente os testes contra os alvos?", questionEn: "Which component actually runs the tests against the targets?", options: [{ pt: "openvas-scanner (via ospd-openvas)", en: "openvas-scanner (via ospd-openvas)" }, { pt: "gvmd", en: "gvmd" }, { pt: "GSA", en: "GSA" }, { pt: "PostgreSQL", en: "PostgreSQL" }], correctIndex: 0, explanationPt: "O gvmd orquestra e guarda; o openvas-scanner executa os NVTs.", explanationEn: "gvmd orchestrates and stores; openvas-scanner executes the NVTs." },
  { questionPt: "No laboratório, em que VLAN deve ficar o scanner?", questionEn: "In the lab, which VLAN should host the scanner?", options: [{ pt: "VLAN 90 (SECOPS)", en: "VLAN 90 (SECOPS)" }, { pt: "VLAN 30 (WORKSTATIONS)", en: "VLAN 30 (WORKSTATIONS)" }, { pt: "VLAN 99 (RANGE)", en: "VLAN 99 (RANGE)" }, { pt: "VLAN 50 (OT)", en: "VLAN 50 (OT)" }], correctIndex: 0, explanationPt: "A VLAN 90 (SECOPS) tem alcance controlado às restantes VLANs a analisar.", explanationEn: "VLAN 90 (SECOPS) has controlled reach to the other VLANs under assessment." },
  { questionPt: "Que famílias de NVT devem ser desativadas ao analisar equipamento OT?", questionEn: "Which NVT families should be disabled when scanning OT gear?", options: [{ pt: "Denial of Service e Brute force", en: "Denial of Service and Brute force" }, { pt: "Product detection", en: "Product detection" }, { pt: "Web Servers", en: "Web Servers" }, { pt: "General", en: "General" }], correctIndex: 0, explanationPt: "Estes testes podem parar um PLC; em OT usa-se sempre configuração não destrutiva.", explanationEn: "Those tests can halt a PLC; OT always requires a non-destructive config." },
  { questionPt: "O que prova que uma vulnerabilidade foi efetivamente corrigida?", questionEn: "What proves a vulnerability was actually fixed?", options: [{ pt: "Um Delta report com o achado como Fixed", en: "A Delta report showing the finding as Fixed" }, { pt: "O ticket de mudança fechado", en: "A closed change ticket" }, { pt: "Um Override de falso positivo", en: "A false-positive Override" }, { pt: "A atualização do feed", en: "The feed update" }], correctIndex: 0, explanationPt: "Só o re-scan comparado (Delta report) constitui evidência técnica de fecho.", explanationEn: "Only a compared rescan (Delta report) is technical evidence of closure." },
  { questionPt: "Qual o efeito de um feed desatualizado há semanas?", questionEn: "What is the effect of a feed that is weeks out of date?", options: [{ pt: "Vulnerabilidades recentes não são testadas", en: "Recent vulnerabilities are never tested" }, { pt: "O scan fica mais lento", en: "The scan gets slower" }, { pt: "O QoD sobe artificialmente", en: "QoD rises artificially" }, { pt: "Os alvos deixam de responder", en: "Targets stop responding" }], correctIndex: 0, explanationPt: "Sem NVTs novos, o relatório dá um falso sentido de segurança e não serve de evidência.", explanationEn: "Without new NVTs the report gives false assurance and is not valid evidence." },
];
