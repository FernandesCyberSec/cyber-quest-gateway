/**
 * Catálogo central de explicações pedagógicas para cada ferramenta/página
 * dos centros SecOps, GRC e OSINT.
 *
 * Estrutura:
 *  - what     → O que faz (parágrafo + bullets)
 *  - prevents → O que previne / mitiga
 *  - howTo    → Como prevenir / boas práticas (bullets accionáveis)
 *
 * Conteúdo 100% conceptual, alinhado com RGPD, ISO 27001, NIST CSF e PTES.
 * Não inclui comandos ofensivos prontos a usar.
 */

export type ToolExplanation = {
  whatPt: string;
  whatEn: string;
  whatBulletsPt?: string[];
  whatBulletsEn?: string[];
  preventsPt: string;
  preventsEn: string;
  preventsBulletsPt?: string[];
  preventsBulletsEn?: string[];
  howToPt: string;
  howToEn: string;
  howToBulletsPt: string[];
  howToBulletsEn: string[];
};

export const TOOL_EXPLANATIONS: Record<string, ToolExplanation> = {
  // ---------------- SecOps Center ----------------
  "edr-dashboard": {
    whatPt:
      "O Endpoint Detection & Response (EDR) recolhe telemetria contínua dos endpoints (processos, rede, ficheiros, registos) e correlaciona-a para detetar comportamento malicioso. O dashboard concentra alertas, score de risco por host e ações de contenção.",
    whatEn:
      "Endpoint Detection & Response (EDR) continuously collects endpoint telemetry (processes, network, files, registry) and correlates it to detect malicious behaviour. The dashboard centralises alerts, host risk score and containment actions.",
    whatBulletsPt: [
      "Visibilidade em tempo real do parque de endpoints.",
      "Triagem de alertas por severidade e técnica MITRE ATT&CK.",
      "Ações rápidas: isolar host, matar processo, recolher artefactos.",
    ],
    whatBulletsEn: [
      "Real-time visibility across the endpoint estate.",
      "Alert triage by severity and MITRE ATT&CK technique.",
      "Quick actions: isolate host, kill process, collect artefacts.",
    ],
    preventsPt:
      "Reduz o tempo de deteção (MTTD) e contenção (MTTC) de ameaças que escapam ao antivírus tradicional.",
    preventsEn:
      "Reduces detection (MTTD) and containment (MTTC) time for threats that evade traditional antivirus.",
    preventsBulletsPt: [
      "Ransomware em estágio inicial (descoberta, persistência).",
      "Living-off-the-land (PowerShell, WMI) sem assinatura.",
      "Movimento lateral entre estações.",
    ],
    preventsBulletsEn: [
      "Early-stage ransomware (discovery, persistence).",
      "Living-off-the-land (PowerShell, WMI) without signatures.",
      "Lateral movement between workstations.",
    ],
    howToPt:
      "Para tirar o máximo partido de um EDR, alinha a operação com os controlos preventivos de hardening e gestão de identidade.",
    howToEn:
      "To get the most out of an EDR, align operations with hardening and identity management preventive controls.",
    howToBulletsPt: [
      "Garante 100% de cobertura do parque (sem endpoints órfãos).",
      "Ativa modo prevenção (block) sempre que possível, não só deteção.",
      "Define playbooks SOAR para isolamento automático em alertas críticos.",
      "Revê regularmente exclusões — são vetor frequente de bypass.",
      "Integra com IdP (SSO, MFA) e logs no SIEM.",
    ],
    howToBulletsEn: [
      "Ensure 100% endpoint coverage (no orphan hosts).",
      "Enable prevention mode (block) where possible, not only detection.",
      "Define SOAR playbooks for automatic isolation on critical alerts.",
      "Periodically review exclusions — they are a common bypass vector.",
      "Integrate with IdP (SSO, MFA) and ship logs to the SIEM.",
    ],
  },

  "edr-workflow": {
    whatPt:
      "Modelo do fluxo Detect → Triage → Contain → Eradicate → Recover. Mostra como um alerta percorre o SOC desde o sensor até ao fecho do incidente.",
    whatEn:
      "Models the Detect → Triage → Contain → Eradicate → Recover flow. Shows how an alert travels through the SOC from sensor to incident closure.",
    preventsPt:
      "Evita decisões ad-hoc durante incidentes, reduzindo erros de comunicação e perda de evidência forense.",
    preventsEn:
      "Avoids ad-hoc decisions during incidents, reducing communication errors and loss of forensic evidence.",
    howToPt:
      "Operacionaliza o workflow com runbooks versionados e métricas claras (SLA por fase).",
    howToEn:
      "Operationalise the workflow with versioned runbooks and clear metrics (per-phase SLA).",
    howToBulletsPt: [
      "Documenta runbooks por tipo de alerta (phishing, ransomware, brute-force).",
      "Define RACI: quem isola, quem comunica, quem reporta à CNPD.",
      "Mede MTTD/MTTC e revê em retrospetivas mensais.",
      "Mantém chain of custody das evidências.",
    ],
    howToBulletsEn: [
      "Document runbooks per alert type (phishing, ransomware, brute-force).",
      "Define RACI: who isolates, who communicates, who reports to the DPA.",
      "Measure MTTD/MTTC and review in monthly retrospectives.",
      "Maintain chain of custody of evidence.",
    ],
  },

  "edr-threats": {
    whatPt:
      "Catálogo das ameaças mais detetadas: famílias de malware, técnicas MITRE ATT&CK e padrões de comportamento (TTPs). Apoio à priorização do SOC.",
    whatEn:
      "Catalogue of the most-detected threats: malware families, MITRE ATT&CK techniques and behavioural patterns (TTPs). Supports SOC prioritisation.",
    preventsPt:
      "Permite focar deteções e formação onde o risco real está, reduzindo fadiga de alertas.",
    preventsEn:
      "Lets you focus detections and training where the real risk lies, reducing alert fatigue.",
    howToPt:
      "Cruza os TTPs detetados com o teu modelo de ameaça e fecha lacunas com regras específicas.",
    howToEn:
      "Cross-reference detected TTPs with your threat model and close gaps with specific rules.",
    howToBulletsPt: [
      "Mapeia deteções para MITRE ATT&CK (cobertura por tática).",
      "Faz purple-teaming periódico para validar regras.",
      "Bloqueia execução em locais comuns de payload (Temp, AppData).",
      "Ativa AMSI, PowerShell ScriptBlock Logging e Sysmon.",
    ],
    howToBulletsEn: [
      "Map detections to MITRE ATT&CK (coverage per tactic).",
      "Run periodic purple-teaming to validate rules.",
      "Block execution in common payload locations (Temp, AppData).",
      "Enable AMSI, PowerShell ScriptBlock Logging and Sysmon.",
    ],
  },

  "siem-dashboard": {
    whatPt:
      "Um SIEM (Security Information and Event Management) agrega logs de múltiplas fontes (firewall, EDR, IdP, aplicações) e aplica regras de correlação para gerar alertas acionáveis.",
    whatEn:
      "A SIEM (Security Information and Event Management) aggregates logs from multiple sources (firewall, EDR, IdP, applications) and applies correlation rules to generate actionable alerts.",
    preventsPt:
      "Detecção atempada de ataques multi-etapa que individualmente passam despercebidos.",
    preventsEn:
      "Timely detection of multi-stage attacks that go unnoticed in isolation.",
    preventsBulletsPt: [
      "Brute-force seguido de login bem sucedido fora de horário.",
      "Exfiltração lenta (low-and-slow).",
      "Account takeover por padrão geográfico anómalo.",
    ],
    preventsBulletsEn: [
      "Brute-force followed by successful login out-of-hours.",
      "Slow exfiltration (low-and-slow).",
      "Account takeover via anomalous geographic pattern.",
    ],
    howToPt:
      "A qualidade do SIEM depende da qualidade dos logs ingeridos e das regras escritas.",
    howToEn:
      "SIEM quality depends on the quality of ingested logs and the rules written.",
    howToBulletsPt: [
      "Normaliza logs com schemas (CEF, ECS, OCSF).",
      "Define retenção alinhada com requisitos legais (RGPD/NIS2).",
      "Cria regras baseadas em ATT&CK com contexto de identidade.",
      "Monitoriza falhas de ingestão (silent failures).",
    ],
    howToBulletsEn: [
      "Normalise logs with schemas (CEF, ECS, OCSF).",
      "Set retention aligned with legal requirements (GDPR/NIS2).",
      "Build ATT&CK-based rules with identity context.",
      "Monitor ingestion failures (silent failures).",
    ],
  },

  "ir-timeline": {
    whatPt:
      "Reconstrução cronológica de um incidente — quem fez o quê, em que sistema e a que hora — para análise forense e relatório.",
    whatEn:
      "Chronological reconstruction of an incident — who did what, on which system, at what time — for forensic analysis and reporting.",
    preventsPt:
      "Suporta a obrigação legal de notificação (RGPD art. 33, NIS2) e melhora controlos via lições aprendidas.",
    preventsEn:
      "Supports legal notification duties (GDPR art. 33, NIS2) and improves controls through lessons learned.",
    howToPt:
      "Garante carimbo temporal fiável e fontes corroborantes.",
    howToEn:
      "Ensure reliable timestamps and corroborating sources.",
    howToBulletsPt: [
      "Sincronização NTP em todos os sistemas.",
      "Logs imutáveis (WORM) ou assinados.",
      "Documenta hipóteses descartadas, não só as confirmadas.",
    ],
    howToBulletsEn: [
      "NTP synchronisation across all systems.",
      "Immutable (WORM) or signed logs.",
      "Document discarded hypotheses, not only confirmed ones.",
    ],
  },

  "network-cli": {
    whatPt:
      "Comandos de referência para diagnóstico e hardening de rede em equipamentos Cisco/Juniper/Linux.",
    whatEn:
      "Reference commands for network diagnostics and hardening on Cisco/Juniper/Linux gear.",
    preventsPt:
      "Erros de configuração que originam exposição (portas abertas, ACLs permissivas).",
    preventsEn:
      "Configuration errors leading to exposure (open ports, permissive ACLs).",
    howToPt:
      "Aplica baseline de configuração e revê com peer-review.",
    howToEn:
      "Apply a configuration baseline and review with peer-review.",
    howToBulletsPt: [
      "Usa CIS Benchmarks como referência.",
      "Versiona configurações em Git (RANCID, Oxidized).",
      "Restringe gestão a out-of-band.",
    ],
    howToBulletsEn: [
      "Use CIS Benchmarks as reference.",
      "Version configurations in Git (RANCID, Oxidized).",
      "Restrict management to out-of-band networks.",
    ],
  },

  "vlans-subnets": {
    whatPt:
      "Segmentação lógica (VLANs) e física (subnets) que limita o blast radius de um compromisso.",
    whatEn:
      "Logical (VLANs) and physical (subnets) segmentation that limits the blast radius of a compromise.",
    preventsPt:
      "Movimento lateral, broadcast storms e exposição entre zonas (DMZ ↔ interna).",
    preventsEn:
      "Lateral movement, broadcast storms and cross-zone exposure (DMZ ↔ internal).",
    howToPt:
      "Desenha as zonas com base em sensibilidade e função, não em conveniência.",
    howToEn:
      "Design zones based on sensitivity and function, not convenience.",
    howToBulletsPt: [
      "Default-deny entre VLANs; abre apenas o necessário.",
      "Documenta um diagrama de zonas e fluxos.",
      "Inspeciona tráfego inter-VLAN com firewall L7.",
    ],
    howToBulletsEn: [
      "Default-deny between VLANs; open only what is needed.",
      "Document a zone & flow diagram.",
      "Inspect inter-VLAN traffic with an L7 firewall.",
    ],
  },

  "port-hardening": {
    whatPt:
      "Reduz a superfície de ataque desativando portas, serviços e protocolos não necessários (Telnet, SMBv1, SNMPv1).",
    whatEn:
      "Reduces the attack surface by disabling unneeded ports, services and protocols (Telnet, SMBv1, SNMPv1).",
    preventsPt:
      "Exploração de protocolos legacy e ataques de port-scanning bem sucedidos.",
    preventsEn:
      "Exploitation of legacy protocols and successful port-scanning attacks.",
    howToPt:
      "Usa princípios de mínimo privilégio nos serviços de rede.",
    howToEn:
      "Apply least-privilege to network services.",
    howToBulletsPt: [
      "Inventário de serviços expostos (Nmap, Nessus).",
      "Desativa SMBv1, NetBIOS, LLMNR.",
      "Port security e 802.1X em portas de acesso.",
    ],
    howToBulletsEn: [
      "Inventory exposed services (Nmap, Nessus).",
      "Disable SMBv1, NetBIOS, LLMNR.",
      "Port security and 802.1X on access ports.",
    ],
  },

  "threat-intel": {
    whatPt:
      "Cyber Threat Intelligence (CTI) recolhe, contextualiza e prioriza informação sobre adversários (TTPs, IoCs, campanhas).",
    whatEn:
      "Cyber Threat Intelligence (CTI) gathers, contextualises and prioritises adversary information (TTPs, IoCs, campaigns).",
    preventsPt:
      "Decisões de defesa cegas — permite focar onde o risco está e antecipar ataques.",
    preventsEn:
      "Blind defence decisions — lets you focus where risk is and anticipate attacks.",
    howToPt:
      "Consome feeds em formato STIX/TAXII e integra com SIEM e EDR.",
    howToEn:
      "Consume STIX/TAXII feeds and integrate with SIEM and EDR.",
    howToBulletsPt: [
      "Define requisitos de inteligência (PIRs).",
      "Avalia confiança e relevância de cada feed.",
      "Partilha com pares (ISACs, CERT.PT).",
    ],
    howToBulletsEn: [
      "Define intelligence requirements (PIRs).",
      "Assess confidence and relevance of each feed.",
      "Share with peers (ISACs, national CERT).",
    ],
  },

  "arsenal-pentest": {
    whatPt:
      "Catálogo de comandos por fase do PTES (Recon, Web, Exploração, Pós-Exploração, Reporting). Conteúdo educativo para uso em ambiente autorizado.",
    whatEn:
      "Command catalogue per PTES phase (Recon, Web, Exploitation, Post-exploitation, Reporting). Educational content for authorised use only.",
    preventsPt:
      "Pentests improvisados, com cobertura inconsistente e relatórios pobres.",
    preventsEn:
      "Improvised pentests with inconsistent coverage and poor reports.",
    howToPt:
      "Antes de qualquer ação técnica, garante autorização escrita e âmbito definido (Rules of Engagement).",
    howToEn:
      "Before any technical action, secure written authorisation and defined scope (Rules of Engagement).",
    howToBulletsPt: [
      "Contrato + RoE com janelas de tempo, IPs e exclusões.",
      "Notifica blue team conforme combinado (whitebox/greybox/blackbox).",
      "Captura evidência reproducível (CVSS + PoC).",
      "Re-teste após remediação.",
    ],
    howToBulletsEn: [
      "Contract + RoE with time windows, IPs and exclusions.",
      "Notify blue team as agreed (whitebox/greybox/blackbox).",
      "Capture reproducible evidence (CVSS + PoC).",
      "Re-test after remediation.",
    ],
  },

  "cve-lab": {
    whatPt:
      "Laboratório isolado para reproduzir CVEs públicos, validar mitigações e produzir relatórios de impacto.",
    whatEn:
      "Isolated lab to reproduce public CVEs, validate mitigations and produce impact reports.",
    preventsPt:
      "Aplicação cega de patches sem perceber o impacto real ou as mitigações compensatórias.",
    preventsEn:
      "Blind patch application without understanding real impact or compensating mitigations.",
    howToPt:
      "Mantém o lab estritamente segregado da rede produtiva.",
    howToEn:
      "Keep the lab strictly segregated from the production network.",
    howToBulletsPt: [
      "Snapshots antes de cada teste.",
      "Sem credenciais reais ou dados pessoais no lab.",
      "Documenta vetor, CVSS, PoC e mitigação.",
    ],
    howToBulletsEn: [
      "Snapshot before every test.",
      "No real credentials or personal data in the lab.",
      "Document vector, CVSS, PoC and mitigation.",
    ],
  },

  "vuln-mgmt": {
    whatPt:
      "Ciclo contínuo de descoberta → priorização → remediação → verificação de vulnerabilidades.",
    whatEn:
      "Continuous discovery → prioritisation → remediation → verification cycle for vulnerabilities.",
    preventsPt:
      "Acumulação de dívida de segurança e exploração de CVEs com patch disponível há meses.",
    preventsEn:
      "Build-up of security debt and exploitation of CVEs with patches available for months.",
    howToPt:
      "Prioriza por risco real (exploitabilidade + exposição + criticidade do ativo), não só por CVSS.",
    howToEn:
      "Prioritise by real risk (exploitability + exposure + asset criticality), not CVSS alone.",
    howToBulletsPt: [
      "Usa EPSS e CISA KEV além do CVSS.",
      "SLA de remediação por severidade (ex.: crítica < 7 dias).",
      "Scan autenticado para reduzir falsos negativos.",
    ],
    howToBulletsEn: [
      "Use EPSS and CISA KEV alongside CVSS.",
      "Remediation SLA per severity (e.g., critical < 7 days).",
      "Authenticated scans to reduce false negatives.",
    ],
  },

  "log-analysis": {
    whatPt:
      "Inspeção e correlação manual ou assistida de logs de aplicação, sistema e rede.",
    whatEn:
      "Manual or assisted inspection and correlation of application, system and network logs.",
    preventsPt:
      "Cegueira a sinais fracos que precedem incidentes graves.",
    preventsEn:
      "Blindness to weak signals that precede major incidents.",
    howToPt:
      "Centraliza, normaliza e protege a integridade dos logs.",
    howToEn:
      "Centralise, normalise and protect log integrity.",
    howToBulletsPt: [
      "Logs imutáveis ou com hash chain.",
      "Retenção mínima alinhada com NIS2/RGPD.",
      "Pseudonimização de identificadores quando permita análise.",
    ],
    howToBulletsEn: [
      "Immutable logs or hash-chained.",
      "Minimum retention aligned with NIS2/GDPR.",
      "Pseudonymise identifiers when it still allows analysis.",
    ],
  },

  "osint-domains-portfolio": {
    whatPt:
      "Investigação OSINT focada em domínios e infraestrutura web (DNS, WHOIS, certificados, subdomínios).",
    whatEn:
      "OSINT investigation focused on domains and web infrastructure (DNS, WHOIS, certificates, subdomains).",
    preventsPt:
      "Exposição involuntária via subdomínios esquecidos, certificados em CT logs e WHOIS verboso.",
    preventsEn:
      "Inadvertent exposure via forgotten subdomains, CT-log certificates and verbose WHOIS.",
    howToPt:
      "Monitoriza continuamente a tua própria pegada externa.",
    howToEn:
      "Continuously monitor your own external footprint.",
    howToBulletsPt: [
      "Inventário de subdomínios (Amass, Subfinder).",
      "Alerta em emissões de certificado novas (CT logs).",
      "WHOIS privacy ligado por defeito.",
    ],
    howToBulletsEn: [
      "Subdomain inventory (Amass, Subfinder).",
      "Alert on new certificate issuances (CT logs).",
      "WHOIS privacy enabled by default.",
    ],
  },

  "osint-metadata-portfolio": {
    whatPt:
      "Análise de metadados embebidos em ficheiros públicos (PDF, DOCX, JPEG): autor, software, GPS, caminhos internos.",
    whatEn:
      "Analysis of metadata embedded in public files (PDF, DOCX, JPEG): author, software, GPS, internal paths.",
    preventsPt:
      "Vazamento involuntário de informação interna através de ficheiros publicados.",
    preventsEn:
      "Inadvertent leakage of internal information through published files.",
    howToPt:
      "Aplica scrubbing de metadados antes da publicação.",
    howToEn:
      "Apply metadata scrubbing before publication.",
    howToBulletsPt: [
      "Pipeline automático de remoção (ExifTool, mat2).",
      "Política interna de produção de documentos.",
      "Formação às áreas de marketing e comunicação.",
    ],
    howToBulletsEn: [
      "Automated removal pipeline (ExifTool, mat2).",
      "Internal document production policy.",
      "Training for marketing and communications teams.",
    ],
  },

  // ---------------- GRC Center ----------------
  "iso27001": {
    whatPt:
      "Norma internacional para Sistemas de Gestão de Segurança da Informação (SGSI). Define um ciclo PDCA e 93 controlos no Anexo A (versão 2022).",
    whatEn:
      "International standard for Information Security Management Systems (ISMS). Defines a PDCA cycle and 93 controls in Annex A (2022 version).",
    preventsPt:
      "Gestão ad-hoc da segurança, sem visão de risco e sem evidência auditável.",
    preventsEn:
      "Ad-hoc security management without a risk view or auditable evidence.",
    howToPt:
      "Implementa o SGSI por etapas: âmbito → análise de risco → controlos → auditoria.",
    howToEn:
      "Implement the ISMS in stages: scope → risk analysis → controls → audit.",
    howToBulletsPt: [
      "Define âmbito e contexto (cláusula 4).",
      "Inventário de ativos e análise de risco (cláusula 6).",
      "Statement of Applicability (SoA) com justificação por controlo.",
      "Auditoria interna anual + revisão pela Direção.",
    ],
    howToBulletsEn: [
      "Define scope and context (clause 4).",
      "Asset inventory and risk analysis (clause 6).",
      "Statement of Applicability (SoA) with control rationale.",
      "Annual internal audit + management review.",
    ],
  },

  "nist-csf": {
    whatPt:
      "Framework do NIST organizado em funções (Govern, Identify, Protect, Detect, Respond, Recover) com tiers de maturidade.",
    whatEn:
      "NIST framework organised into functions (Govern, Identify, Protect, Detect, Respond, Recover) with maturity tiers.",
    preventsPt:
      "Lacunas de cobertura ao longo do ciclo de vida da defesa.",
    preventsEn:
      "Coverage gaps along the defence lifecycle.",
    howToPt:
      "Faz autoavaliação por função e cria roadmap para subir de tier.",
    howToEn:
      "Self-assess per function and build a roadmap to climb tiers.",
    howToBulletsPt: [
      "Mapeia controlos existentes às subcategorias.",
      "Define tier alvo por função (ex.: Detect = Tier 3).",
      "Reavalia anualmente.",
    ],
    howToBulletsEn: [
      "Map existing controls to subcategories.",
      "Define target tier per function (e.g., Detect = Tier 3).",
      "Reassess yearly.",
    ],
  },

  "nis2": {
    whatPt:
      "Diretiva (UE) 2022/2555 que obriga entidades essenciais e importantes a medidas técnicas e organizativas, gestão de risco da cadeia de fornecimento e notificação de incidentes em 24h/72h.",
    whatEn:
      "Directive (EU) 2022/2555 requiring essential and important entities to adopt technical and organisational measures, supply-chain risk management and incident notification within 24h/72h.",
    preventsPt:
      "Coimas até 10M€ ou 2% do volume de negócios e responsabilização pessoal de administradores.",
    preventsEn:
      "Fines up to €10M or 2% of turnover and personal accountability of management.",
    howToPt:
      "Mapeia obrigações ao teu setor (Anexo I/II) e aproveita o ISO 27001 como base.",
    howToEn:
      "Map obligations to your sector (Annex I/II) and leverage ISO 27001 as foundation.",
    howToBulletsPt: [
      "Identifica se és entidade essencial ou importante.",
      "Avalia o risco da cadeia de fornecimento.",
      "Procedimento de notificação ao CSIRT nacional.",
      "Formação obrigatória da gestão.",
    ],
    howToBulletsEn: [
      "Identify whether you are essential or important entity.",
      "Assess supply-chain risk.",
      "Notification procedure to the national CSIRT.",
      "Mandatory management training.",
    ],
  },

  "cybercrime-law": {
    whatPt:
      "Lei n.º 109/2009 (Lei do Cibercrime PT) e Convenção de Budapeste — definem crimes informáticos, regime processual e cooperação internacional.",
    whatEn:
      "Portuguese Law 109/2009 (Cybercrime Act) and Budapest Convention — define cyber offences, procedural regime and international cooperation.",
    preventsPt:
      "Atuações de pentest/red-team sem autorização escrita são crime (acesso ilegítimo, art. 6.º).",
    preventsEn:
      "Pentest/red-team actions without written authorisation are a crime (illegitimate access, art. 6).",
    howToPt:
      "Trabalha sempre com âmbito documentado e cadeia de custódia.",
    howToEn:
      "Always work with documented scope and chain of custody.",
    howToBulletsPt: [
      "Contrato + RoE assinados antes de qualquer teste.",
      "Preserva evidência (hash, timestamp).",
      "Reporta CSIRT em incidentes que afetem terceiros.",
    ],
    howToBulletsEn: [
      "Signed contract + RoE before any test.",
      "Preserve evidence (hash, timestamp).",
      "Report to CSIRT for incidents affecting third parties.",
    ],
  },

  "drp": {
    whatPt:
      "Disaster Recovery Plan: procedimentos para recuperar sistemas tecnológicos após disrupção (RTO/RPO definidos).",
    whatEn:
      "Disaster Recovery Plan: procedures to recover IT systems after disruption (with defined RTO/RPO).",
    preventsPt:
      "Recuperações improvisadas, perda de dados além do tolerado e tempo de paragem desalinhado com o negócio.",
    preventsEn:
      "Improvised recoveries, data loss beyond tolerance and downtime misaligned with business needs.",
    howToPt:
      "Define RTO/RPO por serviço e testa a recuperação regularmente.",
    howToEn:
      "Define RTO/RPO per service and test recovery regularly.",
    howToBulletsPt: [
      "Backups 3-2-1, com cópias offline/imutáveis.",
      "Teste anual completo de DR (não apenas restore parcial).",
      "Runbooks por sistema crítico.",
    ],
    howToBulletsEn: [
      "3-2-1 backups, with offline/immutable copies.",
      "Annual full DR test (not just partial restore).",
      "Runbooks per critical system.",
    ],
  },

  "iso22301": {
    whatPt:
      "Norma internacional para Sistemas de Gestão de Continuidade de Negócio (BCMS).",
    whatEn:
      "International standard for Business Continuity Management Systems (BCMS).",
    preventsPt:
      "Disrupções operacionais prolongadas com impacto financeiro e reputacional.",
    preventsEn:
      "Prolonged operational disruptions with financial and reputational impact.",
    howToPt:
      "Aplica o ciclo PDCA com BIA, estratégias e exercícios.",
    howToEn:
      "Apply the PDCA cycle with BIA, strategies and exercises.",
    howToBulletsPt: [
      "Business Impact Analysis (BIA) atualizada anualmente.",
      "Plano de comunicação interna e externa em crise.",
      "Exercícios tabletop e de campo.",
    ],
    howToBulletsEn: [
      "Annually updated Business Impact Analysis (BIA).",
      "Internal and external crisis communication plan.",
      "Tabletop and field exercises.",
    ],
  },

  "risk-matrix": {
    whatPt:
      "Matriz 5×5 de probabilidade × impacto, baseada em ISO 31000, para classificar riscos em escala visual.",
    whatEn:
      "5×5 probability × impact matrix, ISO 31000-based, to classify risks visually.",
    preventsPt:
      "Decisões de tratamento sem critério partilhado e priorização errática.",
    preventsEn:
      "Treatment decisions without shared criteria and erratic prioritisation.",
    howToPt:
      "Calibra as escalas com a Direção e revê trimestralmente.",
    howToEn:
      "Calibrate scales with management and review quarterly.",
    howToBulletsPt: [
      "Define apetite e tolerância ao risco.",
      "Cada risco com responsável (owner).",
      "Reavaliação após mudanças significativas.",
    ],
    howToBulletsEn: [
      "Define risk appetite and tolerance.",
      "Each risk with an owner.",
      "Re-assess after significant changes.",
    ],
  },

  "risk-treatment": {
    whatPt:
      "Quatro estratégias de tratamento: Mitigar, Transferir, Aceitar, Evitar.",
    whatEn:
      "Four treatment strategies: Mitigate, Transfer, Accept, Avoid.",
    preventsPt:
      "Foco excessivo em mitigação técnica, ignorando seguro, contratos ou descontinuação.",
    preventsEn:
      "Excessive focus on technical mitigation, ignoring insurance, contracts or discontinuation.",
    howToPt:
      "A escolha deve ser justificada pela razão custo/benefício e pela tolerância ao risco.",
    howToEn:
      "The choice must be justified by cost/benefit and risk tolerance.",
    howToBulletsPt: [
      "Documenta justificação no plano de tratamento.",
      "Riscos aceites com aprovação formal.",
      "Reavalia controlos compensatórios.",
    ],
    howToBulletsEn: [
      "Document rationale in the treatment plan.",
      "Accepted risks with formal approval.",
      "Reassess compensating controls.",
    ],
  },

  "risk-register": {
    whatPt:
      "Registo central de riscos com identificação, owner, controlos, score e plano de tratamento.",
    whatEn:
      "Central risk register with identification, owner, controls, score and treatment plan.",
    preventsPt:
      "Riscos esquecidos entre departamentos e responsabilidades difusas.",
    preventsEn:
      "Risks lost between departments and diffuse responsibilities.",
    howToPt:
      "Mantém uma fonte única de verdade integrada com o BIA e o SoA.",
    howToEn:
      "Keep a single source of truth integrated with BIA and SoA.",
    howToBulletsPt: [
      "Revisão mensal pelo CISO.",
      "Métricas (KRIs) por risco crítico.",
      "Integração com gestão de incidentes.",
    ],
    howToBulletsEn: [
      "Monthly review by the CISO.",
      "Per critical-risk KRIs.",
      "Integration with incident management.",
    ],
  },

  "bia": {
    whatPt:
      "Business Impact Analysis: identifica processos críticos, dependências, RTO/RPO e impacto financeiro/operacional de uma disrupção.",
    whatEn:
      "Business Impact Analysis: identifies critical processes, dependencies, RTO/RPO and financial/operational impact of a disruption.",
    preventsPt:
      "Estratégias de continuidade desalinhadas com o que realmente importa ao negócio.",
    preventsEn:
      "Continuity strategies misaligned with what truly matters to the business.",
    howToPt:
      "Faz entrevistas com donos de processo e valida com a gestão.",
    howToEn:
      "Interview process owners and validate with management.",
    howToBulletsPt: [
      "Atualização anual ou após mudanças.",
      "Mapa de dependências (TI, terceiros, instalações).",
      "RTO/RPO por processo, não só por sistema.",
    ],
    howToBulletsEn: [
      "Annual update or after changes.",
      "Dependency map (IT, third-parties, facilities).",
      "RTO/RPO per process, not just per system.",
    ],
  },

  "awareness": {
    whatPt:
      "Programa contínuo de sensibilização: phishing simulado, formação modular, métricas de cliques e reportes.",
    whatEn:
      "Continuous awareness programme: simulated phishing, modular training, click and report metrics.",
    preventsPt:
      "O fator humano continua a ser o vetor mais explorado (phishing, ransomware).",
    preventsEn:
      "The human factor remains the most exploited vector (phishing, ransomware).",
    howToPt:
      "Combina campanhas frequentes, microlearning e cultura just-in-time.",
    howToEn:
      "Combine frequent campaigns, microlearning and just-in-time culture.",
    howToBulletsPt: [
      "Phishing simulado mensal por persona.",
      "Reforço positivo para quem reporta.",
      "KPIs: taxa de reporte > taxa de cliques.",
    ],
    howToBulletsEn: [
      "Monthly persona-based phishing simulations.",
      "Positive reinforcement for reporters.",
      "KPIs: report rate > click rate.",
    ],
  },

  "audit-trail": {
    whatPt:
      "Registo imutável de eventos sensíveis (logins, alterações de configuração, acessos a dados pessoais) para fins forenses e de conformidade.",
    whatEn:
      "Immutable log of sensitive events (logins, configuration changes, personal-data access) for forensic and compliance purposes.",
    preventsPt:
      "Repúdio de ações por colaboradores e impossibilidade de provar conformidade.",
    preventsEn:
      "Action repudiation by users and inability to prove compliance.",
    howToPt:
      "Garante integridade, retenção e separação de funções.",
    howToEn:
      "Ensure integrity, retention and segregation of duties.",
    howToBulletsPt: [
      "Logs hash-chained ou WORM.",
      "Acesso restrito a auditores.",
      "Retenção alinhada com RGPD/NIS2.",
    ],
    howToBulletsEn: [
      "Hash-chained or WORM logs.",
      "Auditor-only access.",
      "Retention aligned with GDPR/NIS2.",
    ],
  },

  "checker": {
    whatPt:
      "Verificador de conformidade rápido entre os controlos atuais e um framework alvo.",
    whatEn:
      "Quick conformity checker between current controls and a target framework.",
    preventsPt:
      "Surpresas em auditoria por desconhecimento de gaps.",
    preventsEn:
      "Audit surprises due to unknown gaps.",
    howToPt:
      "Usa para autoavaliação periódica antes de auditoria formal.",
    howToEn:
      "Use for periodic self-assessment before formal audit.",
    howToBulletsPt: [
      "Combina com evidência documental real.",
      "Não substitui auditoria de terceira parte.",
      "Ações corretivas com prazo e responsável.",
    ],
    howToBulletsEn: [
      "Combine with real documentary evidence.",
      "Does not replace third-party audit.",
      "Corrective actions with deadline and owner.",
    ],
  },

  "framework-comparator": {
    whatPt:
      "Compara mapeamentos entre ISO 27001, NIST CSF, NIS2 e RGPD para evitar trabalho duplicado.",
    whatEn:
      "Compares mappings across ISO 27001, NIST CSF, NIS2 and GDPR to avoid duplicated effort.",
    preventsPt:
      "Implementar controlos várias vezes para frameworks diferentes.",
    preventsEn:
      "Implementing controls multiple times for different frameworks.",
    howToPt:
      "Aproveita controlos comuns como núcleo do programa.",
    howToEn:
      "Leverage common controls as programme core.",
    howToBulletsPt: [
      "Catálogo único de controlos com referências cruzadas.",
      "Owner único por controlo.",
      "Evidência reutilizada entre frameworks.",
    ],
    howToBulletsEn: [
      "Single control catalogue with cross-references.",
      "Single owner per control.",
      "Evidence reused across frameworks.",
    ],
  },

  "gdpr": {
    whatPt:
      "Regulamento (UE) 2016/679 — protege dados pessoais de pessoas singulares na UE. Bases legais, direitos do titular, DPIA, notificação à CNPD em 72h.",
    whatEn:
      "Regulation (EU) 2016/679 — protects personal data of natural persons in the EU. Legal bases, data subject rights, DPIA, supervisory authority notification within 72h.",
    preventsPt:
      "Coimas até 20M€ ou 4% do volume de negócios mundial e ações cíveis de titulares.",
    preventsEn:
      "Fines up to €20M or 4% of worldwide turnover and civil actions by data subjects.",
    howToPt:
      "Trata dados por defeito como passivo: minimiza, pseudonimiza, documenta.",
    howToEn:
      "Treat data as liability by default: minimise, pseudonymise, document.",
    howToBulletsPt: [
      "Registo de Atividades de Tratamento (RAT, art. 30.º).",
      "Privacy by Design e Default (art. 25.º).",
      "DPIA para tratamentos de alto risco.",
      "Procedimento de exercício de direitos em < 30 dias.",
    ],
    howToBulletsEn: [
      "Records of Processing Activities (ROPA, art. 30).",
      "Privacy by Design & Default (art. 25).",
      "DPIA for high-risk processing.",
      "Rights-exercise procedure within 30 days.",
    ],
  },

  "executive-dashboard": {
    whatPt:
      "Visão consolidada para administração: postura de risco, conformidade, incidentes, KPIs/KRIs.",
    whatEn:
      "Board-level consolidated view: risk posture, compliance, incidents, KPIs/KRIs.",
    preventsPt:
      "Decisões estratégicas sem visibilidade do risco cibernético.",
    preventsEn:
      "Strategic decisions without visibility of cyber risk.",
    howToPt:
      "Mostra tendências e impacto no negócio, não apenas números técnicos.",
    howToEn:
      "Show trends and business impact, not just technical numbers.",
    howToBulletsPt: [
      "Métricas alinhadas com objetivos do negócio.",
      "Linguagem executiva, sem jargão.",
      "Atualização mensal mínima.",
    ],
    howToBulletsEn: [
      "Metrics aligned with business goals.",
      "Executive language, no jargon.",
      "Monthly update at minimum.",
    ],
  },

  "generate-report": {
    whatPt:
      "Geração de relatórios estruturados (executivo, técnico, conformidade) com base nas evidências do programa.",
    whatEn:
      "Generation of structured reports (executive, technical, compliance) based on programme evidence.",
    preventsPt:
      "Relatórios inconsistentes entre auditorias e perda de tempo manual.",
    preventsEn:
      "Inconsistent reports across audits and manual time loss.",
    howToPt:
      "Padroniza templates e separa audiências.",
    howToEn:
      "Standardise templates and separate audiences.",
    howToBulletsPt: [
      "Template executivo (1 página).",
      "Template técnico com evidência.",
      "Versionamento e assinatura digital.",
    ],
    howToBulletsEn: [
      "Executive template (1 page).",
      "Technical template with evidence.",
      "Versioning and digital signature.",
    ],
  },

  // ---------------- OSINT Center ----------------
  "dns-whois": {
    whatPt:
      "Recolha de informação pública via consultas DNS (A, AAAA, MX, TXT, NS) e WHOIS sobre o titular do domínio.",
    whatEn:
      "Public information collection via DNS queries (A, AAAA, MX, TXT, NS) and WHOIS about the domain holder.",
    preventsPt:
      "WHOIS verboso pode expor nome, email e morada do registante; DNS revela serviços e fornecedores.",
    preventsEn:
      "Verbose WHOIS may expose registrant name, email and address; DNS reveals services and providers.",
    howToPt:
      "Reduz a tua pegada externa.",
    howToEn:
      "Reduce your external footprint.",
    howToBulletsPt: [
      "WHOIS privacy / proxy ligado.",
      "Subdomínios internos não expostos publicamente.",
      "Registos TXT mínimos (SPF/DKIM/DMARC corretos, sem extras).",
    ],
    howToBulletsEn: [
      "WHOIS privacy/proxy enabled.",
      "Internal subdomains not publicly exposed.",
      "Minimal TXT records (correct SPF/DKIM/DMARC, no extras).",
    ],
  },

  "subdomains": {
    whatPt:
      "Enumeração de subdomínios através de DNS bruteforce, certificados (CT logs) e fontes passivas.",
    whatEn:
      "Subdomain enumeration via DNS bruteforce, certificates (CT logs) and passive sources.",
    preventsPt:
      "Subdomínios esquecidos (dev, staging, beta) são porta de entrada frequente.",
    preventsEn:
      "Forgotten subdomains (dev, staging, beta) are a frequent entry point.",
    howToPt:
      "Mantém um inventário vivo e protege ambientes não-produtivos.",
    howToEn:
      "Maintain a living inventory and protect non-production environments.",
    howToBulletsPt: [
      "Scan recorrente externo (Amass, Subfinder).",
      "VPN/SSO obrigatório em dev e staging.",
      "Decommission documentado (não basta tirar do DNS).",
    ],
    howToBulletsEn: [
      "Recurring external scan (Amass, Subfinder).",
      "VPN/SSO mandatory on dev and staging.",
      "Documented decommissioning (DNS removal alone is not enough).",
    ],
  },

  "asn-bgp": {
    whatPt:
      "Mapeamento de ASN, prefixos e relações BGP do alvo. Útil para perceber a infraestrutura de rede e dependências de upstreams.",
    whatEn:
      "Mapping of target ASN, prefixes and BGP relationships. Useful to understand network infrastructure and upstream dependencies.",
    preventsPt:
      "Hijacks BGP e route leaks que afetem disponibilidade ou interceção de tráfego.",
    preventsEn:
      "BGP hijacks and route leaks affecting availability or traffic interception.",
    howToPt:
      "Adota práticas MANRS e RPKI.",
    howToEn:
      "Adopt MANRS and RPKI practices.",
    howToBulletsPt: [
      "ROAs assinados (RPKI).",
      "Filtros de prefixo no peering.",
      "Monitorização de hijacks (BGPmon, ThousandEyes).",
    ],
    howToBulletsEn: [
      "Signed ROAs (RPKI).",
      "Prefix filters at peering.",
      "Hijack monitoring (BGPmon, ThousandEyes).",
    ],
  },

  "ssl-certs": {
    whatPt:
      "Inspeção de certificados X.509 expostos: emissor, validade, algoritmos, SANs, presença em Certificate Transparency.",
    whatEn:
      "Inspection of exposed X.509 certificates: issuer, validity, algorithms, SANs, presence in Certificate Transparency.",
    preventsPt:
      "Certificados auto-assinados, expirados ou com algoritmos fracos (SHA-1) em produção.",
    preventsEn:
      "Self-signed, expired or weak-algorithm (SHA-1) certificates in production.",
    howToPt:
      "Automatiza emissão e renovação.",
    howToEn:
      "Automate issuance and renewal.",
    howToBulletsPt: [
      "ACME (Let's Encrypt) com renovação automática.",
      "Inventário central de certificados.",
      "Alerta a 30/14/7 dias da expiração.",
    ],
    howToBulletsEn: [
      "ACME (Let's Encrypt) with automatic renewal.",
      "Central certificate inventory.",
      "Alerts at 30/14/7 days before expiration.",
    ],
  },

  "shodan": {
    whatPt:
      "Motor de busca de dispositivos expostos à Internet: portas, banners, versões, geolocalização.",
    whatEn:
      "Search engine for Internet-exposed devices: ports, banners, versions, geolocation.",
    preventsPt:
      "Serviços expostos sem necessidade (RDP, bases de dados, ICS) e versões vulneráveis.",
    preventsEn:
      "Unnecessary exposed services (RDP, databases, ICS) and vulnerable versions.",
    howToPt:
      "Faz auditoria externa contínua à tua presença pública.",
    howToEn:
      "Run continuous external auditing of your public presence.",
    howToBulletsPt: [
      "Monitor da tua faixa IP e ASN.",
      "Default-deny no firewall externo.",
      "Banners minimizados (sem versão completa).",
    ],
    howToBulletsEn: [
      "Monitor your IP range and ASN.",
      "Default-deny on the external firewall.",
      "Minimised banners (no full version).",
    ],
  },

  "social-networks": {
    whatPt:
      "Footprinting em plataformas sociais — identifica perfis, exposição e padrões de comunicação a partir de dados públicos.",
    whatEn:
      "Footprinting on social platforms — identifies profiles, exposure and communication patterns from public data.",
    preventsPt:
      "Engenharia social dirigida (spear-phishing, impersonation) e doxxing.",
    preventsEn:
      "Targeted social engineering (spear-phishing, impersonation) and doxxing.",
    howToPt:
      "Educa colaboradores e aplica princípios de minimização.",
    howToEn:
      "Educate staff and apply minimisation principles.",
    howToBulletsPt: [
      "Política interna de exposição em redes sociais.",
      "Formação anti-phishing personalizado.",
      "Monitorização de impersonation de marca.",
    ],
    howToBulletsEn: [
      "Internal social-media exposure policy.",
      "Targeted anti-phishing training.",
      "Brand impersonation monitoring.",
    ],
  },

  "email-harvesting": {
    whatPt:
      "Recolha de emails corporativos a partir de fontes públicas (websites, theHarvester, Hunter.io).",
    whatEn:
      "Corporate email collection from public sources (websites, theHarvester, Hunter.io).",
    preventsPt:
      "Padrões de email previsíveis facilitam phishing massivo e password spraying.",
    preventsEn:
      "Predictable email patterns enable bulk phishing and password spraying.",
    howToPt:
      "Reduz exposição e fortalece autenticação.",
    howToEn:
      "Reduce exposure and strengthen authentication.",
    howToBulletsPt: [
      "Aliases por função (rh@, juridico@) com inbox protegida.",
      "MFA resistente a phishing (FIDO2) em contas críticas.",
      "Filtros anti-spoofing (DMARC quarantine/reject).",
    ],
    howToBulletsEn: [
      "Function aliases (hr@, legal@) with protected inboxes.",
      "Phishing-resistant MFA (FIDO2) on critical accounts.",
      "Anti-spoofing filters (DMARC quarantine/reject).",
    ],
  },

  "breach-data": {
    whatPt:
      "Verificação de credenciais em dumps públicos (HaveIBeenPwned, DeHashed) — apenas com dados fictícios neste site.",
    whatEn:
      "Credential verification in public dumps (HaveIBeenPwned, DeHashed) — using fictional data only on this site.",
    preventsPt:
      "Reutilização de passwords leaked entre sites (credential stuffing).",
    preventsEn:
      "Reuse of leaked passwords across sites (credential stuffing).",
    howToPt:
      "Protege a identidade dos teus utilizadores e colaboradores.",
    howToEn:
      "Protect the identity of your users and staff.",
    howToBulletsPt: [
      "MFA obrigatório.",
      "Verificação de passwords contra HIBP no momento de definir.",
      "Bloqueio de logins de IPs/ASNs suspeitos.",
    ],
    howToBulletsEn: [
      "Mandatory MFA.",
      "Check passwords against HIBP when set.",
      "Block logins from suspicious IPs/ASNs.",
    ],
  },

  "metadata": {
    whatPt:
      "Análise de metadados embebidos em ficheiros públicos (PDF, DOCX, JPEG): autor, software, GPS, caminhos.",
    whatEn:
      "Analysis of metadata embedded in public files (PDF, DOCX, JPEG): author, software, GPS, paths.",
    preventsPt:
      "Vazamento de informação interna (utilizadores, software, GPS) em documentos publicados.",
    preventsEn:
      "Leakage of internal information (users, software, GPS) in published documents.",
    howToPt:
      "Limpa metadados antes da publicação.",
    howToEn:
      "Strip metadata before publication.",
    howToBulletsPt: [
      "Pipelines automáticos (ExifTool, mat2).",
      "Política de produção de documentos.",
      "Validação periódica em conteúdo público.",
    ],
    howToBulletsEn: [
      "Automated pipelines (ExifTool, mat2).",
      "Document production policy.",
      "Periodic validation of public content.",
    ],
  },

  "dorks": {
    whatPt:
      "Operadores de pesquisa avançada (Google, Bing) para encontrar conteúdo público sensível indexado por engines.",
    whatEn:
      "Advanced search operators (Google, Bing) to find sensitive public content indexed by engines.",
    preventsPt:
      "Documentos confidenciais expostos por má configuração (open directories, backups, .git).",
    preventsEn:
      "Confidential documents exposed by misconfiguration (open directories, backups, .git).",
    howToPt:
      "Audita a tua presença indexada de forma recorrente.",
    howToEn:
      "Audit your indexed presence regularly.",
    howToBulletsPt: [
      "robots.txt, X-Robots-Tag e noindex onde apropriado.",
      "Listagem de diretórios desativada.",
      "Pesquisa interna por dorks comuns ao teu domínio.",
    ],
    howToBulletsEn: [
      "robots.txt, X-Robots-Tag and noindex where appropriate.",
      "Directory listing disabled.",
      "Internal search using common dorks for your domain.",
    ],
  },

  "exposure-map": {
    whatPt:
      "Visão consolidada da pegada externa: domínios, subdomínios, certificados, IPs, serviços e exposições.",
    whatEn:
      "Consolidated view of the external footprint: domains, subdomains, certificates, IPs, services and exposures.",
    preventsPt:
      "Cegueira sobre o perímetro real, especialmente em ambientes com múltiplos fornecedores.",
    preventsEn:
      "Blindness over the real perimeter, especially in multi-vendor environments.",
    howToPt:
      "Trata a EASM (External Attack Surface Management) como processo contínuo.",
    howToEn:
      "Treat EASM (External Attack Surface Management) as a continuous process.",
    howToBulletsPt: [
      "Inventário central com owner por ativo.",
      "Detecção automática de novos ativos.",
      "Workflow de remoção de ativos órfãos.",
    ],
    howToBulletsEn: [
      "Central inventory with owner per asset.",
      "Automatic detection of new assets.",
      "Workflow for orphan-asset removal.",
    ],
  },

  "ioc": {
    whatPt:
      "Indicators of Compromise: hashes, IPs, domínios, URLs, mutexes — usados para deteção e caça.",
    whatEn:
      "Indicators of Compromise: hashes, IPs, domains, URLs, mutexes — used for detection and hunting.",
    preventsPt:
      "Reinfeções e cegueira sobre campanhas em curso.",
    preventsEn:
      "Reinfections and blindness over ongoing campaigns.",
    howToPt:
      "Consome e produz IoCs em formato standard.",
    howToEn:
      "Consume and produce IoCs in standard format.",
    howToBulletsPt: [
      "STIX/TAXII para automação.",
      "TLP correto na partilha.",
      "Aging dos IoCs (não duram para sempre).",
    ],
    howToBulletsEn: [
      "STIX/TAXII for automation.",
      "Correct TLP when sharing.",
      "IoC aging (they don't last forever).",
    ],
  },

  "misp-feeds": {
    whatPt:
      "Plataforma open-source para partilha colaborativa de threat intelligence (eventos, atributos, IoCs).",
    whatEn:
      "Open-source platform for collaborative threat intelligence sharing (events, attributes, IoCs).",
    preventsPt:
      "Trabalhar isolado quando os adversários colaboram.",
    preventsEn:
      "Working in isolation while adversaries collaborate.",
    howToPt:
      "Integra MISP com SIEM/EDR e participa em comunidades de confiança.",
    howToEn:
      "Integrate MISP with SIEM/EDR and join trusted communities.",
    howToBulletsPt: [
      "Sincronização com feeds setoriais.",
      "Enriquecimento automático (VirusTotal, Shodan).",
      "Política de partilha (TLP, atribuição).",
    ],
    howToBulletsEn: [
      "Sync with sectoral feeds.",
      "Automatic enrichment (VirusTotal, Shodan).",
      "Sharing policy (TLP, attribution).",
    ],
  },

  "mitre-attack": {
    whatPt:
      "Framework MITRE ATT&CK: catálogo de táticas, técnicas e sub-técnicas usadas por adversários reais.",
    whatEn:
      "MITRE ATT&CK framework: catalogue of tactics, techniques and sub-techniques used by real adversaries.",
    preventsPt:
      "Defesa baseada em assinaturas, sem cobertura de TTPs.",
    preventsEn:
      "Signature-based defence with no TTP coverage.",
    howToPt:
      "Mapeia deteções e controlos a ATT&CK e identifica lacunas.",
    howToEn:
      "Map detections and controls to ATT&CK and identify gaps.",
    howToBulletsPt: [
      "Heatmap de cobertura por tática.",
      "Purple-teaming periódico (ATT&CK Evaluations).",
      "Threat-informed defence: prioriza por adversário relevante.",
    ],
    howToBulletsEn: [
      "Coverage heatmap per tactic.",
      "Periodic purple-teaming (ATT&CK Evaluations).",
      "Threat-informed defence: prioritise by relevant adversary.",
    ],
  },

  "executive-summary": {
    whatPt:
      "Resumo de uma página orientado a decisores com a postura externa do alvo (riscos, exposições, recomendações).",
    whatEn:
      "Single-page decision-maker-oriented summary with the target's external posture (risks, exposures, recommendations).",
    preventsPt:
      "Reports técnicos extensos que não chegam à camada de decisão.",
    preventsEn:
      "Lengthy technical reports that never reach decision-makers.",
    howToPt:
      "Foca em risco, impacto e ação, sem jargão técnico.",
    howToEn:
      "Focus on risk, impact and action, without technical jargon.",
    howToBulletsPt: [
      "Top 3 exposições com impacto estimado.",
      "Recomendações priorizadas.",
      "Próxima revisão calendarizada.",
    ],
    howToBulletsEn: [
      "Top 3 exposures with estimated impact.",
      "Prioritised recommendations.",
      "Scheduled next review.",
    ],
  },

  "osint-report": {
    whatPt:
      "Relatório OSINT consolidado, com seções selecionáveis (DNS, identidade, SSL, breach, exposição), pronto a exportar.",
    whatEn:
      "Consolidated OSINT report with selectable sections (DNS, identity, SSL, breach, exposure), ready to export.",
    preventsPt:
      "Inconsistência entre análises e perda de evidência.",
    preventsEn:
      "Inconsistency between analyses and loss of evidence.",
    howToPt:
      "Mantém metodologia versionada e modelos.",
    howToEn:
      "Keep versioned methodology and templates.",
    howToBulletsPt: [
      "Cabeçalho legal (autorização, âmbito).",
      "Cadeia de custódia das evidências.",
      "TLP atribuído por documento.",
    ],
    howToBulletsEn: [
      "Legal header (authorisation, scope).",
      "Chain of custody for evidence.",
      "TLP assigned per document.",
    ],
  },
};
