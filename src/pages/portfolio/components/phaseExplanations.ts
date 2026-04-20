/**
 * Per-item pedagogical explanations for the Blue Team / Purple Team / OffSec
 * phase pages. Kept inline (not in the central JSON catalogue) because each
 * entry is highly specific to a single command/tool combination and would
 * pollute the global namespace.
 *
 * Each explanation answers four questions:
 *  - What it is / does
 *  - What it prevents (defensive perspective)
 *  - How to improve / best practices
 *  - Legal / ethical reminder
 */

import type { ToolExplanation } from "@/shared/lib/toolExplanations";

type Mini = {
  whatPt: string; whatEn: string;
  preventsPt: string; preventsEn: string;
  bestPt: string[]; bestEn: string[];
};

/** Convert the lightweight Mini shape into the full ToolExplanation. */
export function explain(m: Mini): ToolExplanation {
  return {
    whatPt: m.whatPt,
    whatEn: m.whatEn,
    preventsPt: m.preventsPt,
    preventsEn: m.preventsEn,
    howToPt: "",
    howToEn: "",
    howToBulletsPt: m.bestPt,
    howToBulletsEn: m.bestEn,
  };
}

/* ============================================================
 * BLUE TEAM — Threat Hunting
 * ============================================================ */
export const TH = {
  mitre: explain({
    whatPt: "MITRE ATT&CK é uma taxonomia pública de tácticas, técnicas e procedimentos (TTPs) usados por atacantes reais. Serve para estruturar hipóteses de hunting.",
    whatEn: "MITRE ATT&CK is a public taxonomy of tactics, techniques and procedures (TTPs) used by real attackers. It is used to structure hunting hypotheses.",
    preventsPt: "Reduz pontos cegos defensivos ao garantir que cada TTP relevante para o teu sector tem pelo menos uma deteção.",
    preventsEn: "Reduces defensive blind spots by ensuring every TTP relevant to your sector has at least one detection.",
    bestPt: ["Mapeia hipóteses a IDs ATT&CK (ex.: T1059.001).", "Usa o ATT&CK Navigator para visualizar coverage.", "Revê o catálogo trimestralmente — ATT&CK evolui."],
    bestEn: ["Map hypotheses to ATT&CK IDs (e.g. T1059.001).", "Use ATT&CK Navigator to visualise coverage.", "Review the catalogue quarterly — ATT&CK evolves."],
  }),
  diamond: explain({
    whatPt: "O Modelo Diamond enquadra um incidente em 4 vértices: Adversário, Capacidade, Infraestrutura, Vítima. Útil para correlacionar eventos.",
    whatEn: "The Diamond Model frames an incident in 4 vertices: Adversary, Capability, Infrastructure, Victim. Useful for correlating events.",
    preventsPt: "Evita análises superficiais — força o analista a considerar todos os ângulos antes de declarar uma hunt encerrada.",
    preventsEn: "Prevents shallow analysis — forces the analyst to consider all angles before closing a hunt.",
    bestPt: ["Para cada hipótese preenche os 4 vértices.", "Pivot entre vértices (ex.: IOC → infra → adversário).", "Documenta para futuros analistas."],
    bestEn: ["For each hypothesis fill all 4 vertices.", "Pivot across vertices (e.g. IOC → infra → adversary).", "Document for future analysts."],
  }),
  sigma: explain({
    whatPt: "Sigma é uma linguagem YAML vendor-neutral para escrever regras de deteção. Pode ser convertida para SPL, KQL, Elastic, etc.",
    whatEn: "Sigma is a vendor-neutral YAML language for writing detection rules. Can be converted to SPL, KQL, Elastic, etc.",
    preventsPt: "Evita lock-in num único SIEM e permite partilhar deteções com a comunidade.",
    preventsEn: "Avoids lock-in to a single SIEM and lets you share detections with the community.",
    bestPt: ["Versiona as regras em Git (detection-as-code).", "Inclui campo `level:` e `falsepositives:` em cada regra.", "Testa com Atomic Red Team antes de produção."],
    bestEn: ["Version rules in Git (detection-as-code).", "Include `level:` and `falsepositives:` in every rule.", "Test with Atomic Red Team before production."],
  }),
  kql: explain({
    whatPt: "Kusto Query Language (KQL) é a linguagem do Microsoft Defender / Sentinel para correr queries em telemetria.",
    whatEn: "Kusto Query Language (KQL) is Microsoft Defender / Sentinel's language to query telemetry.",
    preventsPt: "Permite caçar comportamentos malicious-by-default que regras estáticas não apanham (ex.: PowerShell encoded).",
    preventsEn: "Lets you hunt for default-malicious behaviour that static rules miss (e.g. encoded PowerShell).",
    bestPt: ["Filtra cedo (DeviceProcessEvents → where) para reduzir custo.", "Usa `project` para limitar colunas.", "Guarda queries úteis como `saved searches` partilhadas."],
    bestEn: ["Filter early (DeviceProcessEvents → where) to reduce cost.", "Use `project` to limit columns.", "Save useful queries as shared `saved searches`."],
  }),
  spl: explain({
    whatPt: "Search Processing Language (SPL) é a linguagem do Splunk. Modelo pipe-based: `index=... | stats ... | where ...`.",
    whatEn: "Search Processing Language (SPL) is Splunk's language. Pipe-based model: `index=... | stats ... | where ...`.",
    preventsPt: "Permite stats e correlações complexas que regras simples não suportam.",
    preventsEn: "Enables stats and complex correlations that simple rules can't support.",
    bestPt: ["Define `index=` específico em vez de `*` (custo!).", "Usa `tstats` em data models acelerados quando possível.", "Salva como Saved Search com schedule + alert."],
    bestEn: ["Define a specific `index=` instead of `*` (cost!).", "Use `tstats` on accelerated data models when possible.", "Save as a Saved Search with schedule + alert."],
  }),
  wazuh: explain({
    whatPt: "Wazuh é um XDR/SIEM open-source com agentes em endpoints e manager central. Inclui regras OOTB para FIM, vulnerabilidades, MITRE.",
    whatEn: "Wazuh is an open-source XDR/SIEM with endpoint agents and a central manager. Ships with OOTB rules for FIM, vulns, MITRE.",
    preventsPt: "Detecta alterações não autorizadas a ficheiros, processos suspeitos e desvios de baseline.",
    preventsEn: "Detects unauthorized file changes, suspicious processes and baseline drifts.",
    bestPt: ["Habilita FIM em diretórios críticos (/etc, C:\\Windows\\System32).", "Liga ao Threat Intel via integração MISP.", "Encaminha alerts para Slack/Teams."],
    bestEn: ["Enable FIM on critical dirs (/etc, C:\\Windows\\System32).", "Connect to threat intel via MISP integration.", "Forward alerts to Slack/Teams."],
  }),
  elk: explain({
    whatPt: "ELK Stack (Elasticsearch + Logstash + Kibana) é a solução de pesquisa/visualização de logs mais comum em SOCs.",
    whatEn: "ELK Stack (Elasticsearch + Logstash + Kibana) is the most common log search/visualization stack in SOCs.",
    preventsPt: "Sem indexação central, a deteção de incidentes complexos torna-se impossível.",
    preventsEn: "Without central indexing, detecting complex incidents becomes impossible.",
    bestPt: ["Define ILM (Index Lifecycle Management) para reter 90+ dias.", "Encripta TLS entre Beats e Logstash.", "Restringe acesso ao Kibana com SSO/RBAC."],
    bestEn: ["Define ILM (Index Lifecycle Management) to retain 90+ days.", "Encrypt TLS between Beats and Logstash.", "Restrict Kibana access via SSO/RBAC."],
  }),
  sysmon: explain({
    whatPt: "Sysmon é um driver Windows da Sysinternals que produz telemetria detalhada (process create, network, hash, named pipes).",
    whatEn: "Sysmon is a Sysinternals Windows driver that produces detailed telemetry (process create, network, hash, named pipes).",
    preventsPt: "Sem Sysmon, perdes o EventID 1 (Process Create) com command-line completa — base para deteções modernas.",
    preventsEn: "Without Sysmon you lose EventID 1 (Process Create) with full command-line — basis for modern detections.",
    bestPt: ["Usa o config @SwiftOnSecurity como ponto de partida.", "Encaminha para Wazuh/ELK via Winlogbeat.", "Revê regras de exclusão para evitar gaps."],
    bestEn: ["Start from @SwiftOnSecurity config.", "Forward via Winlogbeat to Wazuh/ELK.", "Review exclusion rules to avoid gaps."],
  }),
  huntpedia: explain({
    whatPt: "Huntpedia é um catálogo aberto de hipóteses de hunting (TaHiTI, PEAK frameworks).",
    whatEn: "Huntpedia is an open catalogue of hunting hypotheses (TaHiTI, PEAK frameworks).",
    preventsPt: "Evita reinventar a roda — milhares de TTPs já têm playbook documentado.",
    preventsEn: "Avoids reinventing the wheel — thousands of TTPs already have documented playbooks.",
    bestPt: ["Usa um framework formal (TaHiTI) para tracking.", "Documenta resultado: Found / Not Found / Inconclusive.", "Partilha com a comunidade interna."],
    bestEn: ["Use a formal framework (TaHiTI) for tracking.", "Document outcome: Found / Not Found / Inconclusive.", "Share with internal community."],
  }),
  jupyter: explain({
    whatPt: "Jupyter Notebooks com pandas + msticpy permitem análise reproduzível de logs e queries forenses.",
    whatEn: "Jupyter notebooks with pandas + msticpy enable reproducible analysis of logs and forensic queries.",
    preventsPt: "Análises ad-hoc em Excel não são reproduzíveis nem auditáveis.",
    preventsEn: "Ad-hoc analyses in Excel are not reproducible or auditable.",
    bestPt: ["Versiona notebooks em Git.", "Limpa outputs antes de commit (jupyter nbconvert --clear-output).", "Nunca incluas IOCs reais em notebooks públicos."],
    bestEn: ["Version notebooks in Git.", "Clear outputs before commit (jupyter nbconvert --clear-output).", "Never include real IOCs in public notebooks."],
  }),
  hayabusa: explain({
    whatPt: "Hayabusa é um hunter rápido em Rust para Windows EVTX, com ~3000 regras Sigma incluídas.",
    whatEn: "Hayabusa is a fast Rust-based Windows EVTX hunter shipping with ~3000 bundled Sigma rules.",
    preventsPt: "Substitui dezenas de scripts ad-hoc por uma timeline única e priorizada.",
    preventsEn: "Replaces dozens of ad-hoc scripts with a single prioritised timeline.",
    bestPt: ["Corre `hayabusa csv-timeline -d evtx/` para CSV.", "Filtra por nível `critical|high`.", "Combina com Timeline Explorer."],
    bestEn: ["Run `hayabusa csv-timeline -d evtx/` for CSV.", "Filter by `critical|high` level.", "Combine with Timeline Explorer."],
  }),
  velociraptor: explain({
    whatPt: "Velociraptor (Rapid7, open-source) é uma plataforma DFIR / endpoint hunting baseada em VQL.",
    whatEn: "Velociraptor (Rapid7, open-source) is an open DFIR / endpoint hunting platform based on VQL.",
    preventsPt: "Permite hunts em massa em endpoints reais sem deploy de SIEM completo.",
    preventsEn: "Enables fleet-wide hunts on real endpoints without deploying a full SIEM.",
    bestPt: ["Usa artifacts comunitários antes de criar próprios.", "Encripta tráfego cliente-servidor com TLS.", "Define quotas de upload."],
    bestEn: ["Use community artifacts before writing your own.", "Encrypt client-server with TLS.", "Set upload quotas."],
  }),
  thehive: explain({
    whatPt: "TheHive é um SIRP (Security Incident Response Platform) open-source para gerir casos e observables.",
    whatEn: "TheHive is an open-source SIRP (Security Incident Response Platform) to manage cases and observables.",
    preventsPt: "Sem case management, hunts ficam em emails — perdes contexto e auditoria.",
    preventsEn: "Without case management, hunts live in emails — context and audit trail lost.",
    bestPt: ["Liga ao Cortex para enriquecer IOCs.", "Define case templates por tipo de ameaça.", "Exporta MISP events."],
    bestEn: ["Connect to Cortex to enrich IOCs.", "Define case templates per threat type.", "Export MISP events."],
  }),
} as const;

/* ============================================================
 * BLUE TEAM — Detection Engineering
 * ============================================================ */
export const DE = {
  sigmaRule: explain({
    whatPt: "Estrutura YAML mínima de uma regra Sigma com logsource, detection (selection + condition) e level.",
    whatEn: "Minimal YAML structure of a Sigma rule with logsource, detection (selection + condition) and level.",
    preventsPt: "Permite escrever uma vez e converter para vários SIEMs — evita lock-in.",
    preventsEn: "Write once, convert to multiple SIEMs — avoids lock-in.",
    bestPt: ["Sempre define `level:` (low/medium/high/critical).", "Adiciona `falsepositives:` conhecidos.", "Inclui referência MITRE em `tags:`."],
    bestEn: ["Always set `level:` (low/medium/high/critical).", "Add known `falsepositives:`.", "Include MITRE reference in `tags:`."],
  }),
  sigmaCli: explain({
    whatPt: "sigma-cli converte regras YAML Sigma para a linguagem do SIEM-alvo (Splunk SPL, KQL, Elastic DSL, etc.).",
    whatEn: "sigma-cli converts Sigma YAML rules to the target SIEM language (Splunk SPL, KQL, Elastic DSL, etc.).",
    preventsPt: "Evita ter de manter a mesma deteção em múltiplas linguagens.",
    preventsEn: "Avoids maintaining the same detection in multiple languages.",
    bestPt: ["Integra a conversão num pipeline CI.", "Valida o output gerado antes de deploy.", "Mantém pipeline.yml para tradução de campos."],
    bestEn: ["Integrate conversion into a CI pipeline.", "Validate generated output before deploy.", "Maintain a pipeline.yml for field translation."],
  }),
  yara: explain({
    whatPt: "YARA é uma linguagem de pattern-matching para classificar/identificar malware em ficheiros e memória.",
    whatEn: "YARA is a pattern-matching language to classify/identify malware in files and memory.",
    preventsPt: "Detecta variantes de malware mesmo após pequenas alterações de strings/binário.",
    preventsEn: "Detects malware variants even after small string/binary changes.",
    bestPt: ["Combina strings com `condition:` lógica (and/or/of).", "Testa com amostras goodware para reduzir FP.", "Usa `private rule` para reutilização."],
    bestEn: ["Combine strings with logical `condition:` (and/or/of).", "Test against goodware to reduce FP.", "Use `private rule` for reuse."],
  }),
  yaraScan: explain({
    whatPt: "Scan recursivo de uma pasta de amostras com um conjunto de regras YARA.",
    whatEn: "Recursive scan of a sample folder with a set of YARA rules.",
    preventsPt: "Permite triagem rápida de centenas de amostras antes de análise manual.",
    preventsEn: "Enables fast triage of hundreds of samples before manual analysis.",
    bestPt: ["Executa SEMPRE em VM isolada/offline.", "Usa `-w` para silenciar warnings.", "Combina com `-s` para ver strings que deram match."],
    bestEn: ["ALWAYS run in an isolated/offline VM.", "Use `-w` to silence warnings.", "Combine with `-s` to see matched strings."],
  }),
  git: explain({
    whatPt: "Detection-as-Code: versiona regras Sigma/YARA em Git para auditoria e rollback.",
    whatEn: "Detection-as-Code: version Sigma/YARA rules in Git for audit and rollback.",
    preventsPt: "Sem versionamento, perdes o histórico de quem alterou o quê e porquê.",
    preventsEn: "Without versioning you lose the history of who changed what and why.",
    bestPt: ["Conventional commits (`detect(t1059): ...`).", "Pull requests obrigatórios com review.", "Tags semver para releases de regras."],
    bestEn: ["Conventional commits (`detect(t1059): ...`).", "Mandatory pull requests with review.", "Semver tags for rule releases."],
  }),
  ci: explain({
    whatPt: "Pipelines CI (GitHub Actions, GitLab CI) executam pytest + sigma test framework em cada commit.",
    whatEn: "CI pipelines (GitHub Actions, GitLab CI) run pytest + sigma test framework on each commit.",
    preventsPt: "Apanha regressões de regras antes de chegarem a produção.",
    preventsEn: "Catches rule regressions before they reach production.",
    bestPt: ["Bloqueia merge se algum teste falhar.", "Inclui lint Sigma (sigmaiq).", "Mede coverage de TTPs MITRE."],
    bestEn: ["Block merge if any test fails.", "Include Sigma lint (sigmaiq).", "Measure MITRE TTP coverage."],
  }),
  atomicValidate: explain({
    whatPt: "Atomic Red Team executa um teste isolado de uma TTP MITRE para validar se a deteção dispara.",
    whatEn: "Atomic Red Team runs an isolated test of a MITRE TTP to validate detection fires.",
    preventsPt: "Sem validação, regras 'silenciosas' passam meses sem detetar nada real.",
    preventsEn: "Without validation, 'silent' rules go months without detecting anything real.",
    bestPt: ["Usa `Get-AtomicTechnique` para listar testes.", "Executa apenas em VMs de teste.", "Restaura snapshot após cada teste."],
    bestEn: ["Use `Get-AtomicTechnique` to list tests.", "Run only on test VMs.", "Restore snapshot after each test."],
  }),
  caldera: explain({
    whatPt: "MITRE Caldera é uma plataforma open-source de emulação adversária com agentes (Sandcat).",
    whatEn: "MITRE Caldera is an open-source adversary emulation platform with agents (Sandcat).",
    preventsPt: "Permite cadeias multi-step de TTPs em vez de testes atómicos isolados.",
    preventsEn: "Enables multi-step TTP chains instead of isolated atomic tests.",
    bestPt: ["Lab isolado, fora da rede de produção.", "Limpa agentes Sandcat após cada operação.", "Documenta perfil de adversário emulado."],
    bestEn: ["Isolated lab, outside production network.", "Clean Sandcat agents after each operation.", "Document the emulated adversary profile."],
  }),
  panther: explain({
    whatPt: "Panther (Community) é um detection-as-code framework Python para SIEMs cloud-native (S3/Snowflake).",
    whatEn: "Panther (Community) is a Python detection-as-code framework for cloud-native SIEMs (S3/Snowflake).",
    preventsPt: "Detecções em Python são mais expressivas que YAML para lógica complexa.",
    preventsEn: "Python detections are more expressive than YAML for complex logic.",
    bestPt: ["Testes unitários obrigatórios por regra.", "PR review por par antes de deploy.", "Mede MTTD por regra."],
    bestEn: ["Mandatory unit tests per rule.", "Peer PR review before deploy.", "Measure MTTD per rule."],
  }),
  elastalert: explain({
    whatPt: "ElastAlert 2 é um sistema open-source de alerting sobre Elasticsearch com regras YAML.",
    whatEn: "ElastAlert 2 is an open-source alerting system over Elasticsearch with YAML rules.",
    preventsPt: "Sem alerting, eventos críticos ficam soterrados em milhões de logs.",
    preventsEn: "Without alerting, critical events get buried in millions of logs.",
    bestPt: ["Define throttle por tipo de alerta.", "Encadeia para PagerDuty/OpsGenie.", "Usa `whitelist` para reduzir FP."],
    bestEn: ["Set throttle per alert type.", "Chain to PagerDuty/OpsGenie.", "Use `whitelist` to reduce FP."],
  }),
  ossec: explain({
    whatPt: "OSSEC é um HIDS open-source maduro com regras OOTB para Linux/Windows (FIM, rootkit check, log analysis).",
    whatEn: "OSSEC is a mature open-source HIDS with OOTB rules for Linux/Windows (FIM, rootkit check, log analysis).",
    preventsPt: "Detecta rootkits e alterações de ficheiros críticos sem custo de licenciamento.",
    preventsEn: "Detects rootkits and critical file changes with no licensing cost.",
    bestPt: ["Activa active-response com cuidado (pode bloquear admins).", "Sincroniza ossec.conf via configuration management.", "Encaminha para SIEM."],
    bestEn: ["Enable active-response carefully (can block admins).", "Sync ossec.conf via config management.", "Forward to SIEM."],
  }),
} as const;

/* ============================================================
 * BLUE TEAM — Forensics
 * ============================================================ */
export const FX = {
  dd: explain({
    whatPt: "`dd` cria uma imagem bit-a-bit de um disco/partição. Base de qualquer aquisição forense.",
    whatEn: "`dd` creates a bit-by-bit image of a disk/partition. Foundation of any forensic acquisition.",
    preventsPt: "Sem cópia bit-a-bit, alterações no disco original quebram a cadeia de custódia.",
    preventsEn: "Without a bit-by-bit copy, changes on the original disk break chain of custody.",
    bestPt: ["Usa write-blocker físico ou de software.", "Calcula SHA-256 ANTES e DEPOIS da cópia.", "Documenta tudo (data, operador, ferramenta)."],
    bestEn: ["Use a physical or software write-blocker.", "Compute SHA-256 BEFORE and AFTER the copy.", "Document everything (date, operator, tool)."],
  }),
  hash: explain({
    whatPt: "SHA-256 sobre a imagem garante integridade verificável da prova digital.",
    whatEn: "SHA-256 over the image provides verifiable integrity of the digital evidence.",
    preventsPt: "Em tribunal, sem hash não há prova válida (ISO/IEC 27037).",
    preventsEn: "In court, without a hash there is no valid evidence (ISO/IEC 27037).",
    bestPt: ["Guarda hash em ficheiro separado.", "Verifica hash em cada transferência.", "Usa hash de duas funções (SHA-256 + SHA-512)."],
    bestEn: ["Store hash in a separate file.", "Verify hash on every transfer.", "Use two hash functions (SHA-256 + SHA-512)."],
  }),
  guymager: explain({
    whatPt: "Guymager é uma ferramenta gráfica open-source para aquisição forense (formatos dd, E01).",
    whatEn: "Guymager is an open-source GUI for forensic acquisition (dd, E01 formats).",
    preventsPt: "Reduz erros humanos em comparação com `dd` em linha de comando.",
    preventsEn: "Reduces human error compared to command-line `dd`.",
    bestPt: ["Prefere E01 (compressão + metadata) para casos legais.", "Verifica integridade automática no fim.", "Mantém log da sessão."],
    bestEn: ["Prefer E01 (compression + metadata) for legal cases.", "Verify integrity automatically at end.", "Keep session log."],
  }),
  volPslist: explain({
    whatPt: "Volatility 3 `windows.pslist` lista processos a partir de um dump de RAM.",
    whatEn: "Volatility 3 `windows.pslist` lists processes from a RAM dump.",
    preventsPt: "Detecta malware injectado/oculto que não aparece em `tasklist` no live system.",
    preventsEn: "Detects injected/hidden malware that doesn't show up in live `tasklist`.",
    bestPt: ["Compara com `pstree` para hierarquia.", "Cruza com `psxview` para deteção de hiding.", "Documenta perfil do dump (versão Windows)."],
    bestEn: ["Compare with `pstree` for hierarchy.", "Cross-check with `psxview` to detect hiding.", "Document the dump profile (Windows version)."],
  }),
  volMalfind: explain({
    whatPt: "`windows.malfind` procura regiões de memória executáveis com características suspeitas (PAGE_EXECUTE_READWRITE).",
    whatEn: "`windows.malfind` looks for executable memory regions with suspicious traits (PAGE_EXECUTE_READWRITE).",
    preventsPt: "Detecta process hollowing, reflective DLL injection e shellcode in-memory.",
    preventsEn: "Detects process hollowing, reflective DLL injection and in-memory shellcode.",
    bestPt: ["Despeja com `--dump-dir` para análise estática.", "Cruza com `vadinfo` para mapa de VADs.", "Submete o dump a YARA/clamav."],
    bestEn: ["Dump with `--dump-dir` for static analysis.", "Cross-check with `vadinfo` for VAD map.", "Submit the dump to YARA/clamav."],
  }),
  volNetscan: explain({
    whatPt: "`windows.netscan` enumera ligações de rede activas no momento do dump.",
    whatEn: "`windows.netscan` lists network connections active at dump time.",
    preventsPt: "Identifica C2 que já fechou a conexão mas deixou estruturas em memória.",
    preventsEn: "Identifies C2 that already closed the connection but left structures in memory.",
    bestPt: ["Cruza IPs com threat intel (AbuseIPDB, AlienVault OTX).", "Procura processos com ligações inesperadas.", "Documenta porto/processo/PID."],
    bestEn: ["Cross-check IPs with threat intel (AbuseIPDB, AlienVault OTX).", "Look for processes with unexpected connections.", "Document port/process/PID."],
  }),
  autopsy: explain({
    whatPt: "Autopsy é um GUI sobre o Sleuth Kit para triagem forense (timeline, keyword, hash, recover).",
    whatEn: "Autopsy is a GUI over Sleuth Kit for forensic triage (timeline, keyword, hash, recover).",
    preventsPt: "Sem timeline forense, é impossível reconstruir a sequência de eventos.",
    preventsEn: "Without a forensic timeline, reconstructing event sequence is impossible.",
    bestPt: ["Activa hash database NSRL para filtrar conhecidos.", "Usa keyword lists pré-construídas.", "Exporta findings em HTML para o relatório."],
    bestEn: ["Enable NSRL hash database to filter knowns.", "Use pre-built keyword lists.", "Export findings to HTML for the report."],
  }),
  plaso: explain({
    whatPt: "Plaso (log2timeline) constrói uma super-timeline cruzando ~200 fontes de artefactos.",
    whatEn: "Plaso (log2timeline) builds a super-timeline crossing ~200 artifact sources.",
    preventsPt: "Sem super-timeline, eventos correlacionados em diferentes artefactos passam despercebidos.",
    preventsEn: "Without super-timeline, events correlated across different artifacts go unnoticed.",
    bestPt: ["Filtra por janela temporal com `psort`.", "Exporta para CSV/JSON para análise.", "Combina com Timesketch para visualização."],
    bestEn: ["Filter by time window with `psort`.", "Export to CSV/JSON for analysis.", "Combine with Timesketch for visualization."],
  }),
  regripper: explain({
    whatPt: "RegRipper extrai informação de hives do registo Windows via plugins Perl.",
    whatEn: "RegRipper extracts info from Windows registry hives via Perl plugins.",
    preventsPt: "Detecta persistência (Run keys), USB inseridos, recent docs, etc.",
    preventsEn: "Detects persistence (Run keys), inserted USBs, recent docs, etc.",
    bestPt: ["Corre todos os plugins relevantes (`-a`).", "Compara com baseline de sistema limpo.", "Mantém os plugins actualizados."],
    bestEn: ["Run all relevant plugins (`-a`).", "Compare with clean baseline.", "Keep plugins updated."],
  }),
  evtxecmd: explain({
    whatPt: "EvtxECmd (Eric Zimmerman) converte ficheiros .EVTX em CSV indexável.",
    whatEn: "EvtxECmd (Eric Zimmerman) converts .EVTX files into indexable CSV.",
    preventsPt: "EVTX nativo é difícil de pesquisar — CSV permite grep/Excel/SIEM.",
    preventsEn: "Native EVTX is hard to search — CSV enables grep/Excel/SIEM.",
    bestPt: ["Usa `--maps` para enriquecer com descrições.", "Filtra por EventID conhecido (4624, 4688).", "Importa para Timeline Explorer."],
    bestEn: ["Use `--maps` to enrich with descriptions.", "Filter by known EventID (4624, 4688).", "Import into Timeline Explorer."],
  }),
  chainsaw: explain({
    whatPt: "Chainsaw faz hunting rápido em ficheiros EVTX usando regras Sigma.",
    whatEn: "Chainsaw performs fast hunting on EVTX files using Sigma rules.",
    preventsPt: "Em incident response, esperar 1h pelo SIEM não é viável — chainsaw resolve em segundos.",
    preventsEn: "In incident response, waiting 1h for the SIEM is not viable — chainsaw solves in seconds.",
    bestPt: ["Mantém um repo local de regras Sigma.", "Combina com `--mapping` para campos custom.", "Output em JSON para encadear com jq."],
    bestEn: ["Keep a local repo of Sigma rules.", "Combine with `--mapping` for custom fields.", "JSON output to chain with jq."],
  }),
  auditd: explain({
    whatPt: "auditd regista syscalls e eventos de segurança em Linux. `ausearch` consulta os logs.",
    whatEn: "auditd records syscalls and security events on Linux. `ausearch` queries the logs.",
    preventsPt: "Sem auditd, não há rasto de execve/setuid em sistemas comprometidos.",
    preventsEn: "Without auditd, there's no trace of execve/setuid on compromised systems.",
    bestPt: ["Usa as regras Linux Audit do CIS Benchmark.", "Encaminha para SIEM via auditbeat.", "Roda os logs (`max_log_file=50`)."],
    bestEn: ["Use the Linux Audit CIS Benchmark rules.", "Forward to SIEM via auditbeat.", "Rotate logs (`max_log_file=50`)."],
  }),
  cyberchef: explain({
    whatPt: "CyberChef (GCHQ, open-source) é o 'canivete suíço' para decode/encode (base64, XOR, magic).",
    whatEn: "CyberChef (GCHQ, open-source) is the 'Swiss-army knife' for decode/encode (base64, XOR, magic).",
    preventsPt: "Sem CyberChef, decodificar payloads obfuscados leva horas.",
    preventsEn: "Without CyberChef, decoding obfuscated payloads takes hours.",
    bestPt: ["Usa receitas guardadas para fluxos repetidos.", "Corre offline em ambientes air-gapped.", "Combina com `Magic` para auto-detecção."],
    bestEn: ["Use saved recipes for repeated flows.", "Run offline in air-gapped environments.", "Combine with `Magic` for auto-detection."],
  }),
  bulkExtractor: explain({
    whatPt: "bulk_extractor faz scan paralelo de imagens forenses extraindo emails, URLs, cartões, EXIF.",
    whatEn: "bulk_extractor does parallel scanning of forensic images extracting emails, URLs, cards, EXIF.",
    preventsPt: "Encontra artefactos em espaço não alocado que ferramentas convencionais ignoram.",
    preventsEn: "Finds artifacts in unallocated space that conventional tools ignore.",
    bestPt: ["Output em `feature files` por tipo.", "Usa `-E` para activar scanners específicos.", "Combina com Autopsy para visualização."],
    bestEn: ["Output as per-type `feature files`.", "Use `-E` to enable specific scanners.", "Combine with Autopsy for visualisation."],
  }),
  ftkImager: explain({
    whatPt: "FTK Imager (freeware AccessData) cria imagens forense (E01, dd) com hash automático.",
    whatEn: "FTK Imager (AccessData freeware) creates forensic images (E01, dd) with automatic hashing.",
    preventsPt: "Alternativa GUI ao `dd` para Windows — reduz erros em campo.",
    preventsEn: "GUI alternative to `dd` for Windows — reduces field errors.",
    bestPt: ["Sempre confirma hash MD5+SHA1 no fim.", "Usa write-blocker físico.", "Documenta serial do disco."],
    bestEn: ["Always confirm MD5+SHA1 hash at end.", "Use a physical write-blocker.", "Document the disk serial."],
  }),
  timesketch: explain({
    whatPt: "Timesketch (Google, open-source) é uma plataforma colaborativa para análise de timelines forenses.",
    whatEn: "Timesketch (Google, open-source) is a collaborative platform for forensic timeline analysis.",
    preventsPt: "Permite vários analistas trabalharem na mesma timeline sem conflitos.",
    preventsEn: "Lets multiple analysts work on the same timeline without conflicts.",
    bestPt: ["Importa output Plaso (`.plaso`).", "Usa `tags` e `stars` por evento.", "Saved searches partilhadas por sketch."],
    bestEn: ["Import Plaso output (`.plaso`).", "Use per-event `tags` and `stars`.", "Shared saved searches per sketch."],
  }),
} as const;

/* ============================================================
 * BLUE TEAM — Purple Teaming
 * ============================================================ */
export const PT_ = {
  atomic: explain({
    whatPt: "Atomic Red Team é uma colecção de testes ligeiros (PowerShell/sh) mapeados 1-para-1 a TTPs MITRE.",
    whatEn: "Atomic Red Team is a collection of lightweight tests (PowerShell/sh) mapped 1-to-1 to MITRE TTPs.",
    preventsPt: "Permite validar deteções continuamente sem montar laboratórios complexos.",
    preventsEn: "Lets you continuously validate detections without setting up complex labs.",
    bestPt: ["`-CheckPrereqs` antes de executar.", "Apenas em VMs descartáveis.", "Limpa com `-Cleanup` no fim."],
    bestEn: ["`-CheckPrereqs` before executing.", "Only on disposable VMs.", "Clean with `-Cleanup` at end."],
  }),
  calderaP: explain({
    whatPt: "MITRE Caldera automatiza operações multi-step com agentes Sandcat para emular adversários completos.",
    whatEn: "MITRE Caldera automates multi-step operations with Sandcat agents to emulate full adversaries.",
    preventsPt: "Testes atómicos isolados não capturam dependências entre TTPs (ex.: roubo de credencial → lateral).",
    preventsEn: "Isolated atomic tests don't capture TTP dependencies (e.g. credential theft → lateral).",
    bestPt: ["Define `adversary profile` baseado em ATT&CK.", "Lab isolado da produção.", "Após operação, limpa todos os agentes."],
    bestEn: ["Define `adversary profile` based on ATT&CK.", "Lab isolated from production.", "After operation, clean all agents."],
  }),
  stratus: explain({
    whatPt: "Stratus Red Team gera TTPs ofensivas em ambientes cloud (AWS, Azure, GCP, K8s).",
    whatEn: "Stratus Red Team generates offensive TTPs in cloud environments (AWS, Azure, GCP, K8s).",
    preventsPt: "Sem testes cloud-native, regras CSPM/CDR ficam por validar.",
    preventsEn: "Without cloud-native tests, CSPM/CDR rules remain unvalidated.",
    bestPt: ["Conta cloud DEDICADA para testes.", "`stratus cleanup` sempre depois.", "Activa GuardDuty/Defender for Cloud antes."],
    bestEn: ["DEDICATED cloud account for tests.", "Always `stratus cleanup` after.", "Enable GuardDuty/Defender for Cloud first."],
  }),
  sigmaP: explain({
    whatPt: "Confirma que a regra Sigma para a TTP emulada disparou no SIEM. Mede MTTD.",
    whatEn: "Confirms that the Sigma rule for the emulated TTP fired in the SIEM. Measures MTTD.",
    preventsPt: "Sem confirmação, assumes coverage que não existe.",
    preventsEn: "Without confirmation you assume coverage that doesn't exist.",
    bestPt: ["Mede tempo entre execução e alerta.", "Documenta gaps (TTP sem regra).", "Cria ticket para cada gap encontrado."],
    bestEn: ["Measure time between execution and alert.", "Document gaps (TTP without rule).", "Create ticket for each gap found."],
  }),
  harness: explain({
    whatPt: "Atomic Test Harnesses são scripts PowerShell que repetem o teste com variações para evitar overfitting.",
    whatEn: "Atomic Test Harnesses are PowerShell scripts that repeat the test with variations to avoid overfitting.",
    preventsPt: "Regras que matcham apenas a string exacta do PoC não detectam o real malware.",
    preventsEn: "Rules matching only the PoC's exact string don't detect real malware.",
    bestPt: ["Varia parâmetros, encoding, processo pai.", "Garante que regra dispara em pelo menos 80% das variações.", "Refina regra se falhar variação realista."],
    bestEn: ["Vary parameters, encoding, parent process.", "Ensure rule fires on at least 80% of variations.", "Refine rule if a realistic variation fails."],
  }),
  navigator: explain({
    whatPt: "ATT&CK Navigator é um SVG/JSON heatmap de cobertura por táctica/técnica MITRE.",
    whatEn: "ATT&CK Navigator is an SVG/JSON heatmap of coverage per MITRE tactic/technique.",
    preventsPt: "Sem visualização, gestão não percebe onde investir em deteção.",
    preventsEn: "Without visualization, management can't see where to invest in detection.",
    bestPt: ["Cores: red=sem deteção, yellow=parcial, green=validada.", "Layer separado por origem (regra própria vs vendor).", "Revê trimestralmente."],
    bestEn: ["Colors: red=no detection, yellow=partial, green=validated.", "Separate layer per origin (own rule vs vendor).", "Review quarterly."],
  }),
  vectr: explain({
    whatPt: "VECTR (SecurityRiskAdvisors) é uma plataforma open-source para gestão de exercícios purple team.",
    whatEn: "VECTR (SecurityRiskAdvisors) is an open-source platform to manage purple team exercises.",
    preventsPt: "Sem tracking formal, exercícios anteriores não informam decisões futuras.",
    preventsEn: "Without formal tracking, past exercises don't inform future decisions.",
    bestPt: ["Cria assessment por trimestre.", "Liga TTPs a controlos defensivos.", "Exporta relatório executivo."],
    bestEn: ["Create one assessment per quarter.", "Link TTPs to defensive controls.", "Export executive report."],
  }),
  kpi: explain({
    whatPt: "KPIs típicos: MTTD (Mean Time To Detect), MTTR (Respond), % TTPs detectadas.",
    whatEn: "Typical KPIs: MTTD (Mean Time To Detect), MTTR (Respond), % TTPs detected.",
    preventsPt: "Sem métricas, é impossível justificar orçamento ou medir progresso.",
    preventsEn: "Without metrics it's impossible to justify budget or measure progress.",
    bestPt: ["Define baseline antes de melhorias.", "Reporta tendência (não só valor absoluto).", "Inclui no dashboard executivo."],
    bestEn: ["Set baseline before improvements.", "Report trend (not only absolute value).", "Include in executive dashboard."],
  }),
  report: explain({
    whatPt: "Loop fechado: gap detectado → acção corretiva → owner → prazo → verificação.",
    whatEn: "Closed loop: gap detected → corrective action → owner → deadline → verification.",
    preventsPt: "Sem follow-up, gaps repetem-se em cada exercício.",
    preventsEn: "Without follow-up, gaps recur in every exercise.",
    bestPt: ["Cada gap vira ticket no JIRA/Linear.", "Owner único por ticket.", "Re-testa na próxima ronda."],
    bestEn: ["Each gap becomes a JIRA/Linear ticket.", "Single owner per ticket.", "Re-test in the next round."],
  }),
  prelude: explain({
    whatPt: "Prelude Operator (Community) é uma plataforma open-source de emulação adversária contínua, sucessora espiritual do Caldera para CI.",
    whatEn: "Prelude Operator (Community) is an open-source platform for continuous adversary emulation — Caldera's spiritual successor for CI.",
    preventsPt: "Sem emulação contínua, deteções degradam silenciosamente entre exercícios trimestrais.",
    preventsEn: "Without continuous emulation, detections silently degrade between quarterly exercises.",
    bestPt: ["Agenda runs diários em ambientes lab.", "Integra resultados com VECTR.", "Usa pacotes ATT&CK pré-feitos."],
    bestEn: ["Schedule daily runs in lab environments.", "Integrate results with VECTR.", "Use pre-built ATT&CK packs."],
  }),
  infection: explain({
    whatPt: "Infection Monkey (Akamai/Guardicore, open-source) testa segmentação de rede e propaga TTPs sem destruir dados.",
    whatEn: "Infection Monkey (Akamai/Guardicore, open-source) tests network segmentation and propagates TTPs without destroying data.",
    preventsPt: "Detecta segmentação fraca antes que ransomware real explore o mesmo caminho.",
    preventsEn: "Detects weak segmentation before real ransomware exploits the same path.",
    bestPt: ["Define cenário ATT&CK específico (ex.: lateral via SMB).", "Apenas em sub-redes lab.", "Lê o relatório MITRE gerado."],
    bestEn: ["Define a specific ATT&CK scenario (e.g. lateral via SMB).", "Lab subnets only.", "Read the generated MITRE report."],
  }),
  metta: explain({
    whatPt: "Metta (Uber, open-source) é um framework simples de simulação adversária com playbooks YAML por TTP.",
    whatEn: "Metta (Uber, open-source) is a simple adversary simulation framework with per-TTP YAML playbooks.",
    preventsPt: "Permite executar TTPs reproduzíveis em pipelines CI sem complexidade do Caldera.",
    preventsEn: "Lets you run reproducible TTPs in CI pipelines without Caldera's complexity.",
    bestPt: ["Versiona playbooks em Git.", "Encadeia com Atomic Red Team.", "Sempre em VMs descartáveis."],
    bestEn: ["Version playbooks in Git.", "Chain with Atomic Red Team.", "Always on disposable VMs."],
  }),
} as const;

/* ============================================================
 * OFFSEC — Active Directory
 * ============================================================ */
export const AD = {
  bloodhoundCe: explain({
    whatPt: "BloodHound Community Edition mapeia relações em AD (kerberoastable, owns, can-rdp) para identificar caminhos de ataque.",
    whatEn: "BloodHound Community Edition maps AD relationships (kerberoastable, owns, can-rdp) to identify attack paths.",
    preventsPt: "Tier-0 mal configurado é a primeira coisa que um atacante explora — BloodHound torna isso visível.",
    preventsEn: "Misconfigured Tier-0 is the first thing an attacker exploits — BloodHound makes it visible.",
    bestPt: ["Apenas em AD próprio ou com mandato escrito.", "Apaga grafo após uso.", "Defesa: corrige paths Tier-0 → Tier-1."],
    bestEn: ["Only on own AD or with written mandate.", "Delete graph after use.", "Defense: fix Tier-0 → Tier-1 paths."],
  }),
  ldap: explain({
    whatPt: "ldapsearch enumera objectos do AD via LDAP (utilizadores, grupos, computadores).",
    whatEn: "ldapsearch enumerates AD objects via LDAP (users, groups, computers).",
    preventsPt: "AD com 'authenticated users' a ler tudo é abuso fácil — restringe leitura LDAP.",
    preventsEn: "AD with 'authenticated users' reading everything is easy abuse — restrict LDAP reads.",
    bestPt: ["Activa LDAPS (porto 636) e bloqueia 389 simples.", "Audita queries LDAP via Event 1644.", "Habilita LDAP signing."],
    bestEn: ["Enable LDAPS (port 636) and block plain 389.", "Audit LDAP queries via Event 1644.", "Enable LDAP signing."],
  }),
  adexplorer: explain({
    whatPt: "AdExplorer (Sysinternals) é um browser GUI gratuito para inspeccionar AD em modo leitura.",
    whatEn: "AdExplorer (Sysinternals) is a free GUI browser to inspect AD in read mode.",
    preventsPt: "Modo leitura evita alterações acidentais durante auditoria.",
    preventsEn: "Read mode avoids accidental changes during audit.",
    bestPt: ["Tira snapshot para análise offline.", "Compara snapshots para detectar drift.", "Mantém credenciais de auditor com MFA."],
    bestEn: ["Take a snapshot for offline analysis.", "Compare snapshots to detect drift.", "Keep auditor credentials with MFA."],
  }),
  asrep: explain({
    whatPt: "AS-REP Roasting explora utilizadores com 'Do not require Kerberos pre-authentication' para extrair hashes offline.",
    whatEn: "AS-REP Roasting exploits users with 'Do not require Kerberos pre-authentication' to extract offline hashes.",
    preventsPt: "Conta sem pre-auth = qualquer um pede um TGT e quebra a password offline.",
    preventsEn: "Account without pre-auth = anyone requests a TGT and cracks password offline.",
    bestPt: ["Audita atributo `DONT_REQ_PREAUTH` em todas as contas.", "Remove a flag — é raramente necessária.", "Passwords longas (16+) onde for inevitável."],
    bestEn: ["Audit `DONT_REQ_PREAUTH` on all accounts.", "Remove the flag — rarely needed.", "Long passwords (16+) where unavoidable."],
  }),
  kerberoast: explain({
    whatPt: "Kerberoasting solicita TGS para contas com SPN e quebra a password offline.",
    whatEn: "Kerberoasting requests TGS for SPN accounts and cracks the password offline.",
    preventsPt: "Contas de serviço com SPN e password fraca são alvo trivial.",
    preventsEn: "Service accounts with SPN and weak password are a trivial target.",
    bestPt: ["Migra para gMSA (Group Managed Service Accounts).", "Passwords 25+ chars para contas SPN.", "Detecta TGS requests anómalos (Event 4769)."],
    bestEn: ["Migrate to gMSA (Group Managed Service Accounts).", "25+ char passwords for SPN accounts.", "Detect anomalous TGS requests (Event 4769)."],
  }),
  hashcatAd: explain({
    whatPt: "Hashcat modo 13100 quebra hashes TGS Kerberoast com wordlists/rules em GPU.",
    whatEn: "Hashcat mode 13100 cracks Kerberoast TGS hashes with wordlists/rules on GPU.",
    preventsPt: "Mostra a fragilidade real das passwords — base para política realista.",
    preventsEn: "Shows real password weakness — basis for a realistic policy.",
    bestPt: ["Lab isolado, GPUs dedicadas.", "Apaga hashes após teste.", "Reporta apenas estatísticas, nunca passwords reais."],
    bestEn: ["Isolated lab, dedicated GPUs.", "Delete hashes after test.", "Report only statistics, never real passwords."],
  }),
  cme: explain({
    whatPt: "CrackMapExec automatiza ataques SMB (Pass-the-Hash, enumeração) em redes Windows.",
    whatEn: "CrackMapExec automates SMB attacks (Pass-the-Hash, enumeration) on Windows networks.",
    preventsPt: "Sem SMB signing + LAPS, PtH propaga-se trivialmente entre máquinas.",
    preventsEn: "Without SMB signing + LAPS, PtH propagates trivially between machines.",
    bestPt: ["Activa SMB signing obrigatório.", "Implementa LAPS (passwords locais únicas).", "Usa PAW (Privileged Access Workstations)."],
    bestEn: ["Enable mandatory SMB signing.", "Deploy LAPS (unique local passwords).", "Use PAW (Privileged Access Workstations)."],
  }),
  evilWinrm: explain({
    whatPt: "Evil-WinRM abre uma shell WinRM autenticada por hash NTLM (sem precisar da password).",
    whatEn: "Evil-WinRM opens a WinRM shell authenticated by NTLM hash (no password needed).",
    preventsPt: "WinRM exposto a Tier-1 + reuso de hash = lateral instantâneo.",
    preventsEn: "WinRM exposed to Tier-1 + hash reuse = instant lateral.",
    bestPt: ["Restringe WinRM via Just Enough Administration (JEA).", "Auditoria detalhada de sessões WinRM.", "Bloqueia WinRM em Tier-0."],
    bestEn: ["Restrict WinRM via Just Enough Administration (JEA).", "Detailed audit of WinRM sessions.", "Block WinRM on Tier-0."],
  }),
  pingcastle: explain({
    whatPt: "PingCastle audita postura de segurança AD e gera relatório com scoring de risco.",
    whatEn: "PingCastle audits AD security posture and generates a risk-scored report.",
    preventsPt: "Mostra problemas conhecidos (LM hash, krbtgt antigo, AdminCount stale).",
    preventsEn: "Reveals known issues (LM hash, old krbtgt, stale AdminCount).",
    bestPt: ["Corre mensalmente como tarefa agendada.", "Reseta krbtgt 2x com 24h de intervalo se score alto.", "Acompanha trend do score."],
    bestEn: ["Run monthly as a scheduled task.", "Reset krbtgt twice 24h apart if score is high.", "Track score trend."],
  }),
  purpleknight: explain({
    whatPt: "PurpleKnight (Semperis) é freeware que detecta indicadores de exposição em AD/Entra.",
    whatEn: "PurpleKnight (Semperis) is freeware that detects exposure indicators in AD/Entra.",
    preventsPt: "Encontra IoEs antes que se tornem IoCs.",
    preventsEn: "Finds IoEs before they become IoCs.",
    bestPt: ["Combina com PingCastle para cobertura.", "Foco em items 'critical' primeiro.", "Documenta exceções aceites."],
    bestEn: ["Combine with PingCastle for coverage.", "Focus on 'critical' items first.", "Document accepted exceptions."],
  }),
} as const;

/* ============================================================
 * OFFSEC — Wireless / RF
 * ============================================================ */
export const WL = {
  airmon: explain({
    whatPt: "airmon-ng coloca a interface Wi-Fi em modo monitor (capta todas as frames sem associar).",
    whatEn: "airmon-ng puts the Wi-Fi interface in monitor mode (captures all frames without association).",
    preventsPt: "Sem monitor mode, é impossível auditar a tua própria rede.",
    preventsEn: "Without monitor mode, auditing your own network is impossible.",
    bestPt: ["Mata processos que interferem (`airmon-ng check kill`).", "Verifica que o chipset suporta monitor.", "Desactiva no fim para restaurar conectividade."],
    bestEn: ["Kill interfering processes (`airmon-ng check kill`).", "Verify chipset supports monitor.", "Disable at end to restore connectivity."],
  }),
  airodump: explain({
    whatPt: "airodump-ng captura beacons Wi-Fi e mapeia BSSIDs/clientes em tempo real.",
    whatEn: "airodump-ng captures Wi-Fi beacons and maps BSSIDs/clients in real time.",
    preventsPt: "Detecta rogue APs e clientes não autorizados na tua rede.",
    preventsEn: "Detects rogue APs and unauthorized clients on your network.",
    bestPt: ["Filtra por BSSID com `--bssid`.", "Guarda capturas com `-w` para análise offline.", "APENAS na tua própria rede."],
    bestEn: ["Filter by BSSID with `--bssid`.", "Save captures with `-w` for offline analysis.", "ONLY on your own network."],
  }),
  kismet: explain({
    whatPt: "Kismet é um sniffer multi-protocolo (Wi-Fi, BT, RF) com armazenamento em base de dados.",
    whatEn: "Kismet is a multi-protocol sniffer (Wi-Fi, BT, RF) with database storage.",
    preventsPt: "Detecta dispositivos invisíveis a airodump (BLE, Zigbee, RF custom).",
    preventsEn: "Detects devices invisible to airodump (BLE, Zigbee, custom RF).",
    bestPt: ["Usa SDR (HackRF/RTL-SDR) para cobertura ampla.", "Configura `kismet_logging.conf` para retenção.", "Apenas em laboratório próprio."],
    bestEn: ["Use SDR (HackRF/RTL-SDR) for wide coverage.", "Configure `kismet_logging.conf` for retention.", "Only on your own lab."],
  }),
  aircrack: explain({
    whatPt: "aircrack-ng quebra handshakes WPA2 capturados via wordlist offline.",
    whatEn: "aircrack-ng cracks captured WPA2 handshakes via offline wordlist.",
    preventsPt: "PSK fraca = rede acessível em minutos. Mostra a necessidade de WPA3 ou 802.1X.",
    preventsEn: "Weak PSK = network accessible in minutes. Shows the need for WPA3 or 802.1X.",
    bestPt: ["PSK 16+ chars aleatórios.", "Migra para WPA3-Enterprise (802.1X).", "Roda PSK regularmente."],
    bestEn: ["16+ random char PSK.", "Migrate to WPA3-Enterprise (802.1X).", "Rotate PSK regularly."],
  }),
  hashcatWifi: explain({
    whatPt: "Hashcat modo 22000 é o formato moderno (hcxtools) para handshakes WPA2/PMKID.",
    whatEn: "Hashcat mode 22000 is the modern format (hcxtools) for WPA2/PMKID handshakes.",
    preventsPt: "PMKID-based attacks dispensam clientes — só precisas de aproximação ao AP.",
    preventsEn: "PMKID-based attacks don't need clients — only proximity to the AP.",
    bestPt: ["Desactiva 802.11r se não usado.", "Activa Management Frame Protection (PMF).", "Monitor de potência sinal anómalo."],
    bestEn: ["Disable 802.11r if unused.", "Enable Management Frame Protection (PMF).", "Monitor anomalous signal strength."],
  }),
  wifite: explain({
    whatPt: "wifite2 é um wrapper que automatiza WPA, WPS e PMKID em sequência.",
    whatEn: "wifite2 is a wrapper that automates WPA, WPS and PMKID in sequence.",
    preventsPt: "Demonstra que ataques 'avançados' são ao alcance de qualquer pessoa.",
    preventsEn: "Demonstrates that 'advanced' attacks are within anyone's reach.",
    bestPt: ["Desactiva WPS em todos os APs.", "Activa rate-limiting de tentativas EAP.", "Apenas em redes próprias."],
    bestEn: ["Disable WPS on all APs.", "Enable rate-limiting on EAP attempts.", "Only on your own networks."],
  }),
  hostapd: explain({
    whatPt: "hostapd cria um AP de software (rogue AP) para análise de comportamento de clientes.",
    whatEn: "hostapd creates a software AP (rogue AP) to analyse client behaviour.",
    preventsPt: "Demonstra que clientes auto-conectam a SSIDs conhecidos sem validação.",
    preventsEn: "Demonstrates that clients auto-connect to known SSIDs without validation.",
    bestPt: ["SSID isolado fora do espectro de produção.", "Activa logging completo.", "Notifica autoridade interna antes do teste."],
    bestEn: ["Isolated SSID outside production spectrum.", "Enable full logging.", "Notify internal authority before the test."],
  }),
  eaphammer: explain({
    whatPt: "eaphammer audita WPA-Enterprise (802.1X) capturando handshakes EAP.",
    whatEn: "eaphammer audits WPA-Enterprise (802.1X) by capturing EAP handshakes.",
    preventsPt: "EAP-PEAP sem validação de cert do servidor é vulnerável a evil twin.",
    preventsEn: "EAP-PEAP without server cert validation is vulnerable to evil twin.",
    bestPt: ["Force validation de CN/SAN do RADIUS no cliente.", "Migra para EAP-TLS (mútuo).", "Distribui cert via MDM."],
    bestEn: ["Force RADIUS CN/SAN validation on the client.", "Migrate to EAP-TLS (mutual).", "Distribute cert via MDM."],
  }),
  bluetoothctl: explain({
    whatPt: "bluetoothctl enumera dispositivos BLE/Classic alcançáveis.",
    whatEn: "bluetoothctl enumerates reachable BLE/Classic devices.",
    preventsPt: "Devices em modo discoverable expõem MAC + serviços.",
    preventsEn: "Devices in discoverable mode expose MAC + services.",
    bestPt: ["Coloca devices em non-discoverable após pairing.", "Desactiva BT quando não usado.", "Usa LE Secure Connections (BT 4.2+)."],
    bestEn: ["Put devices in non-discoverable after pairing.", "Disable BT when unused.", "Use LE Secure Connections (BT 4.2+)."],
  }),
  btlejack: explain({
    whatPt: "btlejack faz sniff de comunicações BLE 4.x usando hardware Micro:bit.",
    whatEn: "btlejack sniffs BLE 4.x communications using Micro:bit hardware.",
    preventsPt: "Conexões BLE sem encriptação são plain-text para quem está perto.",
    preventsEn: "Unencrypted BLE connections are plain-text for nearby attackers.",
    bestPt: ["Apenas em devices próprios.", "Usa BLE pairing com autenticação.", "Documenta MACs analisados."],
    bestEn: ["Only on own devices.", "Use BLE pairing with authentication.", "Document analysed MACs."],
  }),
  rtl433: explain({
    whatPt: "rtl_433 descodifica protocolos comuns em 433/868/915 MHz (sensores, telemetria).",
    whatEn: "rtl_433 decodes common protocols on 433/868/915 MHz (sensors, telemetry).",
    preventsPt: "Sensores baratos (clima, comandos garagem) raramente encriptam — replay trivial.",
    preventsEn: "Cheap sensors (weather, garage remotes) rarely encrypt — trivial replay.",
    bestPt: ["Substitui hardware vulnerável por rolling-code.", "Não captures tráfego de terceiros sem mandato.", "Documenta frequência usada."],
    bestEn: ["Replace vulnerable hardware with rolling-code.", "Don't capture third-party traffic without warrant.", "Document used frequency."],
  }),
} as const;

/* ============================================================
 * OFFSEC — Web Pentest
 * ============================================================ */
export const WP = {
  ffuf: explain({
    whatPt: "ffuf é um fuzzer rápido em Go para descobrir paths, parâmetros, vhosts.",
    whatEn: "ffuf is a fast Go fuzzer to discover paths, parameters, vhosts.",
    preventsPt: "Endpoints esquecidos (admin, backup, .git) são porta de entrada comum.",
    preventsEn: "Forgotten endpoints (admin, backup, .git) are a common entry point.",
    bestPt: ["Limita rate (`-rate`) para não DoS.", "Wordlists relevantes (SecLists).", "Filtra `-fc 404` para reduzir ruído."],
    bestEn: ["Limit rate (`-rate`) to avoid DoS.", "Relevant wordlists (SecLists).", "Filter `-fc 404` to reduce noise."],
  }),
  katana: explain({
    whatPt: "katana (ProjectDiscovery) é um crawler moderno que extrai endpoints estáticos e dinâmicos (JS).",
    whatEn: "katana (ProjectDiscovery) is a modern crawler extracting static and dynamic (JS) endpoints.",
    preventsPt: "JS contém endpoints API que crawlers clássicos não encontram.",
    preventsEn: "JS contains API endpoints that classic crawlers miss.",
    bestPt: ["Combina com `-jc` para JS-aware crawl.", "Limita profundidade (`-d`) para evitar loops.", "Output em JSON para encadear ferramentas."],
    bestEn: ["Combine with `-jc` for JS-aware crawl.", "Limit depth (`-d`) to avoid loops.", "JSON output to chain tools."],
  }),
  wappalyzer: explain({
    whatPt: "Wappalyzer identifica frameworks, CMS, CDNs e bibliotecas usados num site.",
    whatEn: "Wappalyzer identifies frameworks, CMS, CDNs and libraries used by a site.",
    preventsPt: "Conhecer o stack permite focar em CVEs específicas dessa versão.",
    preventsEn: "Knowing the stack lets you focus on CVEs for that specific version.",
    bestPt: ["Esconde versões em headers (`Server`, `X-Powered-By`).", "Usa WAF para mascarar fingerprint.", "Mantém dependências sempre actualizadas."],
    bestEn: ["Hide versions in headers (`Server`, `X-Powered-By`).", "Use WAF to mask fingerprint.", "Keep dependencies always updated."],
  }),
  sqlmap: explain({
    whatPt: "sqlmap automatiza detecção e exploração de SQL injection (OWASP A03:2021).",
    whatEn: "sqlmap automates detection and exploitation of SQL injection (OWASP A03:2021).",
    preventsPt: "SQLi continua no top-3 OWASP — uma única query vulnerável compromete a base de dados toda.",
    preventsEn: "SQLi remains in OWASP top-3 — a single vulnerable query compromises the entire database.",
    bestPt: ["Use SEMPRE prepared statements / ORM.", "Princípio do menor privilégio na conta DB.", "Activa WAF com signatures SQLi."],
    bestEn: ["ALWAYS use prepared statements / ORM.", "Least privilege on the DB account.", "Enable WAF with SQLi signatures."],
  }),
  xsstrike: explain({
    whatPt: "XSStrike detecta XSS reflected e DOM com payloads context-aware.",
    whatEn: "XSStrike detects reflected and DOM XSS with context-aware payloads.",
    preventsPt: "XSS permite roubo de sessão, key-logging e defacement.",
    preventsEn: "XSS enables session theft, key-logging and defacement.",
    bestPt: ["Output encoding contextual (HTML, JS, URL).", "Content-Security-Policy estrita.", "HttpOnly + Secure + SameSite nos cookies."],
    bestEn: ["Context-aware output encoding (HTML, JS, URL).", "Strict Content-Security-Policy.", "HttpOnly + Secure + SameSite on cookies."],
  }),
  ssrfmap: explain({
    whatPt: "SSRFmap explora SSRF (OWASP A10) — força o servidor a fazer requests internos.",
    whatEn: "SSRFmap exploits SSRF (OWASP A10) — forces the server to make internal requests.",
    preventsPt: "SSRF acede a metadata cloud (AWS IMDSv1) e serviços internos.",
    preventsEn: "SSRF reaches cloud metadata (AWS IMDSv1) and internal services.",
    bestPt: ["IMDSv2 com hop-limit=1 em AWS.", "Allow-list de URLs externos.", "Bloqueia 169.254.169.254 a nível de rede."],
    bestEn: ["IMDSv2 with hop-limit=1 on AWS.", "Allow-list of external URLs.", "Block 169.254.169.254 at network level."],
  }),
  nuclei: explain({
    whatPt: "nuclei executa milhares de templates YAML para CVEs e misconfigurations.",
    whatEn: "nuclei runs thousands of YAML templates for CVEs and misconfigurations.",
    preventsPt: "Vulnerabilidades públicas (1-day) são exploradas em horas após disclosure.",
    preventsEn: "Public (1-day) vulnerabilities are exploited within hours of disclosure.",
    bestPt: ["Executa após cada deploy.", "Filtra severity high/critical primeiro.", "Mantém templates actualizados (`nuclei -update`)."],
    bestEn: ["Run after each deploy.", "Filter high/critical severity first.", "Keep templates updated (`nuclei -update`)."],
  }),
  zap: explain({
    whatPt: "OWASP ZAP é um proxy intercept + active scanner open-source — alternativa ao Burp Pro.",
    whatEn: "OWASP ZAP is an open-source intercepting proxy + active scanner — alternative to Burp Pro.",
    preventsPt: "Sem proxy intercept, não consegues testar APIs autenticadas.",
    preventsEn: "Without an intercepting proxy you can't test authenticated APIs.",
    bestPt: ["Define context para autenticação correcta.", "Active scan apenas em ambientes de teste.", "Exporta relatório HTML/JSON."],
    bestEn: ["Define a context for correct auth.", "Active scan only on test environments.", "Export HTML/JSON report."],
  }),
  burpCommunity: explain({
    whatPt: "Burp Suite Community Edition: proxy + Repeater + Decoder grátis.",
    whatEn: "Burp Suite Community Edition: free proxy + Repeater + Decoder.",
    preventsPt: "Análise manual descobre lógica de negócio que scanners automatizados perdem.",
    preventsEn: "Manual analysis finds business logic flaws that automated scanners miss.",
    bestPt: ["Configura cert CA Burp no browser.", "Usa Repeater para iterar payloads.", "Salva projecto para retomar testes."],
    bestEn: ["Install Burp CA cert in the browser.", "Use Repeater to iterate payloads.", "Save the project to resume testing."],
  }),
  juice: explain({
    whatPt: "OWASP Juice Shop é uma aplicação vulnerável Node.js para treinar pentesters legalmente.",
    whatEn: "OWASP Juice Shop is a vulnerable Node.js app for legal pentest training.",
    preventsPt: "Treinar em apps reais sem autorização é crime — Juice Shop é 100% legal.",
    preventsEn: "Training on real apps without authorization is a crime — Juice Shop is 100% legal.",
    bestPt: ["Roda em Docker isolado.", "Nunca exponhas à internet pública.", "Usa o CTF mode para gamificação."],
    bestEn: ["Run in isolated Docker.", "Never expose to public internet.", "Use CTF mode for gamification."],
  }),
  dvwa: explain({
    whatPt: "Damn Vulnerable Web App é o clássico LAMP com vulnerabilidades didácticas.",
    whatEn: "Damn Vulnerable Web App is the classic LAMP with didactic vulnerabilities.",
    preventsPt: "Permite praticar SQLi/XSS/CSRF de forma controlada.",
    preventsEn: "Lets you practice SQLi/XSS/CSRF in a controlled way.",
    bestPt: ["3 níveis de dificuldade — começa em low.", "Container efémero (sem volume persistente).", "Compara código vulnerável vs corrigido."],
    bestEn: ["3 difficulty levels — start at low.", "Ephemeral container (no persistent volume).", "Compare vulnerable vs fixed code."],
  }),
  webgoat: explain({
    whatPt: "OWASP WebGoat é uma plataforma com lições guiadas de segurança aplicacional.",
    whatEn: "OWASP WebGoat is a platform with guided application security lessons.",
    preventsPt: "Estrutura curricular é melhor para aprendizagem que CTF aleatório.",
    preventsEn: "Curricular structure is better for learning than random CTF.",
    bestPt: ["Lê a lição antes de tentar.", "Combina com WebWolf (toolkit incluído).", "Reporta progresso pessoal."],
    bestEn: ["Read the lesson before attempting.", "Combine with WebWolf (included toolkit).", "Track personal progress."],
  }),
} as const;
