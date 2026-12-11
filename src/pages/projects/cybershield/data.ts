import type { Flashcard } from "@/components/FlashcardDeck";
import type { QuizQuestion } from "@/components/QuizCard";
import tabSummary from "@/assets/cybershield/tab-1-summary-containment.png.asset.json";
import tabVolatile from "@/assets/cybershield/tab-2-volatile-state.png.asset.json";
import tabCustody from "@/assets/cybershield/tab-3-chain-of-custody.png.asset.json";
import tabLearn from "@/assets/cybershield/tab-4-learn.png.asset.json";
import tabReports from "@/assets/cybershield/tab-5-reports.png.asset.json";
import tabResponse from "@/assets/cybershield/tab-6-response.png.asset.json";
import tabRisk from "@/assets/cybershield/tab-7-risk.png.asset.json";
import closeCaseDialog from "@/assets/cybershield/close-case-dialog.png.asset.json";

export const REPO = "https://github.com/FernandesCyberSec/cybershield-dfir";

export const SCREENSHOTS = [
  { src: tabSummary.url, alt: "Separador 1. Summary & Containment: triagem do incidente, regra cs-lin-019, score 8.6 e comandos de contenção" },
  { src: tabVolatile.url, alt: "Separador 2. Volatile State: recolha de rede, processos e sessões pela ordem RFC 3227" },
  { src: tabCustody.url, alt: "Separador 3. Chain of Custody: pastas mestre e de trabalho, hashes SHA-256 e selagem do relatório" },
  { src: tabLearn.url, alt: "Separador 4. Learn: explicação da regra, porque dispara, o que pode explicar o alerta e a cadeia de ataque" },
  { src: tabReports.url, alt: "Separador 5. Reports: lista de relatórios com digest, selo e revisão, e guia de leitura do relatório forense" },
  { src: tabResponse.url, alt: "Separador 6. Response: playbook de resposta com fases do NIST SP 800-61 e comandos marcados como mudanças" },
  { src: tabRisk.url, alt: "Separador 7. Risk: risco residual, apetite de risco, tratamento proposto e normas ISO 27001, 27005 e 31000" },
  { src: closeCaseDialog.url, alt: "Diálogo Close case: veredicto de verdadeiro positivo, falso positivo ou atividade autorizada" },
];

export const FEATURES: { area: string; linux: string; windows: string }[] = [
  { area: "Deteção", linux: "Daemon systemd que lê auth.log e fast.log do Suricata", windows: "Serviço PowerShell que lê o Registo de Eventos (Security)" },
  { area: "Regras Sigma", linux: "Regras atuais compiladas em sigma_rules.json", windows: "Regras atuais por Event ID e EventData" },
  { area: "Cofre de auditoria", linux: "HMAC-SHA256, só acrescenta (append-only)", windows: "HMAC-SHA256, só acrescenta (append-only)" },
  { area: "Consola de triagem", linux: "Tkinter", windows: "WPF" },
  { area: "Notificações", linux: "Notificações de ambiente de trabalho", windows: "Notificações do Windows" },
  { area: "Contenção", linux: "Bloqueio de IP com UFW", windows: "Bloqueio de IP com a Firewall do Windows" },
  { area: "Evidências", linux: "Recolha pela ordem RFC 3227, manifesto SHA-256", windows: "Recolha pela ordem RFC 3227, manifesto SHA-256" },
  { area: "Relatórios", linux: "PDF (ReportLab)", windows: "HTML" },
];

export const SIM_EXAMPLES = [
  { label: "sudo (positivo)", line: "Dec  3 10:12:01 lab sudo:   joao : TTY=pts/0 ; PWD=/home/joao ; USER=root ; COMMAND=/usr/bin/apt update" },
  { label: "su falhado (excluído)", line: "Dec  3 10:15:22 lab su[2211]: FAILED SU (to root) joao on pts/1" },
  { label: "su autorizado (positivo)", line: "Dec  3 10:15:22 lab su[2211]: (to root) joao on pts/1" },
  { label: "useradd UID 0 (positivo)", line: "Dec  3 10:18:40 lab useradd[3120]: new user: name=backdoor, UID=0, GID=0, home=/home/backdoor, shell=/bin/bash" },
  { label: "cron (benigno)", line: "Dec  3 10:20:00 lab CRON[999]: pam_unix(cron:session): session opened for user root" },
];

export const NORMS = [
  { name: "ISO/IEC 27037", desc: "Identificação, recolha, aquisição e preservação de evidência digital." },
  { name: "RFC 3227", desc: "Ordem de volatilidade na recolha de evidências." },
  { name: "NIST SP 800-61", desc: "Guia de tratamento de incidentes de segurança." },
  { name: "MITRE ATT&CK", desc: "Táticas e técnicas usadas para mapear cada regra." },
  { name: "Sigma", desc: "Formato aberto de regras de deteção, convertível para vários SIEM." },
  { name: "Atomic Red Team", desc: "Testes pequenos para simular técnicas e validar deteções." },
];

const q = (questionPt: string, options: string[], correctIndex: number, explanationPt: string): QuizQuestion => ({
  questionPt, questionEn: questionPt, options: options.map((o) => ({ pt: o, en: o })), correctIndex, explanationPt, explanationEn: explanationPt,
});

export const CS_QUIZ: QuizQuestion[] = [
  q("Segundo a RFC 3227, o que se recolhe primeiro?", ["Registos e cache da CPU, memória", "Imagem do disco", "Cópias de segurança", "Documentação impressa"], 0, "Recolhe-se do mais volátil para o menos volátil: registos, cache e memória antes do disco."),
  q("Para que serve o manifesto SHA-256 das evidências?", ["Provar que os ficheiros não mudaram desde a recolha", "Cifrar as evidências", "Comprimir os ficheiros", "Enviar as evidências para a cloud"], 0, "O hash de cada ficheiro permite verificar mais tarde a integridade das evidências."),
  q("O que é uma regra Sigma?", ["Uma regra de deteção genérica em YAML, convertível para vários SIEM", "Um antivírus", "Um formato de imagem de disco", "Uma política de firewall"], 0, "Sigma descreve a deteção uma vez; ferramentas convertem-na para Splunk SPL, Elastic ES|QL, Wazuh, etc."),
  q("Como funciona a correlação de brute force do CyberShield?", ["5 falhas em 60 s pela mesma origem", "1 falha em 24 h", "10 sucessos seguidos", "Qualquer login de root"], 0, "Uma falha isolada é ruído; várias falhas da mesma origem num curto intervalo indicam ataque."),
  q("O que é um falso positivo?", ["Um alerta disparado por atividade legítima", "Um ataque não detetado", "Uma regra sem MITRE", "Um log corrompido"], 0, "Ex.: um administrador a usar sudo para atualizar pacotes. Documentar falsos positivos ajuda a afinar regras."),
  q("Que técnica MITRE corresponde ao abuso de sudo?", ["T1548.003", "T1110.001", "T1136.001", "T1595"], 0, "T1548.003 — Abuse Elevation Control Mechanism: Sudo and Sudo Caching."),
  q("Que técnica MITRE corresponde a adivinhar passwords?", ["T1110.001", "T1548.003", "T1136.001", "T1190"], 0, "T1110.001 — Brute Force: Password Guessing."),
  q("Que técnica MITRE corresponde a criar uma conta local?", ["T1136.001", "T1078.003", "T1110.001", "T1548.003"], 0, "T1136.001 — Create Account: Local Account (useradd, Event ID 4720)."),
  q("Qual a diferença entre os perfis LAB e PROD?", ["LAB envia todos os alertas para triagem; PROD só scores ≥ 7.0", "LAB desliga as regras", "PROD envia telemetria", "Não há diferença"], 0, "Em laboratório queres ver tudo para aprender; em produção reduzes ruído e só triagas o mais grave."),
  q("O score das regras do CyberShield é…", ["Um risco ao nível da regra na escala CVSS", "A avaliação oficial CVSS de uma vulnerabilidade", "O número de alertas", "A idade da regra"], 0, "Usa a escala 0–10 do CVSS para priorizar, mas não é uma avaliação de uma CVE."),
];

export const CS_FLASHCARDS: Flashcard[] = [
  ["O que significa DFIR?", "Digital Forensics & Incident Response — análise forense digital e resposta a incidentes."],
  ["Porque testar numa máquina virtual?", "A ferramenta bloqueia IPs e altera a firewall; numa VM podes reverter sem riscos."],
  ["O que é um cofre append-only com HMAC?", "Um registo onde só se acrescenta; cada entrada tem um HMAC-SHA256 que deteta alterações."],
  ["O que o CyberShield NÃO faz?", "Aquisição completa de RAM, imagem de disco nem cadeia de custódia com valor legal (usar AVML/LiME, gcore, ProcDump, WinPmem)."],
  ["Como se valida uma regra?", "Cada amostra rotulada em tests/samples tem de disparar exatamente a regra esperada."],
  ["Como chegam as regras ao Wazuh?", "São geradas a partir das mesmas regras Sigma, com níveis 8–13; consulta os IDs atuais no guia da integração."],
].map(([f, b]) => ({ frontPt: f, frontEn: f, backPt: b, backEn: b }));
