// OWASP ZAP (Zed Attack Proxy) section data:
// architecture, install, reports/alert flow, scan policies & scripts,
// lab integration checklist (VLAN 90 scanner vs. DMZ web apps) and a ZAP study deck.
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

export const COMPONENTS: { name: string; port: string; pt: string; en: string }[] = [
  { name: "ZAP Core / Proxy", port: "8080/TCP (local)", pt: "Proxy intercetor entre o browser e a aplicação: regista todos os pedidos e respostas na Sites Tree.", en: "Intercepting proxy between browser and app: records every request and response in the Sites Tree." },
  { name: "ZAP API", port: "8080/TCP (/JSON, /OTHER)", pt: "API REST protegida por API key usada para automação, CI/CD e integração com o SIEM.", en: "REST API protected by an API key used for automation, CI/CD and SIEM integration." },
  { name: "Spider / AJAX Spider", port: "—", pt: "Descobre URLs: o Spider clássico segue links HTML; o AJAX Spider conduz um browser real para SPAs.", en: "Discovers URLs: the classic Spider follows HTML links; the AJAX Spider drives a real browser for SPAs." },
  { name: "Passive Scanner", port: "—", pt: "Analisa o tráfego sem enviar pedidos novos: cabeçalhos em falta, cookies inseguros, fugas de informação.", en: "Analyses traffic without sending new requests: missing headers, insecure cookies, information leaks." },
  { name: "Active Scanner", port: "—", pt: "Envia payloads de ataque (SQLi, XSS, path traversal, RCE) segundo a Scan Policy escolhida.", en: "Sends attack payloads (SQLi, XSS, path traversal, RCE) according to the chosen Scan Policy." },
  { name: "Automation Framework / Docker", port: "—", pt: "Planos YAML e imagens zaproxy/zap-stable (baseline, full, api scan) para pipelines.", en: "YAML plans and zaproxy/zap-stable images (baseline, full, api scan) for pipelines." },
];

export const INSTALL_BLOCKS: InstructionBlock[] = [
  {
    id: "install",
    titlePt: "Instalar o ZAP no scanner da VLAN 90",
    titleEn: "Install ZAP on the VLAN 90 scanner",
    introPt: "O ZAP corre na mesma VM de SecOps (VLAN 90) que o OpenVAS, com acesso às aplicações web da DMZ (VLAN 40). Requer Java 17+; 2 vCPU / 4 GB RAM chegam.",
    introEn: "ZAP runs on the same SecOps VM (VLAN 90) as OpenVAS, with access to DMZ web apps (VLAN 40). Needs Java 17+; 2 vCPU / 4 GB RAM is enough.",
    code: `# Kali / Debian
sudo apt update && sudo apt install zaproxy
# ou Docker (recomendado para automação)
docker pull zaproxy/zap-stable
# modo daemon com API protegida
zap.sh -daemon -host 127.0.0.1 -port 8080 \\
  -config api.key='<API_KEY_FORTE>' \\
  -config api.addrs.addr.name=10.10.90.0/24 -config api.addrs.addr.regex=false`,
    stepsPt: [
      "Instala pelo gestor de pacotes ou usa a imagem oficial zaproxy/zap-stable.",
      "O modo -daemon arranca sem interface gráfica, ideal para servidor.",
      "Define sempre uma API key forte — sem ela qualquer pessoa na rede pode controlar o ZAP.",
      "Restringe os endereços autorizados na API à VLAN 90.",
      "Confirma com curl http://127.0.0.1:8080/JSON/core/view/version/?apikey=... que a API responde.",
    ],
    stepsEn: [
      "Install from the package manager or use the official zaproxy/zap-stable image.",
      "-daemon mode starts headless, ideal for a server.",
      "Always set a strong API key — without it anyone on the network can control ZAP.",
      "Restrict the API's allowed addresses to VLAN 90.",
      "Confirm with curl http://127.0.0.1:8080/JSON/core/view/version/?apikey=... that the API answers.",
    ],
  },
  {
    id: "context",
    titlePt: "Contexto, âmbito e autenticação",
    titleEn: "Context, scope and authentication",
    introPt: "Um Context define o que está em âmbito, como fazer login e que utilizadores usar. Sem âmbito o ZAP pode atacar domínios de terceiros.",
    introEn: "A Context defines what is in scope, how to log in and which users to use. Without scope ZAP may attack third-party domains.",
    code: `# excerto de plano Automation Framework (zap-plan.yaml)
env:
  contexts:
    - name: dmz-webapp
      urls: ["https://app.lab.local"]
      includePaths: ["https://app.lab.local/.*"]
      excludePaths: ["https://app.lab.local/logout.*"]
      authentication:
        method: form
        parameters:
          loginPageUrl: https://app.lab.local/login
          loginRequestUrl: https://app.lab.local/login
          loginRequestBody: "username={%username%}&password={%password%}"
        verification:
          method: response
          loggedInRegex: "\\\\QLogout\\\\E"
      users:
        - name: zap-tester
          credentials: { username: zap-tester, password: \${ZAP_PWD} }`,
    stepsPt: [
      "Inclui apenas os URLs da aplicação de teste; exclui logout para não terminar a sessão.",
      "Escolhe o método de autenticação: form, JSON, HTTP/NTLM, script ou browser-based.",
      "Define o indicador de sessão (loggedInRegex) para o ZAP saber quando refazer o login.",
      "Usa um utilizador dedicado de teste, nunca contas reais, e passa a password por variável de ambiente.",
    ],
    stepsEn: [
      "Include only the test app URLs; exclude logout so the session is not killed.",
      "Pick the auth method: form, JSON, HTTP/NTLM, script or browser-based.",
      "Set the session indicator (loggedInRegex) so ZAP knows when to log in again.",
      "Use a dedicated test user, never real accounts, and pass the password via an environment variable.",
    ],
  },
  {
    id: "baseline",
    titlePt: "Baseline scan (passivo) em Docker",
    titleEn: "Baseline scan (passive) in Docker",
    introPt: "O baseline faz spider durante 1 minuto e só scan passivo — seguro para correr contra produção e em cada commit.",
    introEn: "The baseline spiders for 1 minute and runs passive scanning only — safe against production and on every commit.",
    code: `docker run --rm -v $(pwd):/zap/wrk:rw -t zaproxy/zap-stable \\
  zap-baseline.py -t https://app.lab.local \\
  -r baseline.html -J baseline.json -c rules.conf -I`,
    stepsPt: [
      "-t indica o alvo; -r e -J geram relatório HTML e JSON na pasta montada.",
      "-c rules.conf permite marcar regras como IGNORE, WARN ou FAIL.",
      "-I evita que avisos (WARN) falhem o pipeline; só FAIL interrompe.",
      "Corre-o em cada build e guarda o JSON como evidência.",
    ],
    stepsEn: [
      "-t sets the target; -r and -J produce HTML and JSON reports in the mounted folder.",
      "-c rules.conf lets you mark rules as IGNORE, WARN or FAIL.",
      "-I stops warnings (WARN) from failing the pipeline; only FAIL breaks it.",
      "Run it on every build and keep the JSON as evidence.",
    ],
  },
  {
    id: "full",
    titlePt: "Full scan e API scan",
    titleEn: "Full scan and API scan",
    introPt: "O full scan acrescenta AJAX Spider e scan ativo — só em ambientes de teste autorizados. O API scan importa OpenAPI/GraphQL/SOAP.",
    introEn: "The full scan adds the AJAX Spider and active scanning — authorised test environments only. The API scan imports OpenAPI/GraphQL/SOAP.",
    code: `docker run --rm -v $(pwd):/zap/wrk:rw -t zaproxy/zap-stable \\
  zap-full-scan.py -t https://staging.lab.local -j -r full.html

docker run --rm -v $(pwd):/zap/wrk:rw -t zaproxy/zap-stable \\
  zap-api-scan.py -t https://api.lab.local/openapi.json -f openapi -r api.html`,
    stepsPt: [
      "-j ativa o AJAX Spider para aplicações JavaScript.",
      "O scan ativo envia payloads reais: pode criar registos, enviar emails ou apagar dados.",
      "Para APIs, -f indica o formato (openapi, soap, graphql).",
      "Agenda o full scan fora de horas e avisa o SOC para não disparar o SOAR.",
    ],
    stepsEn: [
      "-j enables the AJAX Spider for JavaScript apps.",
      "Active scanning sends real payloads: it may create records, send emails or delete data.",
      "For APIs, -f sets the format (openapi, soap, graphql).",
      "Schedule the full scan off-hours and warn the SOC so SOAR does not fire.",
    ],
  },
  {
    id: "automation",
    titlePt: "Automação via API e CI/CD",
    titleEn: "Automation via API and CI/CD",
    introPt: "Corre o plano YAML completo e envia os alertas para o SIEM (Wazuh/Elastic).",
    introEn: "Run the full YAML plan and ship alerts to the SIEM (Wazuh/Elastic).",
    code: `zap.sh -cmd -autorun /zap/wrk/zap-plan.yaml
# exportar alertas via API
curl -s "http://127.0.0.1:8080/JSON/alert/view/alerts/?baseurl=https://app.lab.local&apikey=$ZAP_KEY" \\
  | jq -c '.alerts[]' >> /var/log/zap/alerts.json`,
    stepsPt: [
      "-cmd -autorun executa o plano (spider, passive, active, report) e termina.",
      "O endpoint alert/view/alerts devolve todos os alertas em JSON.",
      "Uma linha JSON por alerta facilita a ingestão pelo agente Wazuh ou Elastic Agent.",
      "Cria uma regra no SIEM para alertas de risco High.",
    ],
    stepsEn: [
      "-cmd -autorun runs the plan (spider, passive, active, report) and exits.",
      "The alert/view/alerts endpoint returns every alert as JSON.",
      "One JSON line per alert makes ingestion by the Wazuh or Elastic Agent easy.",
      "Create a SIEM rule for High-risk alerts.",
    ],
  },
];

export const DASHBOARDS: { name: string; pt: string; en: string; readPt: string; readEn: string }[] = [
  { name: "Sites Tree", pt: "Árvore de todos os URLs descobertos por proxy e spider.", en: "Tree of every URL discovered by proxy and spider.", readPt: "Ramos a vermelho têm alertas; se faltam áreas, o spider não as alcançou — revê autenticação.", readEn: "Red branches have alerts; missing areas mean the spider never reached them — review authentication." },
  { name: "Alerts", pt: "Lista de alertas agrupados por risco (High/Medium/Low/Informational).", en: "Alerts grouped by risk (High/Medium/Low/Informational).", readPt: "Lê sempre risco + confiança juntos; High com confiança Low exige validação manual.", readEn: "Always read risk and confidence together; High with Low confidence needs manual validation." },
  { name: "History", pt: "Todos os pedidos e respostas HTTP registados.", en: "Every recorded HTTP request and response.", readPt: "Usa-o para reproduzir um alerta e anexar o pedido como evidência.", readEn: "Use it to reproduce an alert and attach the request as evidence." },
  { name: "Active Scan", pt: "Progresso por regra, número de pedidos e tempo.", en: "Progress per rule, request count and time.", readPt: "Regras muito lentas indicam WAF/rate limit — ajusta threads e delay.", readEn: "Very slow rules point to a WAF/rate limit — tune threads and delay." },
  { name: "Traditional / Risk & Confidence HTML Report", pt: "Relatório exportável com descrição, solução, CWE e WASC.", en: "Exportable report with description, solution, CWE and WASC.", readPt: "O template Risk & Confidence é o mais útil para gestão e auditoria.", readEn: "The Risk & Confidence template is the most useful for management and audit." },
  { name: "SARIF / JSON", pt: "Formatos máquina para GitHub/GitLab e SIEM.", en: "Machine formats for GitHub/GitLab and SIEM.", readPt: "SARIF aparece diretamente nos alertas de code scanning do repositório.", readEn: "SARIF shows up directly in the repository's code scanning alerts." },
];

export const ALERT_FLOW: { step: string; pt: string; en: string }[] = [
  { step: "1 · Context", pt: "Definir âmbito, exclusões e autenticação.", en: "Define scope, exclusions and authentication." },
  { step: "2 · Explore", pt: "Proxy manual + Spider + AJAX Spider para mapear a aplicação.", en: "Manual proxy + Spider + AJAX Spider to map the app." },
  { step: "3 · Passive", pt: "Scan passivo automático sobre todo o tráfego.", en: "Automatic passive scan over all traffic." },
  { step: "4 · Active", pt: "Scan ativo com a Scan Policy adequada (só em ambiente autorizado).", en: "Active scan with the right Scan Policy (authorised environment only)." },
  { step: "5 · Triage", pt: "Validar manualmente, marcar False Positive ou ajustar confiança.", en: "Validate manually, mark False Positive or adjust confidence." },
  { step: "6 · Report", pt: "Exportar HTML/JSON/SARIF e enviar alertas ao SIEM.", en: "Export HTML/JSON/SARIF and ship alerts to the SIEM." },
  { step: "7 · Ticket & SLA", pt: "Abrir ticket com prazo por risco (ligado ao módulo SLA de vulnerabilidades).", en: "Open a ticket with a risk-based deadline (tied to the vulnerability SLA module)." },
  { step: "8 · Retest", pt: "Repetir o scan e comparar alertas para provar a correção.", en: "Re-run the scan and compare alerts to prove the fix." },
];

export const RULE_BLOCKS: InstructionBlock[] = [
  {
    id: "policy",
    titlePt: "Scan Policies — força e limiar",
    titleEn: "Scan Policies — strength and threshold",
    introPt: "Cada regra ativa tem Attack Strength (quantos pedidos) e Alert Threshold (sensibilidade). Cria políticas próprias por tipo de aplicação.",
    introEn: "Each active rule has an Attack Strength (how many requests) and an Alert Threshold (sensitivity). Build your own policies per app type.",
    code: `# Analyse > Scan Policy Manager > Add
Policy: lab-dmz-php
  Injection        Strength: HIGH    Threshold: MEDIUM
  Server Security  Strength: MEDIUM  Threshold: MEDIUM
  Client Browser   Strength: MEDIUM  Threshold: LOW
  Miscellaneous    Strength: LOW     Threshold: HIGH
  Disabled: "Buffer Overflow", "Format String"   # irrelevantes em PHP`,
    stepsPt: [
      "Strength LOW/MEDIUM/HIGH/INSANE controla o número de payloads por parâmetro.",
      "Threshold LOW gera mais alertas (e falsos positivos); HIGH só reporta o mais certo.",
      "Desativa regras irrelevantes para a tecnologia para poupar tempo.",
      "Guarda e exporta a política para a reutilizar no Docker com -z.",
    ],
    stepsEn: [
      "Strength LOW/MEDIUM/HIGH/INSANE controls the number of payloads per parameter.",
      "Threshold LOW raises more alerts (and false positives); HIGH only reports the surest.",
      "Disable rules irrelevant to the technology to save time.",
      "Save and export the policy to reuse it in Docker with -z.",
    ],
  },
  {
    id: "risk",
    titlePt: "Risco, confiança e mapeamento OWASP Top 10",
    titleEn: "Risk, confidence and OWASP Top 10 mapping",
    introPt: "Cada alerta tem risco (High/Medium/Low/Info), confiança (Confirmed/High/Medium/Low/False Positive), CWE e WASC.",
    introEn: "Each alert has a risk (High/Medium/Low/Info), confidence (Confirmed/High/Medium/Low/False Positive), CWE and WASC.",
    code: `40012  Cross Site Scripting (Reflected)   High    A03 Injection   CWE-79
40018  SQL Injection                       High    A03 Injection   CWE-89
10202  Absence of Anti-CSRF Tokens         Medium  A01 Access      CWE-352
10038  CSP Header Not Set                  Medium  A05 Misconfig   CWE-693
10010  Cookie No HttpOnly Flag             Low     A05 Misconfig   CWE-1004`,
    stepsPt: [
      "O ID do plugin identifica a regra (útil no rules.conf).",
      "Mapeia cada alerta para o OWASP Top 10 2021 no relatório executivo.",
      "O CWE liga o achado ao catálogo de fraquezas e às bases de remediação.",
      "Prioriza High com confiança High/Confirmed primeiro.",
    ],
    stepsEn: [
      "The plugin ID identifies the rule (handy in rules.conf).",
      "Map each alert to the OWASP Top 10 2021 in the executive report.",
      "The CWE links the finding to the weakness catalogue and remediation guidance.",
      "Prioritise High with High/Confirmed confidence first.",
    ],
  },
  {
    id: "fp",
    titlePt: "Falsos positivos e Alert Filters",
    titleEn: "False positives and Alert Filters",
    introPt: "Depois de validar manualmente, usa Alert Filters para mudar o risco ou marcar False Positive de forma persistente e documentada.",
    introEn: "After manual validation, use Alert Filters to change risk or mark False Positive persistently and with documentation.",
    code: `# rules.conf (baseline/full scan)
10038	WARN	(CSP Header Not Set)
10096	IGNORE	(Timestamp Disclosure - falso positivo validado em 2026-09)
40012	FAIL	(XSS Reflected)
# Alert Filter (GUI): Context dmz-webapp > Rule 10096 > New risk: False Positive`,
    stepsPt: [
      "Nunca ignores sem validar — reproduz o pedido no History ou Request Editor.",
      "Documenta o motivo e a data na própria linha de configuração.",
      "Alert Filters podem ser globais ou por Context.",
      "Revê os filtros a cada trimestre; a aplicação muda.",
    ],
    stepsEn: [
      "Never ignore without validating — replay the request in History or the Request Editor.",
      "Document the reason and date on the config line itself.",
      "Alert Filters can be global or per Context.",
      "Review filters every quarter; the app changes.",
    ],
  },
  {
    id: "scripts",
    titlePt: "Scripts e regras personalizadas",
    titleEn: "Scripts and custom rules",
    introPt: "O ZAP suporta scripts JavaScript/Python (Graal.js/Jython) para regras passivas, ativas, autenticação e HTTP Sender.",
    introEn: "ZAP supports JavaScript/Python scripts (Graal.js/Jython) for passive, active, authentication and HTTP Sender rules.",
    code: `// Passive rule: detetar header interno exposto
function scan(ps, msg, src) {
  var h = msg.getResponseHeader().getHeader("X-Internal-Host");
  if (h) {
    ps.newAlert().setRisk(2).setConfidence(2)
      .setName("Internal host header disclosed")
      .setDescription("Response exposes " + h)
      .setCweId(200).setWascId(13).raise();
  }
}`,
    stepsPt: [
      "Cria o script em Scripts > Passive Rules > New Script.",
      "scan() é chamado para cada resposta; msg dá acesso ao pedido e à resposta.",
      "Risco 2 = Medium, confiança 2 = Medium.",
      "Ativa o script e testa navegando pela aplicação através do proxy.",
    ],
    stepsEn: [
      "Create the script under Scripts > Passive Rules > New Script.",
      "scan() runs for each response; msg gives access to request and response.",
      "Risk 2 = Medium, confidence 2 = Medium.",
      "Enable the script and test by browsing the app through the proxy.",
    ],
  },
];

export type ChecklistItem = { id: string; pt: string; en: string; validationPt: string; validationEn: string };
export type ChecklistPhase = { id: string; titlePt: string; titleEn: string; items: ChecklistItem[] };

export const LAB_CHECKLIST: ChecklistPhase[] = [
  {
    id: "prep",
    titlePt: "Fase 1 — Autorização e rede",
    titleEn: "Phase 1 — Authorisation and network",
    items: [
      { id: "zap-auth", pt: "Obter autorização escrita (Rules of Engagement) para as aplicações a testar.", en: "Get written authorisation (Rules of Engagement) for the apps under test.", validationPt: "RoE assinado guardado no dossiê.", validationEn: "Signed RoE stored in the dossier." },
      { id: "zap-net", pt: "Permitir no MikroTik o acesso da VLAN 90 às aplicações da DMZ (VLAN 40) em 80/443.", en: "Allow VLAN 90 to reach DMZ apps (VLAN 40) on 80/443 on the MikroTik.", validationPt: "curl -I https://app.lab.local responde a partir do scanner.", validationEn: "curl -I https://app.lab.local answers from the scanner." },
      { id: "zap-allow", pt: "Adicionar o IP do scanner à allowlist do WAF/SOAR durante a janela de testes.", en: "Add the scanner IP to the WAF/SOAR allowlist during the test window.", validationPt: "Scan não gera bloqueio automático.", validationEn: "The scan does not trigger an automatic block." },
    ],
  },
  {
    id: "setup",
    titlePt: "Fase 2 — Instalação e API",
    titleEn: "Phase 2 — Install and API",
    items: [
      { id: "zap-install", pt: "Instalar ZAP (pacote ou Docker zap-stable).", en: "Install ZAP (package or Docker zap-stable).", validationPt: "zap.sh -version devolve a versão.", validationEn: "zap.sh -version prints the version." },
      { id: "zap-key", pt: "Configurar API key forte e restringir endereços à VLAN 90.", en: "Set a strong API key and restrict addresses to VLAN 90.", validationPt: "Pedido sem apikey é recusado.", validationEn: "A request without apikey is refused." },
      { id: "zap-cert", pt: "Instalar o certificado raiz do ZAP só no browser de testes.", en: "Install the ZAP root certificate only in the test browser.", validationPt: "HTTPS interceptado sem avisos no browser de testes.", validationEn: "HTTPS is intercepted without warnings in the test browser." },
    ],
  },
  {
    id: "context",
    titlePt: "Fase 3 — Contexto e autenticação",
    titleEn: "Phase 3 — Context and authentication",
    items: [
      { id: "zap-scope", pt: "Criar Context com include/exclude (excluir logout e domínios externos).", en: "Create a Context with include/exclude (exclude logout and external domains).", validationPt: "Sites Tree só mostra o domínio em âmbito.", validationEn: "Sites Tree shows only the in-scope domain." },
      { id: "zap-user", pt: "Configurar autenticação e utilizador de teste dedicado.", en: "Configure authentication and a dedicated test user.", validationPt: "Spider como utilizador alcança páginas autenticadas.", validationEn: "Spidering as the user reaches authenticated pages." },
      { id: "zap-spider", pt: "Correr Spider e AJAX Spider.", en: "Run Spider and AJAX Spider.", validationPt: "Todas as áreas funcionais aparecem na Sites Tree.", validationEn: "All functional areas show in the Sites Tree." },
    ],
  },
  {
    id: "scan",
    titlePt: "Fase 4 — Scan e triagem",
    titleEn: "Phase 4 — Scan and triage",
    items: [
      { id: "zap-baseline", pt: "Correr baseline scan e rever alertas passivos.", en: "Run a baseline scan and review passive alerts.", validationPt: "baseline.json gerado.", validationEn: "baseline.json produced." },
      { id: "zap-active", pt: "Correr scan ativo com política própria em staging.", en: "Run an active scan with a custom policy on staging.", validationPt: "Relatório full.html gerado sem erros de autenticação.", validationEn: "full.html produced with no authentication errors." },
      { id: "zap-triage", pt: "Validar High/Medium manualmente e registar falsos positivos em Alert Filters.", en: "Manually validate High/Medium and record false positives in Alert Filters.", validationPt: "Cada FP tem justificação e data.", validationEn: "Each FP has a justification and date." },
    ],
  },
  {
    id: "ops",
    titlePt: "Fase 5 — Operação e conformidade",
    titleEn: "Phase 5 — Operations and compliance",
    items: [
      { id: "zap-ci", pt: "Integrar baseline no pipeline CI com rules.conf.", en: "Integrate the baseline into CI with rules.conf.", validationPt: "Pipeline falha num XSS de teste.", validationEn: "Pipeline fails on a test XSS." },
      { id: "zap-siem", pt: "Enviar alertas JSON para Wazuh/Elastic.", en: "Ship JSON alerts to Wazuh/Elastic.", validationPt: "Alertas ZAP visíveis no SIEM.", validationEn: "ZAP alerts visible in the SIEM." },
      { id: "zap-sla", pt: "Abrir tickets com prazo SLA por risco e reteste após correção.", en: "Open tickets with risk-based SLA and retest after the fix.", validationPt: "Reteste sem o alerta original.", validationEn: "Retest no longer shows the original alert." },
    ],
  },
];

export const ZAP_FLASHCARDS: Flashcard[] = [
  { frontPt: "O que é o OWASP ZAP?", frontEn: "What is OWASP ZAP?", backPt: "Zed Attack Proxy: scanner DAST open-source que funciona como proxy intercetor entre o browser e a aplicação web.", backEn: "Zed Attack Proxy: an open-source DAST scanner acting as an intercepting proxy between browser and web app." },
  { frontPt: "Diferença entre scan passivo e ativo?", frontEn: "Passive vs active scan?", backPt: "O passivo só analisa o tráfego existente; o ativo envia payloads de ataque e pode alterar dados.", backEn: "Passive only analyses existing traffic; active sends attack payloads and may change data." },
  { frontPt: "Para que serve o AJAX Spider?", frontEn: "What is the AJAX Spider for?", backPt: "Conduz um browser real para descobrir URLs gerados por JavaScript em SPAs.", backEn: "Drives a real browser to discover JavaScript-generated URLs in SPAs." },
  { frontPt: "O que é um Context?", frontEn: "What is a Context?", backPt: "Conjunto de URLs em âmbito com exclusões, método de autenticação, gestão de sessão e utilizadores.", backEn: "A set of in-scope URLs with exclusions, auth method, session management and users." },
  { frontPt: "Attack Strength vs Alert Threshold?", frontEn: "Attack Strength vs Alert Threshold?", backPt: "Strength = quantos pedidos por parâmetro; Threshold = sensibilidade para levantar alerta.", backEn: "Strength = how many requests per parameter; Threshold = sensitivity for raising an alert." },
  { frontPt: "Que faz o zap-baseline.py?", frontEn: "What does zap-baseline.py do?", backPt: "Spider de 1 minuto + scan passivo; seguro para produção e CI.", backEn: "1-minute spider + passive scan; safe for production and CI." },
  { frontPt: "Que níveis de confiança existem?", frontEn: "Which confidence levels exist?", backPt: "False Positive, Low, Medium, High e Confirmed.", backEn: "False Positive, Low, Medium, High and Confirmed." },
  { frontPt: "Como tratar um falso positivo?", frontEn: "How to handle a false positive?", backPt: "Validar manualmente e criar Alert Filter (ou IGNORE no rules.conf) com justificação e data.", backEn: "Validate manually and create an Alert Filter (or IGNORE in rules.conf) with justification and date." },
  { frontPt: "Porque proteger a API do ZAP?", frontEn: "Why protect the ZAP API?", backPt: "Quem controla a API pode lançar ataques a partir do scanner; usa API key e restringe endereços.", backEn: "Whoever controls the API can launch attacks from the scanner; use an API key and restrict addresses." },
  { frontPt: "Que formatos de relatório são úteis?", frontEn: "Which report formats are useful?", backPt: "HTML (Risk & Confidence) para pessoas, JSON para SIEM e SARIF para GitHub/GitLab.", backEn: "HTML (Risk & Confidence) for people, JSON for SIEM and SARIF for GitHub/GitLab." },
  { frontPt: "DAST vs SAST?", frontEn: "DAST vs SAST?", backPt: "DAST (ZAP) testa a aplicação a correr, de fora; SAST analisa o código-fonte.", backEn: "DAST (ZAP) tests the running app from outside; SAST analyses source code." },
  { frontPt: "Porque excluir o logout do Context?", frontEn: "Why exclude logout from the Context?", backPt: "O spider/scan clicaria no logout e perderia a sessão autenticada.", backEn: "The spider/scan would hit logout and lose the authenticated session." },
];

const o = (pt: string, en = pt) => ({ pt, en });

export const ZAP_QUIZ: QuizQuestion[] = [
  { questionPt: "Que tipo de ferramenta é o ZAP?", questionEn: "What type of tool is ZAP?", options: [o("DAST", "DAST"), o("SAST"), o("SIEM"), o("EDR")], correctIndex: 0, explanationPt: "Testa a aplicação em execução — DAST.", explanationEn: "It tests the running app — DAST." },
  { questionPt: "Qual o scan seguro para produção?", questionEn: "Which scan is safe for production?", options: [o("Baseline (passivo)", "Baseline (passive)"), o("Full scan"), o("Active scan INSANE"), o("Fuzzer")], correctIndex: 0, explanationPt: "O baseline não envia ataques.", explanationEn: "The baseline sends no attacks." },
  { questionPt: "Que componente descobre URLs gerados por JavaScript?", questionEn: "Which component finds JavaScript-generated URLs?", options: [o("AJAX Spider"), o("Spider clássico", "Classic Spider"), o("Passive Scanner"), o("Fuzzer")], correctIndex: 0, explanationPt: "O AJAX Spider usa um browser real.", explanationEn: "The AJAX Spider uses a real browser." },
  { questionPt: "O que define o Alert Threshold?", questionEn: "What does the Alert Threshold define?", options: [o("Sensibilidade do alerta", "Alert sensitivity"), o("Número de pedidos", "Request count"), o("Número de threads", "Thread count"), o("Duração do scan", "Scan duration")], correctIndex: 0, explanationPt: "O número de pedidos é o Attack Strength.", explanationEn: "Request count is the Attack Strength." },
  { questionPt: "No rules.conf, que valor faz falhar o pipeline?", questionEn: "In rules.conf, which value fails the pipeline?", options: [o("FAIL"), o("WARN"), o("IGNORE"), o("INFO")], correctIndex: 0, explanationPt: "Só FAIL interrompe (com -I os WARN não falham).", explanationEn: "Only FAIL breaks it (with -I, WARNs do not fail)." },
  { questionPt: "Porque se exclui o logout do Context?", questionEn: "Why exclude logout from the Context?", options: [o("Para não perder a sessão", "To keep the session"), o("Por desempenho", "For performance"), o("Por ser ilegal", "Because it is illegal"), o("Para reduzir alertas", "To reduce alerts")], correctIndex: 0, explanationPt: "Chamar logout termina a sessão autenticada.", explanationEn: "Calling logout ends the authenticated session." },
  { questionPt: "Que formato integra com code scanning do GitHub?", questionEn: "Which format integrates with GitHub code scanning?", options: [o("SARIF"), o("CSV"), o("PDF"), o("XML GMP")], correctIndex: 0, explanationPt: "SARIF é o formato padrão de code scanning.", explanationEn: "SARIF is the standard code scanning format." },
  { questionPt: "O alerta 40018 corresponde a:", questionEn: "Alert 40018 is:", options: [o("SQL Injection"), o("XSS Reflected"), o("CSRF"), o("CSP em falta", "Missing CSP")], correctIndex: 0, explanationPt: "40018 = SQL Injection (CWE-89).", explanationEn: "40018 = SQL Injection (CWE-89)." },
  { questionPt: "O que é obrigatório antes de um scan ativo?", questionEn: "What is mandatory before an active scan?", options: [o("Autorização escrita", "Written authorisation"), o("Desligar o WAF", "Turn off the WAF"), o("Usar contas reais", "Use real accounts"), o("Correr em produção", "Run in production")], correctIndex: 0, explanationPt: "Sem RoE um scan ativo pode ser ilegal.", explanationEn: "Without RoE an active scan may be illegal." },
  { questionPt: "Que categoria OWASP Top 10 2021 inclui XSS?", questionEn: "Which OWASP Top 10 2021 category includes XSS?", options: [o("A03 Injection"), o("A01 Broken Access Control"), o("A05 Security Misconfiguration"), o("A07 Identification Failures")], correctIndex: 0, explanationPt: "Em 2021 o XSS passou para A03 Injection.", explanationEn: "In 2021 XSS moved into A03 Injection." },
];
