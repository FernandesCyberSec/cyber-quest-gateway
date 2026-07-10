/**
 * NIS 2 — Directive (EU) 2022/2555
 * Article-by-article breakdown for PECB Lead Implementer study.
 *
 * Each article contains:
 *  - explanation: what the article says
 *  - leadImplementer: how it maps into the PECB implementation programme
 *  - exam: how it typically appears on the PECB exam
 *
 * All fields are bilingual (PT / EN) and written to render ≥10 lines each.
 */

export type Nis2Article = {
  num: number;
  titlePt: string;
  titleEn: string;
  explanationPt: string;
  explanationEn: string;
  leadImplementerPt: string;
  leadImplementerEn: string;
  examPt: string;
  examEn: string;
};

export const NIS2_ARTICLES: Nis2Article[] = [
  {
    num: 1,
    titlePt: "Objeto",
    titleEn: "Subject matter",
    explanationPt:
      "Define o propósito da Diretiva: estabelecer medidas para alcançar um nível comum elevado de cibersegurança em toda a União. Cria obrigações para os Estados-Membros adotarem estratégias nacionais de cibersegurança, designarem autoridades competentes, pontos de contacto únicos, CSIRTs e autoridades de gestão de crises ciber. Impõe requisitos de gestão de risco e de comunicação de incidentes às entidades essenciais e importantes. Cria regras para a partilha de informação sobre cibersegurança e para a supervisão e execução coerciva. Substitui a NIS 1, alargando o âmbito e harmonizando o nível mínimo entre EM.",
    explanationEn:
      "Sets the purpose of the Directive: to lay down measures for achieving a common high level of cybersecurity across the Union. It creates obligations for Member States to adopt national cybersecurity strategies, designate competent authorities, single points of contact, CSIRTs and cyber-crisis management authorities. It imposes risk-management and incident-reporting requirements on essential and important entities. It establishes rules on cybersecurity information sharing and on supervision and enforcement. It replaces NIS 1, broadening scope and harmonising the minimum level across MS.",
    leadImplementerPt:
      "É a base para explicar 'por que existe' o programa de conformidade. O Lead Implementer usa-o para justificar o mandato do projeto perante a gestão e para enquadrar o âmbito inicial junto do órgão de direção.",
    leadImplementerEn:
      "Foundational to explaining 'why the programme exists'. The Lead Implementer uses it to justify the project mandate before management and to frame the initial scope with the management body.",
    examPt: "Questões pedem para distinguir NIS 1 vs NIS 2 e identificar o objetivo geral — não confundir com âmbito (Art. 2) nem definições (Art. 6).",
    examEn: "Questions ask you to distinguish NIS 1 vs NIS 2 and identify the overall objective — do not confuse with scope (Art. 2) or definitions (Art. 6).",
  },
  {
    num: 2,
    titlePt: "Âmbito de aplicação",
    titleEn: "Scope",
    explanationPt:
      "Aplica-se a entidades públicas ou privadas dos setores listados nos Anexos I (essenciais) e II (importantes) que qualifiquem como pelo menos média empresa (≥50 trabalhadores ou volume de negócios/balanço anual > €10M). Aplica-se independentemente da dimensão a fornecedores de redes de comunicações eletrónicas públicas, prestadores de serviços de confiança qualificados, TLD, registos de domínios, DNS, administração pública central e regional, e a entidades identificadas como críticas pela CER. Permite aos EM designar entidades específicas fora destes limiares (regra de identificação). Exclui defesa nacional, segurança pública e atividades judiciais na medida estritamente necessária. Introduz a regra de estabelecimento principal para determinar a jurisdição transfronteiriça.",
    explanationEn:
      "Applies to public or private entities in the sectors listed in Annexes I (essential) and II (important) that qualify as at least medium-sized enterprises (≥50 employees or annual turnover/balance sheet > €10M). Regardless of size, it applies to public electronic communications providers, qualified trust service providers, TLD registries, DNS providers, central and regional public administration, and entities identified as critical under CER. MS may designate specific entities below the thresholds (identification rule). Excludes national defence, public security and judicial activities strictly to the extent necessary. Introduces the main-establishment rule to determine cross-border jurisdiction.",
    leadImplementerPt:
      "Primeiro entregável do Lead Implementer — o applicability assessment. Determina se a entidade é essencial ou importante, aplica o size-cap e produz o statement of applicability regulamentar que sustenta todo o programa.",
    leadImplementerEn:
      "First Lead Implementer deliverable — the applicability assessment. Determines whether the entity is essential or important, applies the size-cap and produces the regulatory statement of applicability underpinning the whole programme.",
    examPt: "Cenários típicos: 'a PME X do setor Y é abrangida?' Aplica o size-cap + Anexo I/II + exceções por criticidade. Cuidado com a regra de identificação (Art. 2.º(2) e (3)).",
    examEn: "Typical scenarios: 'is SME X in sector Y in scope?' Apply size-cap + Annex I/II + criticality exceptions. Watch the identification rule (Art. 2(2) and (3)).",
  },
  {
    num: 3,
    titlePt: "Entidades essenciais e importantes",
    titleEn: "Essential and important entities",
    explanationPt:
      "Distingue entidades essenciais (setores altamente críticos do Anexo I acima do size-cap ou designadas) das importantes (setores críticos do Anexo II ou Anexo I abaixo do size-cap). A diferença determina o regime de supervisão (ex-ante vs ex-post) e o teto de coimas. Entidades sob NIS 1 mantêm classificação equivalente sempre que possível. EM devem estabelecer, até 17 abril 2025, listas atualizadas destas entidades e comunicá-las à Comissão. As entidades autoclassificam-se e registam-se junto da autoridade competente, com atualizações regulares. A classificação influencia diretamente as expectativas de maturidade dos controlos.",
    explanationEn:
      "Distinguishes essential entities (highly critical Annex I sectors above the size-cap or designated) from important ones (critical Annex II or Annex I below the size-cap). The distinction drives the supervision regime (ex-ante vs ex-post) and the fine cap. Entities under NIS 1 keep an equivalent classification where possible. MS must establish, by 17 April 2025, updated lists of these entities and notify them to the Commission. Entities self-classify and register with the competent authority, with regular updates. Classification directly shapes control-maturity expectations.",
    leadImplementerPt:
      "O Lead Implementer produz a matriz de classificação por unidade de negócio, gere o registo junto da autoridade e alinha os KPI de maturidade dos controlos com o regime aplicável.",
    leadImplementerEn:
      "The Lead Implementer produces the classification matrix per business unit, manages the registry with the authority and aligns control-maturity KPIs with the applicable regime.",
    examPt: "Distinguir os dois estatutos, incluindo entidades regionais/nacionais fora do size-cap; ligar diretamente ao Art. 32 (ex-ante) vs Art. 33 (ex-post) e Art. 34 (coimas).",
    examEn: "Distinguish the two statuses, including regional/national entities outside the size-cap; link directly to Art. 32 (ex-ante) vs Art. 33 (ex-post) and Art. 34 (fines).",
  },
  {
    num: 4,
    titlePt: "Atos jurídicos setoriais específicos",
    titleEn: "Sector-specific Union legal acts",
    explanationPt:
      "Consagra a regra lex specialis: quando um ato setorial (por ex. DORA para finanças, EECC para telecoms, IVDR/MDR para dispositivos médicos) impõe requisitos pelo menos equivalentes de gestão de risco ou de notificação de incidentes, aplicam-se esses requisitos em vez da NIS 2. Cabe à Comissão emitir orientações para clarificar a equivalência. Evita duplicação de obrigações e reduz o burden regulatório para setores fortemente regulados. Mantém, contudo, obrigações genéricas de cooperação da NIS 2 (partilha de informação, CyCLONe). Esta articulação é frequentemente mal compreendida — o Lead Implementer deve documentar quais requisitos vêm da NIS 2 e quais do ato setorial.",
    explanationEn:
      "Enshrines the lex specialis rule: where a sector-specific act (e.g. DORA for finance, EECC for telecoms, IVDR/MDR for medical devices) imposes at least equivalent risk-management or incident-reporting requirements, those apply in lieu of NIS 2. The Commission may issue guidance to clarify equivalence. Prevents duplication and reduces the regulatory burden for heavily regulated sectors. General NIS 2 cooperation duties still apply (information sharing, CyCLONe). This interplay is often misunderstood — the Lead Implementer must document which requirements come from NIS 2 vs the sector act.",
    leadImplementerPt:
      "Elabora uma matriz de equivalência (ex. DORA vs NIS 2) e mapeia cada controlo à sua base regulatória. Essa matriz é uma evidência-chave em auditorias combinadas.",
    leadImplementerEn:
      "Builds an equivalence matrix (e.g. DORA vs NIS 2) and maps each control to its regulatory basis. That matrix is a key piece of evidence in combined audits.",
    examPt: "Aparece em cenários financeiros (DORA prevalece) e de telecom — resposta esperada: identificar o ato setorial, provar equivalência e aplicar lex specialis.",
    examEn: "Appears in finance (DORA prevails) and telecom scenarios — expected answer: identify the sector act, prove equivalence and apply lex specialis.",
  },
  {
    num: 5,
    titlePt: "Harmonização mínima",
    titleEn: "Minimum harmonisation",
    explanationPt:
      "Permite aos Estados-Membros manter ou introduzir disposições mais estritas do que as previstas na Diretiva. Reforça o princípio de que a NIS 2 é um piso, não um teto, e explica por que a transposição varia entre EM (Portugal, Alemanha, França podem exigir controlos adicionais). Obriga a Comissão a monitorizar a coerência para evitar fragmentação excessiva. Tem impacto direto para multinacionais que operam em vários EM — devem aplicar o requisito mais estrito local. Esta regra é fonte comum de conflitos com o princípio do estabelecimento principal (Art. 26).",
    explanationEn:
      "Allows Member States to maintain or introduce more stringent provisions than those in the Directive. Reinforces that NIS 2 is a floor, not a ceiling, and explains why transposition varies across MS (Portugal, Germany, France may add controls). The Commission monitors coherence to avoid excessive fragmentation. Has direct impact for multinationals operating in several MS — they must apply the strictest local requirement. This rule is a common source of tension with the main-establishment rule (Art. 26).",
    leadImplementerPt:
      "Obriga o Lead Implementer a manter um 'delta register' das divergências nacionais e a incorporá-las nas políticas locais das subsidiárias.",
    leadImplementerEn:
      "Requires the Lead Implementer to maintain a 'delta register' of national divergences and integrate them into local subsidiary policies.",
    examPt: "Pergunta clássica: 'pode a empresa aplicar apenas a NIS 2?' Resposta: não, se o EM impuser regra mais estrita, prevalece a regra local.",
    examEn: "Classic question: 'may the company apply only NIS 2?' Answer: no — if the MS imposes a stricter rule, the local rule prevails.",
  },
  {
    num: 6,
    titlePt: "Definições",
    titleEn: "Definitions",
    explanationPt:
      "Reúne 41 definições essenciais para a leitura de toda a Diretiva. Inclui rede e sistema de informação, segurança dos sistemas, incidente, near miss, vulnerabilidade, ameaça, entidade essencial, entidade importante, DNS, TLD, cloud, data center, CDN, serviço gerido, marketplace, motor de busca, plataforma de redes sociais, prestador de serviços de comunicações eletrónicas, entidade da AP, órgão de direção, entre outras. A definição de 'incidente' abrange qualquer evento que comprometa a disponibilidade, autenticidade, integridade ou confidencialidade — CIA + autenticidade. 'Near miss' é evento que teria potencial para se tornar incidente. Estas definições são objetivamente decisivas em respostas dissertativas do exame.",
    explanationEn:
      "Consolidates 41 essential definitions used across the Directive. Includes network and information system, security of NIS, incident, near miss, vulnerability, threat, essential entity, important entity, DNS, TLD, cloud, data centre, CDN, managed service, marketplace, search engine, social network platform, electronic communications provider, public administration entity, management body, and more. 'Incident' covers any event compromising availability, authenticity, integrity or confidentiality — CIA + authenticity. 'Near miss' is an event that could have become an incident. These definitions are objectively decisive in exam essay answers.",
    leadImplementerPt:
      "Todo documento de política interna deve reutilizar textualmente as definições do Art. 6 — evita disputas semânticas em auditoria e alinha vocabulário com o regulador.",
    leadImplementerEn:
      "Every internal policy document should reuse Art. 6 wording verbatim — it avoids semantic disputes in audits and aligns the vocabulary with the regulator.",
    examPt: "Perguntas de definição valem pontos fáceis: decore incidente vs near miss, essential vs important, cloud vs data center, managed service vs managed security service.",
    examEn: "Definition questions score easy points: memorise incident vs near miss, essential vs important, cloud vs data centre, managed service vs managed security service.",
  },
  {
    num: 7,
    titlePt: "Estratégia nacional de cibersegurança",
    titleEn: "National cybersecurity strategy",
    explanationPt:
      "Obriga cada EM a adotar uma estratégia nacional de cibersegurança que defina objetivos estratégicos, recursos, políticas e prioridades. Deve cobrir cadeia de fornecimento de ICT, cibersegurança das PME, cibersegurança das AP, coordenação entre autoridades competentes, awareness pública e formação, e cibersegurança para investigação e educação. Revista pelo menos de 5 em 5 anos. Notificada à Comissão em 3 meses após adoção. Serve de baseline nacional que o Lead Implementer deve conhecer para alinhar o programa da entidade com prioridades do EM. Também define o financiamento e coordenação com iniciativas europeias como ENISA e CyCLONe.",
    explanationEn:
      "Requires each MS to adopt a national cybersecurity strategy setting strategic objectives, resources, policies and priorities. Must cover ICT supply chain, SME cybersecurity, PA cybersecurity, coordination between competent authorities, public awareness and training, and cybersecurity for research and education. Reviewed at least every 5 years. Notified to the Commission within 3 months of adoption. Provides a national baseline the Lead Implementer must know to align the entity programme with MS priorities. It also defines funding and coordination with European initiatives such as ENISA and CyCLONe.",
    leadImplementerPt:
      "Referenciar a estratégia nacional (ex. ENSC em Portugal) nas políticas internas demonstra alinhamento estratégico — pontos-chave numa auditoria de governance.",
    leadImplementerEn:
      "Referencing the national strategy (e.g. ENSC in Portugal) in internal policies demonstrates strategic alignment — key points in a governance audit.",
    examPt: "Não decore conteúdo detalhado; saiba os elementos obrigatórios da estratégia e a frequência de revisão (≥5 anos).",
    examEn: "Do not memorise detailed content; know the mandatory strategy elements and review frequency (≥5 years).",
  },
  {
    num: 8,
    titlePt: "Autoridades competentes e pontos de contacto únicos",
    titleEn: "Competent authorities and single points of contact",
    explanationPt:
      "Cada EM designa uma ou várias autoridades competentes para supervisionar a aplicação da NIS 2, com poderes ex-ante para essenciais e ex-post para importantes. Designa também um único ponto de contacto (SPOC) responsável pela ligação transfronteiriça e para a Comissão/ENISA. Deve ser garantida a independência funcional, recursos e cooperação entre autoridades (ex. Data Protection, telecomunicações, financeira). O SPOC envia relatório sumário anual à Comissão sobre incidentes. Esta arquitetura institucional é essencial para entender a quem se reporta um incidente e quem inspeciona.",
    explanationEn:
      "Each MS designates one or more competent authorities to supervise NIS 2 application, with ex-ante powers for essential and ex-post for important entities. Also designates a single point of contact (SPOC) responsible for cross-border liaison and coordination with the Commission/ENISA. Functional independence, resources and cooperation between authorities (e.g. Data Protection, telecom, financial) must be guaranteed. The SPOC sends an annual summary report to the Commission on incidents. This institutional architecture is essential to understand who receives an incident report and who inspects.",
    leadImplementerPt:
      "Documentar no plano de comunicação de incidentes o nome da autoridade competente, canal e template. Em Portugal: CNCS (SPOC) + reguladores setoriais.",
    leadImplementerEn:
      "Document the competent authority's name, channel and template in the incident-communication plan. In Portugal: CNCS (SPOC) + sector regulators.",
    examPt: "Diferenciar 'competent authority' vs 'CSIRT' vs 'SPOC' vs 'cyber-crisis management authority' — funções distintas.",
    examEn: "Differentiate 'competent authority' vs 'CSIRT' vs 'SPOC' vs 'cyber-crisis management authority' — distinct functions.",
  },
  {
    num: 9,
    titlePt: "Quadros nacionais de gestão de crises ciber",
    titleEn: "National cyber-crisis management frameworks",
    explanationPt:
      "Obriga cada EM a designar autoridades responsáveis pela gestão de crises ciber em larga escala e a adotar planos nacionais de resposta a crises. Estes planos devem definir objetivos, papéis e responsabilidades, procedimentos de escalada, cooperação com forças policiais, defesa e proteção civil, e articulação com o EU-CyCLONe. Devem cobrir crises de origem maliciosa e não maliciosa (all-hazards). Fundamentam a interoperabilidade entre CSIRTs nacionais e a rede europeia. Servem de referência para exercícios nacionais e europeus (ex. Cyber Europe).",
    explanationEn:
      "Requires each MS to designate authorities responsible for large-scale cyber-crisis management and to adopt national cyber-crisis response plans. These plans must define objectives, roles and responsibilities, escalation procedures, cooperation with law enforcement, defence and civil protection, and articulation with EU-CyCLONe. They must cover malicious and non-malicious crises (all-hazards). They underpin interoperability between national CSIRTs and the European network. They anchor national and European exercises (e.g. Cyber Europe).",
    leadImplementerPt:
      "O plano de continuidade e IR da entidade deve mapear o ponto de entrada no plano nacional — quando escala para 'crise' e quem contactar.",
    leadImplementerEn:
      "The entity's BCP/IR plan must map the entry point into the national plan — when it escalates to a 'crisis' and whom to contact.",
    examPt: "Perguntam a diferença entre incidente significativo e crise em larga escala; a Diretiva não define crise mas remete para o plano nacional.",
    examEn: "Exam asks the difference between a significant incident and a large-scale crisis; the Directive does not define crisis but refers to the national plan.",
  },
  {
    num: 10,
    titlePt: "Equipas de resposta a incidentes de segurança informática (CSIRT)",
    titleEn: "Computer security incident response teams (CSIRTs)",
    explanationPt:
      "Cada EM designa um ou mais CSIRTs cobrindo todos os setores da Diretiva, com requisitos rigorosos: alta disponibilidade (24/7), instalações seguras, redundância, pessoal qualificado, participação em cooperação internacional. Funções: monitorização e análise de ameaças e vulnerabilidades a nível nacional; alerta antecipado; resposta a incidentes; análise forense; partilha de informação. Devem estabelecer procedimentos claros para receber notificações e comunicar com as entidades. Cooperam com CSIRTs de outros EM (rede CSIRTs — Art. 15) e com a Comissão. São a interface técnica primária das entidades.",
    explanationEn:
      "Each MS designates one or more CSIRTs covering all sectors of the Directive, with strict requirements: high availability (24/7), secure premises, redundancy, qualified staff, participation in international cooperation. Functions: monitoring and analysis of threats and vulnerabilities at national level; early warning; incident response; forensic analysis; information sharing. They must establish clear procedures to receive notifications and communicate with entities. They cooperate with CSIRTs of other MS (CSIRTs network — Art. 15) and with the Commission. They are the primary technical interface for entities.",
    leadImplementerPt:
      "Registar-se no portal do CSIRT nacional é passo obrigatório; testar o canal (ex. envio de teste) faz parte do exercício tabletop anual.",
    leadImplementerEn:
      "Registering with the national CSIRT portal is mandatory; testing the channel (e.g. a test submission) is part of the annual tabletop.",
    examPt: "Requisitos técnicos do CSIRT (24/7, redundância) e a diferença face à autoridade competente — competente sanciona, CSIRT apoia.",
    examEn: "CSIRT technical requirements (24/7, redundancy) and the difference from the competent authority — the authority sanctions, the CSIRT supports.",
  },
  {
    num: 11,
    titlePt: "Requisitos, capacidades técnicas e tarefas dos CSIRTs",
    titleEn: "Requirements, technical capabilities and tasks of the CSIRTs",
    explanationPt:
      "Detalha as capacidades mínimas dos CSIRTs: sistemas de monitorização em tempo real, capacidade de correlação de eventos, gestão de vulnerabilidades coordenada (CVD), análise de malware, comunicação segura, dashboards nacionais e capacidade de contribuir para operações internacionais. Descreve as tarefas: monitorização proativa, aviso precoce, apoio à recuperação, coleta e partilha de indicadores de compromisso, apoio a exercícios, sensibilização. Estabelece que os CSIRTs devem cooperar com o setor privado, incluindo por meio de acordos formais. Prevê a possibilidade de subcontratação e cooperação com ENISA.",
    explanationEn:
      "Details the CSIRTs' minimum capabilities: real-time monitoring systems, event correlation capacity, coordinated vulnerability disclosure (CVD), malware analysis, secure communications, national dashboards and the ability to contribute to international operations. Describes the tasks: proactive monitoring, early warning, recovery support, IoC collection and sharing, exercise support, awareness. Provides that CSIRTs must cooperate with the private sector, including through formal agreements. Allows outsourcing and cooperation with ENISA.",
    leadImplementerPt:
      "Fornece o vocabulário que o Lead Implementer usa para descrever a interface entidade↔CSIRT (feeds IoC, tickets, canais de escalada).",
    leadImplementerEn:
      "Provides the vocabulary the Lead Implementer uses to describe the entity↔CSIRT interface (IoC feeds, tickets, escalation channels).",
    examPt: "Aparece como suporte à resposta a incidentes (Art. 23) e CVD (Art. 12); rara pergunta isolada.",
    examEn: "Appears as support to incident response (Art. 23) and CVD (Art. 12); rarely a standalone question.",
  },
  {
    num: 12,
    titlePt: "Divulgação coordenada de vulnerabilidades e base de dados europeia",
    titleEn: "Coordinated vulnerability disclosure and European vulnerability database",
    explanationPt:
      "Introduz um regime europeu de divulgação coordenada de vulnerabilidades (CVD): cada EM designa um CSIRT coordenador que serve de intermediário confiável entre investigadores e fornecedores. ENISA cria e mantém uma base de dados europeia de vulnerabilidades, alimentada por CSIRTs e entidades reportantes, disponível ao público (com contas confidenciais para investigação em curso). Objetivos: reduzir o janela de exposição, incentivar reporte responsável, alinhar com CVSS/CWE. Complementa o CRA (Cyber Resilience Act) que impõe obrigações aos fabricantes. O Lead Implementer deve estabelecer um canal CVD interno (security.txt, PGP, formulário).",
    explanationEn:
      "Introduces a European coordinated vulnerability disclosure (CVD) regime: each MS designates a coordinating CSIRT acting as trusted broker between researchers and vendors. ENISA creates and maintains a European vulnerability database, fed by CSIRTs and reporting entities, available to the public (with confidential accounts for ongoing research). Goals: shrink the exposure window, encourage responsible disclosure, align with CVSS/CWE. Complements the CRA (Cyber Resilience Act) imposing obligations on manufacturers. The Lead Implementer must set up an internal CVD channel (security.txt, PGP, form).",
    leadImplementerPt:
      "Publicar security.txt e definir SLA de triagem de disclosures externos é um controlo demonstrável associado ao Art. 21(2)(e).",
    leadImplementerEn:
      "Publishing security.txt and defining a triage SLA for external disclosures is a demonstrable control tied to Art. 21(2)(e).",
    examPt: "Perguntam quem gere a base europeia (ENISA) e qual o papel do CSIRT coordenador — não confundir com CVE (MITRE).",
    examEn: "Exam asks who runs the European database (ENISA) and the coordinating CSIRT's role — do not confuse with CVE (MITRE).",
  },
  {
    num: 13,
    titlePt: "Cooperação nacional",
    titleEn: "National cooperation",
    explanationPt:
      "Obriga a cooperação sistemática entre autoridade competente, CSIRT nacional, autoridade de gestão de crises ciber e outras autoridades relevantes (proteção de dados, cumprimento da lei, autoridade financeira, etc.). Formaliza a partilha de informação relevante para a NIS 2 respeitando confidencialidade e segurança nacional. Prevê acordos internos que definem responsabilidades, canais e mecanismos de escalada. Também prevê a cooperação com o setor privado e a participação em ISACs (Information Sharing and Analysis Centres). É a base institucional que evita silos regulatórios.",
    explanationEn:
      "Requires systematic cooperation between the competent authority, national CSIRT, cyber-crisis management authority and other relevant authorities (data protection, law enforcement, financial supervisor, etc.). Formalises the sharing of information relevant to NIS 2 while respecting confidentiality and national security. Provides for internal arrangements defining responsibilities, channels and escalation mechanisms. Also envisages cooperation with the private sector and participation in ISACs (Information Sharing and Analysis Centres). It is the institutional foundation that avoids regulatory silos.",
    leadImplementerPt:
      "Aderir a um ISAC setorial e documentar essa participação é evidência forte para o Art. 21(2)(g) — 'higiene ciber e formação'.",
    leadImplementerEn:
      "Joining a sector ISAC and documenting that participation is strong evidence for Art. 21(2)(g) — 'cyber hygiene and training'.",
    examPt: "Baixa frequência isolada; costuma aparecer combinada com Art. 8 e Art. 29 (partilha de informação).",
    examEn: "Rarely alone; usually combined with Art. 8 and Art. 29 (information sharing).",
  },
  {
    num: 14,
    titlePt: "Grupo de Cooperação",
    titleEn: "Cooperation Group",
    explanationPt:
      "Cria o Grupo de Cooperação NIS a nível da UE, composto por representantes dos EM, Comissão e ENISA. Objetivo: promover a cooperação estratégica e a troca de informação entre EM, elaborar guidance, avaliar estratégias nacionais, identificar boas práticas, coordenar exercícios e apoiar a implementação coerente. Publica pareceres, produz manuais e workstreams (ex. sobre supply chain, mercado único digital). Reune-se regularmente. Distingue-se do EU-CyCLONe (Art. 16), que é operacional, e da rede CSIRTs (Art. 15), que é técnica.",
    explanationEn:
      "Creates the NIS Cooperation Group at EU level, composed of MS representatives, the Commission and ENISA. Purpose: promote strategic cooperation and information exchange among MS, develop guidance, evaluate national strategies, identify best practices, coordinate exercises and support consistent implementation. Publishes opinions, produces handbooks and workstreams (e.g. on supply chain, digital single market). Meets regularly. Distinguished from EU-CyCLONe (Art. 16), which is operational, and the CSIRTs network (Art. 15), which is technical.",
    leadImplementerPt:
      "Fonte oficial de guidance — Lead Implementer deve subscrever publicações do CG (ex. toolkits sobre 5G, cloud) e citá-las em análises de risco.",
    leadImplementerEn:
      "Official source of guidance — the Lead Implementer should subscribe to CG publications (e.g. 5G and cloud toolkits) and cite them in risk analyses.",
    examPt: "Distinguir CG (estratégico) vs CSIRTs Network (técnico) vs CyCLONe (operacional / crise).",
    examEn: "Distinguish CG (strategic) vs CSIRTs Network (technical) vs CyCLONe (operational / crisis).",
  },
  {
    num: 15,
    titlePt: "Rede de CSIRTs",
    titleEn: "CSIRTs network",
    explanationPt:
      "Formaliza a rede europeia de CSIRTs, composta por representantes dos CSIRTs nacionais e CERT-EU, com apoio da ENISA como secretariado. Facilita cooperação técnica rápida entre CSIRTs, resposta coordenada a incidentes transfronteiriços, partilha de IoCs, exercícios técnicos e desenvolvimento de capacidades comuns. Adota o seu próprio regulamento interno. Publica relatório bianual de atividades. Ativa MIRT (Mutual Assistance) — assistência mútua a pedido de um EM. É o motor técnico da resposta europeia.",
    explanationEn:
      "Formalises the European CSIRTs network, made up of representatives of national CSIRTs and CERT-EU, with ENISA as secretariat. Enables fast technical cooperation among CSIRTs, coordinated response to cross-border incidents, IoC sharing, technical exercises and joint capability building. Adopts its own rules of procedure. Publishes a biannual activity report. Activates MIRT (Mutual Assistance) upon MS request. It is the technical engine of the European response.",
    leadImplementerPt:
      "Explica ao Lead Implementer como um incidente cross-border escala; conhecer permite comunicar prazos realistas ao board.",
    leadImplementerEn:
      "Explains to the Lead Implementer how a cross-border incident escalates; knowing it enables realistic timelines for the board.",
    examPt: "Combinação frequente com Art. 23(6) — 'CSIRTs cooperam entre si e podem notificar CSIRTs de outros EM'.",
    examEn: "Frequently paired with Art. 23(6) — 'CSIRTs cooperate with each other and may notify CSIRTs of other MS'.",
  },
  {
    num: 16,
    titlePt: "Rede europeia de ligação para crises ciber (EU-CyCLONe)",
    titleEn: "European cyber-crisis liaison organisation network (EU-CyCLONe)",
    explanationPt:
      "Institucionaliza o EU-CyCLONe como rede operacional para gestão de crises ciber em larga escala. Composto por representantes das autoridades nacionais de gestão de crises ciber, Comissão e ENISA (secretariado). Funções: preparação da resposta, avaliação partilhada da situação, coordenação da gestão de crise a nível técnico-operacional, apoio à tomada de decisão política, ligação com a IPCR (Integrated Political Crisis Response). Publica plano de trabalhos anual e relatório após grandes exercícios. Complementa o quadro nacional (Art. 9) e a rede CSIRTs (Art. 15). É o elo entre técnica e política.",
    explanationEn:
      "Institutionalises EU-CyCLONe as an operational network for large-scale cyber-crisis management. Composed of representatives of national cyber-crisis management authorities, the Commission and ENISA (secretariat). Functions: response preparation, shared situational awareness, coordination of crisis management at technical-operational level, support to political decision-making, liaison with the IPCR (Integrated Political Crisis Response). Publishes an annual work plan and reports after major exercises. Complements the national framework (Art. 9) and the CSIRTs network (Art. 15). It is the bridge between technical and political levels.",
    leadImplementerPt:
      "O plano de crise da entidade deve prever que, num incidente grande, o país pode escalar via EU-CyCLONe — impacto no ritmo de comunicações públicas.",
    leadImplementerEn:
      "The entity's crisis plan must anticipate that, in a large incident, the country may escalate via EU-CyCLONe — impacting public-communications tempo.",
    examPt: "Distinguir CyCLONe (operacional) da IPCR (política) e do CG (estratégico) — pergunta frequente.",
    examEn: "Distinguish CyCLONe (operational) from IPCR (political) and CG (strategic) — frequent question.",
  },
  {
    num: 17,
    titlePt: "Cooperação internacional",
    titleEn: "International cooperation",
    explanationPt:
      "Autoriza a União a estabelecer acordos internacionais para cooperação em cibersegurança com países terceiros e organizações internacionais, sem prejuízo das competências dos EM. Fundamenta a participação em fóruns como a UNGGE, OSCE, OCDE ou parcerias bilaterais (ex. UE-EUA Cyber Dialogue). Permite a partilha condicionada de informação sensível e alinhamento de standards (ex. common criteria, ISO/IEC). Reforça a diplomacia ciber europeia. Marca uma diferença face à NIS 1, que era exclusivamente intra-UE.",
    explanationEn:
      "Authorises the Union to conclude international agreements on cybersecurity cooperation with third countries and international organisations, without prejudice to MS competences. Underpins participation in forums such as the UN GGE, OSCE, OECD or bilateral partnerships (e.g. EU-US Cyber Dialogue). Allows conditional sharing of sensitive information and standards alignment (e.g. common criteria, ISO/IEC). Reinforces European cyber-diplomacy. Marks a difference from NIS 1, which was exclusively intra-EU.",
    leadImplementerPt:
      "Relevante quando a entidade participa em cadeias de fornecimento internacionais — permite justificar transferências de threat intel para fora da UE.",
    leadImplementerEn:
      "Relevant when the entity is part of international supply chains — helps justify threat-intel transfers outside the EU.",
    examPt: "Pouco explorado; conheça a existência do dispositivo e o exemplo do diálogo UE-EUA.",
    examEn: "Rarely explored; know the provision exists and the EU-US dialogue as an example.",
  },
  {
    num: 18,
    titlePt: "Relatório sobre o estado da cibersegurança na União",
    titleEn: "Report on the state of cybersecurity in the Union",
    explanationPt:
      "A ENISA elabora, com o Grupo de Cooperação e a rede CSIRTs, um relatório bienal sobre o estado da cibersegurança na União. Cobre riscos, ameaças, incidentes, capacidades, políticas, gaps e recomendações. Publicado no site da ENISA e apresentado ao Parlamento e Conselho. Fornece indicadores agregados a partir das notificações de incidentes recebidas. Serve para calibrar futuras reformas legislativas e prioridades da Comissão. Deve ser usado pelo Lead Implementer como benchmark setorial e como fonte para o risk assessment (ISO 27005).",
    explanationEn:
      "ENISA drafts, together with the Cooperation Group and the CSIRTs network, a biennial report on the state of cybersecurity in the Union. Covers risks, threats, incidents, capabilities, policies, gaps and recommendations. Published on ENISA's website and presented to the Parliament and Council. Delivers aggregate indicators from incident notifications received. Used to calibrate future legislative reforms and Commission priorities. The Lead Implementer should use it as a sector benchmark and as input to the risk assessment (ISO 27005).",
    leadImplementerPt:
      "Referenciar o relatório ENISA no risk assessment eleva a maturidade da análise face ao auditor.",
    leadImplementerEn:
      "Referencing the ENISA report in the risk assessment raises the analysis's maturity in the auditor's eyes.",
    examPt: "Baixa frequência; saber apenas 'bianual' e 'ENISA + CG + CSIRTs Network'.",
    examEn: "Rare; just know 'biennial' and 'ENISA + CG + CSIRTs Network'.",
  },
  {
    num: 19,
    titlePt: "Avaliação pelos pares",
    titleEn: "Peer reviews",
    explanationPt:
      "Cria um mecanismo voluntário de peer review em que peritos de outros EM avaliam a maturidade das capacidades nacionais de cibersegurança. Coordenado pelo Grupo de Cooperação, com apoio metodológico da ENISA. Cobre elementos como estratégia nacional, capacidades de CSIRT, supervisão, cooperação intersetorial. Produz relatórios com recomendações não vinculativas. Ajuda a difundir boas práticas e a criar confiança entre EM. Rara em exam questions mas útil para justificar benchmarks internos usando resultados de peer reviews públicos.",
    explanationEn:
      "Creates a voluntary peer-review mechanism in which experts from other MS assess the maturity of national cybersecurity capabilities. Coordinated by the Cooperation Group, with methodological support from ENISA. Covers items such as national strategy, CSIRT capabilities, supervision, cross-sector cooperation. Produces reports with non-binding recommendations. Helps spread best practice and build trust among MS. Rarely appears in exam questions, but useful to justify internal benchmarks using published peer-review findings.",
    leadImplementerPt:
      "Ferramenta secundária — usar peer-review findings como referência externa numa revisão pela gestão.",
    leadImplementerEn:
      "Secondary tool — use peer-review findings as an external reference in a management review.",
    examPt: "Muito raro; conheça apenas que existe e é voluntário.",
    examEn: "Very rare; just know it exists and is voluntary.",
  },
  {
    num: 20,
    titlePt: "Governance",
    titleEn: "Governance",
    explanationPt:
      "Impõe que o órgão de direção das entidades essenciais e importantes aprove as medidas de gestão de risco de cibersegurança e supervisione a sua implementação. Estabelece responsabilidade pessoal — os membros do órgão de direção podem ser responsabilizados por incumprimentos, incluindo com suspensão temporária das funções (Art. 32(5) e Art. 33(3)). Impõe formação regular obrigatória em cibersegurança para o órgão de direção e recomenda formação equivalente para os colaboradores. Exige que a formação capacite o órgão de direção a identificar riscos, avaliar práticas de gestão de risco e o seu impacto no negócio. É o artigo que empurra a cibersegurança para o topo da organização.",
    explanationEn:
      "Requires the management body of essential and important entities to approve cybersecurity risk-management measures and oversee their implementation. Establishes personal liability — management-body members may be held liable for breaches, including temporary suspension from duties (Arts. 32(5) and 33(3)). Requires regular mandatory cybersecurity training for the management body and recommends equivalent training for staff. Training must enable the management body to identify risks, assess risk-management practices and their business impact. It is the article pushing cybersecurity to the top of the organisation.",
    leadImplementerPt:
      "Entregáveis do Lead Implementer: ata de aprovação das medidas, plano formativo do board, RACI, risk appetite statement — evidências obrigatórias.",
    leadImplementerEn:
      "Lead Implementer deliverables: minutes approving measures, board training plan, RACI, risk-appetite statement — mandatory evidence.",
    examPt: "Artigo altíssimo em pergunta dissertativa; sabe listar as três obrigações (aprovar, supervisionar, formar) e mencionar responsabilidade pessoal.",
    examEn: "Extremely high-frequency essay item; know the three duties (approve, oversee, train) and mention personal liability.",
  },
  {
    num: 21,
    titlePt: "Medidas de gestão de risco em matéria de cibersegurança",
    titleEn: "Cybersecurity risk-management measures",
    explanationPt:
      "Núcleo técnico da Diretiva. Exige medidas técnicas, operacionais e organizacionais adequadas e proporcionais para gerir riscos, com base numa abordagem all-hazards. Lista dez medidas mínimas obrigatórias: a) políticas de risco e SI; b) tratamento de incidentes; c) continuidade (backup, recuperação, gestão de crises); d) segurança da cadeia de fornecimento; e) segurança na aquisição, desenvolvimento e manutenção de sistemas (incluindo gestão e divulgação de vulnerabilidades); f) políticas e procedimentos para avaliar a eficácia; g) práticas básicas de ciber-higiene e formação; h) políticas de criptografia; i) segurança dos RH, políticas de controlo de acessos e gestão de ativos; j) MFA, autenticação contínua, comunicações seguras (voz/vídeo/texto) e comunicações de emergência. Regulamento de Execução 2024/2690 detalha as medidas para setores digitais.",
    explanationEn:
      "The Directive's technical core. Requires appropriate and proportionate technical, operational and organisational measures to manage risks, based on an all-hazards approach. Lists ten minimum mandatory measures: a) risk and IS policies; b) incident handling; c) continuity (backup, recovery, crisis management); d) supply-chain security; e) security in acquisition, development and maintenance of systems (including vulnerability handling and disclosure); f) policies and procedures to assess effectiveness; g) basic cyber-hygiene practices and training; h) cryptography policies; i) HR security, access control and asset management; j) MFA, continuous authentication, secure communications (voice/video/text) and emergency communications. Implementing Regulation 2024/2690 details the measures for digital sectors.",
    leadImplementerPt:
      "Motor de todo o programa: cada uma das 10 medidas gera um workstream com controlos, evidências e KPI. Mapeamento com ISO 27001:2022 Anexo A é ferramenta central do Lead Implementer.",
    leadImplementerEn:
      "Programme engine: each of the 10 measures generates a workstream with controls, evidence and KPIs. Mapping to ISO 27001:2022 Annex A is a central Lead Implementer tool.",
    examPt: "Praticamente garantido no exame. Memorize a lista a-j na ordem e saiba dar 1-2 exemplos por medida.",
    examEn: "Almost guaranteed in the exam. Memorise the a-j list in order and give 1-2 examples per measure.",
  },
  {
    num: 22,
    titlePt: "Avaliações coordenadas ao nível da União dos riscos das cadeias de fornecimento críticas",
    titleEn: "Coordinated risk assessments of critical supply chains at Union level",
    explanationPt:
      "Habilita o Grupo de Cooperação, em cooperação com a Comissão e a ENISA, a realizar avaliações coordenadas de risco de cadeias de fornecimento de ICT/serviços críticos específicos. Considera fatores técnicos e não técnicos: qualidade e resiliência dos produtos, práticas de cibersegurança do fornecedor, aptidão do país de origem para influência estatal ou interferência (ex. Toolbox 5G). Baseia-se em contributos dos EM, ENISA e setor. Pode desembocar em recomendações concretas — por exemplo, exclusão de fornecedores de alto risco de infraestruturas críticas. É a base jurídica para políticas restritivas em relação a fornecedores de alto risco.",
    explanationEn:
      "Empowers the Cooperation Group, in cooperation with the Commission and ENISA, to carry out coordinated risk assessments of critical ICT supply chains and services. Considers technical and non-technical factors: product quality and resilience, supplier cybersecurity practices, the country of origin's exposure to state influence or interference (e.g. 5G Toolbox). Draws on MS, ENISA and industry input. May lead to concrete recommendations — for instance excluding high-risk vendors from critical infrastructures. It is the legal basis for restrictive policies against high-risk vendors.",
    leadImplementerPt:
      "Programa TPRM da entidade deve ter matriz de risco geopolítico e mecanismo de exclusão/substituição alinhado com futuras recomendações do CG.",
    leadImplementerEn:
      "The entity's TPRM programme should include a geopolitical risk matrix and an exclusion/substitution mechanism aligned with future CG recommendations.",
    examPt: "Recorrente combinado com Art. 21(d); cite 'Toolbox 5G' como exemplo concreto de avaliação coordenada.",
    examEn: "Recurring paired with Art. 21(d); cite '5G Toolbox' as a concrete example of coordinated assessment.",
  },
  {
    num: 23,
    titlePt: "Obrigações de notificação de incidentes",
    titleEn: "Reporting obligations",
    explanationPt:
      "Estabelece o regime tripartido de notificação de incidentes significativos: (a) early warning ao CSIRT ou autoridade competente em ≤ 24h após tomada de conhecimento, indicando se há suspeita de origem maliciosa e impacto transfronteiriço; (b) notificação em ≤ 72h, com avaliação inicial, gravidade e IoCs; (c) relatório intermédio a pedido; (d) relatório final em ≤ 1 mês, com descrição detalhada, causa-raiz, mitigação, impacto real e medidas em curso; (e) relatório de progresso caso a resposta ainda esteja em curso ao mês. Define significância: (i) capaz de causar perturbação operacional grave ou perdas financeiras; ou (ii) capaz de afetar outras pessoas com perdas materiais/imateriais consideráveis. Prevê ainda a notificação voluntária de near misses. Comunicação aos destinatários dos serviços quando adequado.",
    explanationEn:
      "Sets the three-tier reporting regime for significant incidents: (a) early warning to the CSIRT or competent authority within ≤ 24h of becoming aware, flagging suspected malicious origin and cross-border impact; (b) notification within ≤ 72h, with initial assessment, severity and IoCs; (c) intermediate report upon request; (d) final report within ≤ 1 month, with detailed description, root cause, mitigation, actual impact and ongoing measures; (e) progress report if response is still ongoing at the one-month mark. Defines significance: (i) capable of causing severe operational disruption or financial loss; or (ii) capable of affecting other persons with considerable material/non-material loss. Also foresees voluntary reporting of near misses. Communication to service recipients when appropriate.",
    leadImplementerPt:
      "Playbook IR do Lead Implementer deve conter templates (early warning / 72h / final), decision tree de significância e cronómetro. É a evidência-chave para a certificação.",
    leadImplementerEn:
      "Lead Implementer's IR playbook must include templates (early warning / 72h / final), a significance decision tree and a countdown timer. It is the key certification evidence.",
    examPt: "Certeza absoluta de aparecer. Decore os 4 marcos (0h / 24h / 72h / 1 mês) e os conteúdos exigidos em cada um.",
    examEn: "Certain to appear. Memorise the 4 milestones (0h / 24h / 72h / 1 month) and the required content at each stage.",
  },
  {
    num: 24,
    titlePt: "Utilização de esquemas europeus de certificação de cibersegurança",
    titleEn: "Use of European cybersecurity certification schemes",
    explanationPt:
      "Permite à Comissão exigir, por ato de execução, o uso de esquemas europeus de certificação (EU Cybersecurity Act — Regulamento 2019/881) para determinados produtos, serviços ou processos ICT usados por entidades essenciais e importantes. Considera critérios como criticidade, dependência, risco. Estimula o mercado a adotar certificações voluntárias (EUCC, EUCS, EU5G) mesmo sem obrigatoriedade. Pode determinar a substituição gradual de produtos não certificados. Está intimamente ligado à cadeia de fornecimento (Art. 21(d) e Art. 22).",
    explanationEn:
      "Allows the Commission, by implementing act, to require the use of European cybersecurity certification schemes (EU Cybersecurity Act — Regulation 2019/881) for certain ICT products, services or processes used by essential and important entities. Considers criticality, dependency and risk criteria. Nudges the market to adopt voluntary certifications (EUCC, EUCS, EU5G) even without mandate. May drive gradual replacement of uncertified products. Closely tied to supply chain (Arts. 21(d) and 22).",
    leadImplementerPt:
      "Ao selecionar novos fornecedores, exigir certificação EUCC/EUCS quando disponível é decisão defensável perante auditor e regulador.",
    leadImplementerEn:
      "When selecting new suppliers, requiring EUCC/EUCS certification where available is a defensible decision before auditor and regulator.",
    examPt: "Ligação a Regulamento 2019/881; saber os principais esquemas (EUCC, EUCS) e que a Comissão pode torná-los obrigatórios.",
    examEn: "Link to Regulation 2019/881; know the main schemes (EUCC, EUCS) and that the Commission may make them mandatory.",
  },
  {
    num: 25,
    titlePt: "Normalização",
    titleEn: "Standardisation",
    explanationPt:
      "Estimula a utilização de normas europeias e internacionais para a convergência das medidas de segurança (Art. 21). Recomenda o alinhamento com ISO/IEC 27001, ISO/IEC 27002, ISO/IEC 27005, ISO/IEC 27035, ETSI, CEN/CENELEC e outros standards reconhecidos. Sem impor obrigatoriedade, cria uma presunção de conformidade quando a entidade segue normas identificadas. A Comissão pode solicitar às organizações europeias de normalização o desenvolvimento de normas específicas. Base para o Lead Implementer justificar o uso de ISO 27001 como referencial primário.",
    explanationEn:
      "Encourages the use of European and international standards for convergence of Art. 21 security measures. Recommends alignment with ISO/IEC 27001, ISO/IEC 27002, ISO/IEC 27005, ISO/IEC 27035, ETSI, CEN/CENELEC and other recognised standards. Without making them mandatory, it creates a presumption of conformity when the entity follows identified standards. The Commission may request European standardisation organisations to develop specific standards. Basis for the Lead Implementer to justify using ISO 27001 as the primary framework.",
    leadImplementerPt:
      "Ancorar as políticas em ISO 27001:2022 Anexo A não só facilita auditoria como cria presunção de conformidade NIS 2.",
    leadImplementerEn:
      "Anchoring policies in ISO 27001:2022 Annex A eases audits and creates a presumption of NIS 2 conformity.",
    examPt: "Pergunta simples: 'quais normas usar?'. Responder com ISO/IEC 27001/27002/27005/27035 e ENISA guidelines.",
    examEn: "Simple question: 'which standards to use?'. Answer with ISO/IEC 27001/27002/27005/27035 and ENISA guidelines.",
  },
  {
    num: 26,
    titlePt: "Jurisdição e territorialidade",
    titleEn: "Jurisdiction and territoriality",
    explanationPt:
      "Regra geral: a entidade fica sob jurisdição do EM onde está estabelecida. Regra especial para prestadores digitais (DNS, TLD, cloud, data center, CDN, MSP, MSSP, marketplace, motor de busca, plataforma de redes sociais): jurisdição do EM do 'estabelecimento principal' — onde as decisões de cibersegurança são maioritariamente tomadas; se não for identificável, onde é maior a operação ou o número de trabalhadores. Prestadores fora da UE devem designar um representante num EM. Este mecanismo evita fórum-shopping e clarifica quem supervisiona multinacionais.",
    explanationEn:
      "General rule: the entity falls under the jurisdiction of the MS in which it is established. Special rule for digital providers (DNS, TLD, cloud, data centre, CDN, MSP, MSSP, marketplace, search engine, social platform): jurisdiction of the 'main establishment' MS — where cybersecurity decisions are principally taken; if not identifiable, where the operation is largest or headcount highest. Providers outside the EU must designate a representative in an MS. This mechanism prevents forum-shopping and clarifies who supervises multinationals.",
    leadImplementerPt:
      "Empresa multinacional: o Lead Implementer identifica o estabelecimento principal e centraliza reporting e governance nesse EM, mantendo interfaces locais.",
    leadImplementerEn:
      "Multinational company: the Lead Implementer identifies the main establishment and centralises reporting and governance there, with local interfaces.",
    examPt: "Cenário quase certo: 'onde reporta a empresa X com sede em A e ops em B?' — aplicar main-establishment rule.",
    examEn: "Almost certain scenario: 'where does company X with HQ in A and ops in B report?' — apply the main-establishment rule.",
  },
  {
    num: 27,
    titlePt: "Registo de entidades",
    titleEn: "Registry of entities",
    explanationPt:
      "A ENISA cria e gere um registo europeu de prestadores digitais transfronteiriços (DNS, TLD, cloud, CDN, data center, MSP, MSSP, marketplace, motor de busca, plataforma social). As entidades submetem informação (nome, endereço, contacto, EM onde prestam serviços, endereços IP, subsectores) até 17 janeiro 2025. Objetivo: garantir a supervisão coerente e a partilha adequada de informação entre autoridades. O incumprimento é sancionável. Distingue-se dos registos nacionais das autoridades competentes.",
    explanationEn:
      "ENISA sets up and manages a European registry of cross-border digital service providers (DNS, TLD, cloud, CDN, data centre, MSP, MSSP, marketplace, search engine, social platform). Entities submit information (name, address, contact, MS of operation, IP ranges, subsectors) by 17 January 2025. Purpose: ensure consistent supervision and adequate information sharing between authorities. Non-compliance is sanctionable. Distinguished from national registries kept by competent authorities.",
    leadImplementerPt:
      "Se a entidade é prestador digital, o Lead Implementer coordena o preenchimento do registo ENISA — atualização anual.",
    leadImplementerEn:
      "If the entity is a digital provider, the Lead Implementer coordinates ENISA registry submission — annual update.",
    examPt: "Baixa a média frequência; saber que ENISA mantém o registo e quem se regista.",
    examEn: "Low-to-medium frequency; know that ENISA keeps the registry and who registers.",
  },
  {
    num: 28,
    titlePt: "Base de dados de registo de nomes de domínio",
    titleEn: "Database of domain name registration data",
    explanationPt:
      "Obriga registos TLD e registrars a recolher e manter dados de registo de nomes de domínio precisos e completos (WHOIS): nome, contacto, email, telefone, endereço postal. Impõe procedimentos para verificar exatidão e para dar acesso legítimo aos dados a autoridades, CERT/CSIRTs e requerentes legítimos, respeitando o RGPD. Combate abuso do sistema DNS (phishing, malware). Cria a base para o eventual EU WHOIS unificado. Complementa o Regulamento (UE) 2018/1807 e a lei portuguesa que designa a DNS.PT.",
    explanationEn:
      "Requires TLD registries and registrars to collect and maintain accurate and complete domain-name registration data (WHOIS): name, contact, email, phone, postal address. Imposes procedures to verify accuracy and provide legitimate access to authorities, CERT/CSIRTs and legitimate requesters, in compliance with GDPR. Fights DNS abuse (phishing, malware). Foundational to a possible unified EU WHOIS. Complements Regulation (EU) 2018/1807 and Portuguese law designating DNS.PT.",
    leadImplementerPt:
      "Se a entidade opera TLD ou é registrar, este artigo é core do escopo; caso contrário, é um controlo lateral de OSINT/anti-abuse.",
    leadImplementerEn:
      "If the entity operates a TLD or is a registrar, this article is core scope; otherwise it is a lateral OSINT/anti-abuse control.",
    examPt: "Baixa frequência exceto se o cenário for TLD/registrar. Ler para reconhecer terminologia.",
    examEn: "Rare unless the scenario is a TLD/registrar. Read to recognise terminology.",
  },
  {
    num: 29,
    titlePt: "Partilha de informação sobre cibersegurança",
    titleEn: "Cybersecurity information-sharing arrangements",
    explanationPt:
      "Encoraja entidades a estabelecer, entre si e com autoridades, acordos voluntários de partilha de informação sobre ameaças, vulnerabilidades, IoCs, técnicas TTPs, near misses e incidentes. Prevê que os EM facilitem tais acordos e forneçam guidance para lidar com aspetos concorrenciais, RGPD e segredo comercial. A partilha pode ocorrer via ISACs, plataformas MISP, ou canais bilaterais. Deve garantir confidencialidade, atribuição adequada e limitação de finalidade. Reforça o pilar 'g' do Art. 21 (higiene ciber e formação).",
    explanationEn:
      "Encourages entities to set up, among themselves and with authorities, voluntary information-sharing arrangements on threats, vulnerabilities, IoCs, TTPs, near misses and incidents. Provides that MS facilitate such arrangements and issue guidance on antitrust, GDPR and trade-secret aspects. Sharing may occur via ISACs, MISP platforms or bilateral channels. Must ensure confidentiality, proper attribution and purpose limitation. Reinforces pillar 'g' of Art. 21 (cyber hygiene and training).",
    leadImplementerPt:
      "Ligar-se a MISP nacional e a ISAC setorial é evidência forte no dossier de conformidade — políticas de partilha devem cobrir RGPD e classificação TLP.",
    leadImplementerEn:
      "Connecting to a national MISP and a sector ISAC is strong evidence in the compliance dossier — sharing policies must cover GDPR and TLP classification.",
    examPt: "Aparece em cenários operacionais. Cite MISP, TLP, ISAC como boas práticas.",
    examEn: "Appears in operational scenarios. Cite MISP, TLP, ISAC as best practice.",
  },
  {
    num: 30,
    titlePt: "Notificação voluntária de informações relevantes",
    titleEn: "Voluntary notification of relevant information",
    explanationPt:
      "Permite a qualquer entidade (mesmo fora do âmbito NIS 2) notificar voluntariamente incidentes, near misses ou informações sobre ameaças ao CSIRT ou autoridade competente. As notificações voluntárias devem ser tratadas com prioridade não inferior às obrigatórias, mas nunca resultar em obrigações adicionais para o remetente. Não podem ser usadas para efeito sancionatório. Fomenta cultura de partilha e evita 'chilling effect'. Ajuda o país a construir imagem de ameaças mais precisa.",
    explanationEn:
      "Allows any entity (even outside NIS 2 scope) to voluntarily notify incidents, near misses or threat information to the CSIRT or competent authority. Voluntary notifications must be handled with no lower priority than mandatory ones, but never trigger additional obligations for the sender. They cannot be used for sanctioning purposes. Fosters a sharing culture and avoids a chilling effect. Helps the country build a sharper threat picture.",
    leadImplementerPt:
      "Notificar voluntariamente near misses é sinal de maturidade e reduz o risco de investigação punitiva num incidente subsequente.",
    leadImplementerEn:
      "Voluntarily reporting near misses signals maturity and reduces the risk of punitive investigation in a later incident.",
    examPt: "Distinguir 'voluntária' de 'obrigatória' (Art. 23) — a voluntária não gera obrigações adicionais.",
    examEn: "Distinguish 'voluntary' from 'mandatory' (Art. 23) — voluntary reports create no additional obligations.",
  },
  {
    num: 31,
    titlePt: "Aspetos gerais da supervisão e execução coerciva",
    titleEn: "General aspects concerning supervision and enforcement",
    explanationPt:
      "Estabelece princípios comuns para a supervisão: proporcionalidade, cooperação leal com o supervisionado, respeito pelo segredo profissional. As autoridades atuam com base em risco e devem coordenar-se com outras autoridades (DPA, telecom, financeira). Podem impor medidas corretivas e sanções apenas segundo os regimes específicos (Arts. 32-33 e 34). Prevê a possibilidade de designar prestadores de serviços de auditoria autorizados. Requer publicação anual do resumo das ações de supervisão.",
    explanationEn:
      "Sets common principles for supervision: proportionality, sincere cooperation with the supervised entity, respect for professional secrecy. Authorities act on a risk basis and must coordinate with others (DPA, telecom, financial). They may impose corrective measures and sanctions only under specific regimes (Arts. 32-33 and 34). Provides for designating authorised audit service providers. Requires annual publication of a summary of supervisory actions.",
    leadImplementerPt:
      "Contribui para o plano de auditoria interna: alinhar ciclo com a supervisão externa reduz esforço duplicado.",
    leadImplementerEn:
      "Feeds the internal audit plan: aligning the cycle with external supervision reduces duplicated effort.",
    examPt: "Baixa frequência isolada — normalmente referido como pano de fundo dos Arts. 32-34.",
    examEn: "Rare on its own — usually referenced as the backdrop to Arts. 32-34.",
  },
  {
    num: 32,
    titlePt: "Medidas de supervisão e execução coerciva para entidades essenciais",
    titleEn: "Supervisory and enforcement measures in relation to essential entities",
    explanationPt:
      "Consagra a supervisão ex-ante das entidades essenciais. Poderes das autoridades: inspeções on-site e off-site, auditorias de segurança ad hoc e regulares, pedidos de informação e evidências, revisões de segurança, pedidos de acesso a dados e documentos, ordens vinculativas para adotar medidas corretivas, imposição de coimas, publicação de infrações e — em último recurso — suspensão temporária de certificações/autorizações e proibição temporária de dirigentes exercerem funções de gestão. Deve haver garantias procedimentais: audição prévia, fundamentação, recurso judicial. É o regime mais duro da Diretiva.",
    explanationEn:
      "Enshrines ex-ante supervision of essential entities. Authorities' powers: on-site and off-site inspections, ad-hoc and regular security audits, requests for information and evidence, security reviews, requests for access to data and documents, binding orders to adopt corrective measures, imposition of fines, publication of infringements and — as a last resort — temporary suspension of certifications/authorisations and temporary ban on managers from performing management functions. Procedural safeguards must apply: prior hearing, reasoning, judicial review. The toughest regime in the Directive.",
    leadImplementerPt:
      "Plano de auditoria e de resposta a inspeções deve prever templates, war-room e comunicação; um dry-run com jurídico é entregável recomendado.",
    leadImplementerEn:
      "Audit and inspection response plans must include templates, a war-room and communications; a dry-run with legal is a recommended deliverable.",
    examPt: "Alto peso — decore os poderes e a sanção mais dura (suspensão de dirigentes) e compare com Art. 33.",
    examEn: "High weight — memorise the powers and the toughest sanction (manager suspension) and compare with Art. 33.",
  },
  {
    num: 33,
    titlePt: "Medidas de supervisão e execução coerciva para entidades importantes",
    titleEn: "Supervisory and enforcement measures in relation to important entities",
    explanationPt:
      "Regime ex-post: as autoridades atuam quando têm indícios de que a entidade não cumpre, ou após um incidente. Poderes semelhantes aos do Art. 32 (inspeções, auditorias, ordens vinculativas, coimas), mas sem regularidade planeada. Sem poder de suspender dirigentes. Reflete a menor criticidade sistémica destas entidades e o princípio da proporcionalidade. Ainda assim, as coimas podem chegar a €7M ou 1,4% do volume de negócios mundial (Art. 34). O regime ex-post não exime a entidade de manter as mesmas obrigações substantivas do Art. 21.",
    explanationEn:
      "Ex-post regime: authorities act when they have indications that the entity is non-compliant, or after an incident. Powers similar to Art. 32 (inspections, audits, binding orders, fines), but without planned regularity. No power to suspend managers. Reflects lower systemic criticality of these entities and the proportionality principle. Yet fines can reach €7M or 1.4% of global turnover (Art. 34). The ex-post regime does not exempt the entity from the same substantive Art. 21 obligations.",
    leadImplementerPt:
      "Mesmo sendo 'important', o Lead Implementer não relaxa controlos: expectativa de maturidade é a mesma; muda a frequência de inspeção.",
    leadImplementerEn:
      "Even as an 'important' entity, the Lead Implementer does not relax controls: maturity expectation is the same; only inspection frequency changes.",
    examPt: "Cenários pedem para distinguir os dois regimes — o gatilho ex-post é a chave.",
    examEn: "Scenarios ask you to distinguish the two regimes — the ex-post trigger is the key.",
  },
  {
    num: 34,
    titlePt: "Condições gerais para a imposição de coimas",
    titleEn: "General conditions for imposing administrative fines",
    explanationPt:
      "Define o teto de coimas administrativas: entidades essenciais até €10M ou 2% do volume de negócios total anual mundial do grupo (o maior); entidades importantes até €7M ou 1,4%. Estabelece critérios de dosimetria: natureza, gravidade e duração da infração, dano provocado, dolo ou negligência, ações tomadas para mitigar, grau de cooperação, incumprimentos anteriores, cumprimento de códigos de conduta e certificações. Coordena com o RGPD para evitar dupla sanção pela mesma conduta. As coimas devem ser efetivas, proporcionadas e dissuasivas. É o argumento financeiro que sustenta o business case do programa NIS 2.",
    explanationEn:
      "Sets the cap on administrative fines: essential entities up to €10M or 2% of the group's global annual turnover (whichever is higher); important entities up to €7M or 1.4%. Establishes proportionality criteria: nature, gravity and duration of the breach, damage caused, intent or negligence, mitigation actions, degree of cooperation, prior breaches, compliance with codes of conduct and certifications. Coordinates with the GDPR to avoid double sanctioning for the same conduct. Fines must be effective, proportionate and dissuasive. Financial argument sustaining the NIS 2 business case.",
    leadImplementerPt:
      "Board loves numbers: usar os tetos e os critérios de dosimetria para justificar orçamento do programa é técnica clássica do Lead Implementer.",
    leadImplementerEn:
      "Boards love numbers: using the caps and proportionality criteria to justify programme budget is a classic Lead Implementer technique.",
    examPt: "Certeza no exame. Decore os dois tetos e pelo menos 3 critérios de dosimetria.",
    examEn: "Certain in the exam. Memorise both caps and at least 3 proportionality criteria.",
  },
  {
    num: 35,
    titlePt: "Infrações que envolvem uma violação de dados pessoais",
    titleEn: "Infringements entailing a personal data breach",
    explanationPt:
      "Quando um incidente NIS 2 implicar uma violação de dados pessoais, obriga a cooperação estreita entre autoridade competente NIS e autoridade de proteção de dados. Se a DPA já sancionou a entidade pelo mesmo facto ao abrigo do Art. 83 RGPD, a autoridade NIS não impõe coima adicional pela mesma conduta — mas pode aplicar outras medidas (ex. ordens corretivas). Evita bis in idem financeiro. Reforça a necessidade de um IR plan que dispare simultaneamente processos NIS 2 (24h/72h) e RGPD (Art. 33 — 72h).",
    explanationEn:
      "When a NIS 2 incident also entails a personal data breach, close cooperation is required between the NIS competent authority and the data-protection authority. If the DPA has already sanctioned the entity for the same facts under Art. 83 GDPR, the NIS authority does not impose an additional fine for the same conduct — but may still apply other measures (e.g. corrective orders). Avoids financial bis in idem. Reinforces the need for an IR plan that simultaneously triggers NIS 2 (24h/72h) and GDPR (Art. 33 — 72h) processes.",
    leadImplementerPt:
      "Playbook duplo NIS 2 + RGPD é entregável obrigatório: DPO e CISO como co-owners do processo de notificação.",
    leadImplementerEn:
      "Dual NIS 2 + GDPR playbook is a mandatory deliverable: DPO and CISO as co-owners of the notification process.",
    examPt: "Perguntas de sobreposição RGPD/NIS 2; mencionar 'no bis in idem financeiro' e cooperação entre autoridades.",
    examEn: "GDPR/NIS 2 overlap questions; mention 'no financial bis in idem' and cooperation between authorities.",
  },
  {
    num: 36,
    titlePt: "Sanções",
    titleEn: "Penalties",
    explanationPt:
      "Complementa o Art. 34: os EM devem estabelecer regras sobre sanções aplicáveis às infrações à Diretiva, incluindo, quando pertinente, sanções penais para casos graves. Devem notificar à Comissão essas regras até 17 janeiro 2025 e comunicar alterações subsequentes. Reforça o princípio da eficácia, proporcionalidade e dissuasão. Cria margem para regimes nacionais mais severos (ex. crimes contra infraestruturas críticas). Ao nível prático, obriga o Lead Implementer a acompanhar a lei de transposição do EM para saber sanções concretas — na NIS 2 pura só há coimas administrativas.",
    explanationEn:
      "Complements Art. 34: MS must lay down rules on penalties for infringements of the Directive, including where appropriate criminal penalties for serious cases. They must notify these rules to the Commission by 17 January 2025 and communicate subsequent changes. Reinforces effectiveness, proportionality and dissuasiveness. Leaves room for stricter national regimes (e.g. crimes against critical infrastructures). In practice, the Lead Implementer must track the MS transposition act for concrete sanctions — the pure NIS 2 text only has administrative fines.",
    leadImplementerPt:
      "Cross-reference com lei nacional: em Portugal, DL de transposição pode introduzir sanções acessórias (exclusão de contratos públicos).",
    leadImplementerEn:
      "Cross-reference with national law: in Portugal, the transposition DL may add accessory sanctions (exclusion from public contracts).",
    examPt: "Baixa frequência; conheça a existência da faculdade de sanções penais nacionais.",
    examEn: "Rare; know that national criminal penalties are optional.",
  },
  {
    num: 37,
    titlePt: "Assistência mútua",
    titleEn: "Mutual assistance",
    explanationPt:
      "Autoridades competentes de diferentes EM cooperam entre si e prestam-se assistência mútua quando uma entidade opera transfronteiras. Isto inclui pedidos de informação, coordenação de inspeções conjuntas, execução de decisões e partilha de evidências, sujeitos a garantias de confidencialidade. A autoridade solicitada tem prazo razoável para responder e pode recusar apenas com fundamento. Impede que a jurisdição fragmentada crie zonas cinzentas. Ferramenta crucial para conglomerados europeus, alinhada com o mecanismo one-stop-shop do RGPD.",
    explanationEn:
      "Competent authorities of different MS cooperate with each other and provide mutual assistance where an entity operates cross-border. This includes information requests, coordination of joint inspections, enforcement of decisions and sharing of evidence, subject to confidentiality safeguards. The requested authority must respond within a reasonable time and can only refuse with reasons. Prevents fragmented jurisdiction from creating grey zones. Crucial for European conglomerates, aligned with the GDPR one-stop-shop mechanism.",
    leadImplementerPt:
      "Em grupos multinacionais, prever contactos designados em cada EM acelera a resposta a pedidos de assistência mútua.",
    leadImplementerEn:
      "In multinational groups, appointing designated contacts in each MS speeds up responses to mutual-assistance requests.",
    examPt: "Aparece em cenários transfronteiriços — cite Art. 37 como base jurídica da cooperação entre autoridades NIS.",
    examEn: "Appears in cross-border scenarios — cite Art. 37 as the legal basis for cooperation between NIS authorities.",
  },
  {
    num: 38,
    titlePt: "Exercício da delegação",
    titleEn: "Exercise of the delegation",
    explanationPt:
      "Confere à Comissão poder de adotar atos delegados por 5 anos (renovável), designadamente para adaptar Anexos I e II e alterar tipos de informação a notificar. O Parlamento e o Conselho podem revogar a delegação e opor-se a atos concretos. Cria o mecanismo institucional pelo qual a NIS 2 se adapta a ameaças emergentes sem passar por revisão legislativa ordinária. Complementa o Art. 39 (comitologia — atos de execução). Fundamento para o Regulamento de Execução 2024/2690.",
    explanationEn:
      "Grants the Commission power to adopt delegated acts for 5 years (renewable), notably to adapt Annexes I and II and change types of information to be notified. The Parliament and Council may revoke the delegation and object to specific acts. Institutional mechanism through which NIS 2 adapts to emerging threats without ordinary legislative review. Complements Art. 39 (comitology — implementing acts). Legal basis for Implementing Regulation 2024/2690.",
    leadImplementerPt:
      "Lead Implementer acompanha atos delegados publicados no OJEU — podem alargar setores ou reforçar controlos.",
    leadImplementerEn:
      "The Lead Implementer tracks delegated acts published in the OJEU — they may expand sectors or reinforce controls.",
    examPt: "Baixa frequência; útil para justificar que a Diretiva 'evolui' sem nova diretiva.",
    examEn: "Rare; useful to justify that the Directive 'evolves' without a new directive.",
  },
  {
    num: 39,
    titlePt: "Procedimento de comité",
    titleEn: "Committee procedure",
    explanationPt:
      "Cria o comité de assistência à Comissão para adotar atos de execução (comitologia — Regulamento 182/2011, procedimento de exame). Base para actos como o Reg. de Execução 2024/2690, que detalha medidas técnicas para setores digitais (cloud, DNS, MSP…). Assegura envolvimento dos EM na definição de requisitos técnicos. Distingue-se da delegação (Art. 38) por não permitir alteração do texto legislativo — apenas execução.",
    explanationEn:
      "Establishes the committee assisting the Commission in adopting implementing acts (comitology — Regulation 182/2011, examination procedure). Legal basis for acts such as Implementing Regulation 2024/2690 that details technical measures for digital sectors (cloud, DNS, MSP…). Ensures MS involvement in defining technical requirements. Different from delegation (Art. 38) as it cannot amend the legislative text — only implementation.",
    leadImplementerPt:
      "Ler o Reg. 2024/2690 é obrigatório se o cliente é prestador digital — expande as 10 medidas do Art. 21 com controlos concretos.",
    leadImplementerEn:
      "Reading Regulation 2024/2690 is mandatory if the client is a digital provider — it expands the 10 Art. 21 measures with concrete controls.",
    examPt: "Baixíssima frequência; útil apenas para citar como base do Reg. 2024/2690.",
    examEn: "Very rare; useful only to cite as the basis for Regulation 2024/2690.",
  },
  {
    num: 40,
    titlePt: "Reexame",
    titleEn: "Review",
    explanationPt:
      "A Comissão avalia periodicamente o funcionamento da Diretiva e apresenta relatório ao Parlamento e Conselho, primeira vez até 17 outubro 2027 e depois a cada 4 anos. Avaliação centra-se em coerência, impacto, adequação de setores incluídos, size-cap, adequação de sanções, cooperação, capacidades dos CSIRTs. Pode conduzir a proposta legislativa de alteração. Fornece previsibilidade estratégica ao mercado sobre 'aperto' regulatório futuro.",
    explanationEn:
      "The Commission periodically evaluates the Directive's functioning and reports to the Parliament and Council, first by 17 October 2027 and every 4 years thereafter. The assessment focuses on coherence, impact, adequacy of included sectors, size-cap, sanction adequacy, cooperation, CSIRT capabilities. May result in a legislative amendment proposal. Provides strategic predictability to the market on future regulatory tightening.",
    leadImplementerPt:
      "Roadmap a 4 anos do programa deve considerar o próximo reexame — antecipar potenciais reforços.",
    leadImplementerEn:
      "A 4-year programme roadmap should anticipate the next review — planning for potential tightening.",
    examPt: "Baixa frequência; datas úteis para perguntas cronológicas.",
    examEn: "Rare; useful dates for chronology questions.",
  },
  {
    num: 41,
    titlePt: "Transposição",
    titleEn: "Transposition",
    explanationPt:
      "Obriga os Estados-Membros a adotar e publicar as medidas legislativas, regulamentares e administrativas necessárias para dar cumprimento à Diretiva até 17 outubro 2024, aplicando-as a partir de 18 outubro 2024. Devem notificar à Comissão o texto das medidas. Data absolutamente decisiva no cronograma do programa. Vários EM atrasaram-se; a Comissão iniciou processos de infração em 2024/2025. Em Portugal, a transposição atualiza o DL 65/2021 e o Regime Jurídico da Segurança do Ciberespaço.",
    explanationEn:
      "Requires Member States to adopt and publish the laws, regulations and administrative provisions necessary to comply with the Directive by 17 October 2024, applying them from 18 October 2024. They must notify the Commission of the texts. Absolutely decisive date in the programme schedule. Several MS were late; the Commission opened infringement proceedings in 2024/2025. In Portugal, transposition amends DL 65/2021 and the Cyberspace Security Legal Regime.",
    leadImplementerPt:
      "Milestone chave do project plan do Lead Implementer — go-live regulatório em 18 out 2024.",
    leadImplementerEn:
      "Key milestone of the Lead Implementer project plan — regulatory go-live on 18 Oct 2024.",
    examPt: "Data 17/10/2024 é obrigatória saber, bem como aplicação a partir de 18/10/2024.",
    examEn: "The 17/10/2024 date is a must-know, as is application from 18/10/2024.",
  },
  {
    num: 42,
    titlePt: "Alteração do Regulamento (UE) n.º 910/2014 (eIDAS)",
    titleEn: "Amendment of Regulation (EU) No 910/2014 (eIDAS)",
    explanationPt:
      "Alinha o eIDAS com a NIS 2, transferindo as obrigações de segurança e notificação de incidentes dos prestadores de serviços de confiança para o regime NIS 2. Elimina duplicação regulatória. Confirma que prestadores de serviços de confiança qualificados estão no âmbito da NIS 2 independentemente da dimensão. Prepara o terreno para o eIDAS 2.0 (Regulamento (UE) 2024/1183 — Carteira Europeia de Identidade Digital).",
    explanationEn:
      "Aligns eIDAS with NIS 2 by transferring the security and incident-reporting obligations of trust service providers to the NIS 2 regime. Removes regulatory duplication. Confirms that qualified trust service providers fall within NIS 2 regardless of size. Sets the stage for eIDAS 2.0 (Regulation (EU) 2024/1183 — European Digital Identity Wallet).",
    leadImplementerPt:
      "TSPs qualificados: o Lead Implementer deve considerar o regime NIS 2 como base única para segurança operacional.",
    leadImplementerEn:
      "Qualified TSPs: the Lead Implementer should treat the NIS 2 regime as the single baseline for operational security.",
    examPt: "Muito raro; útil como exemplo de simplificação regulatória.",
    examEn: "Very rare; useful as an example of regulatory streamlining.",
  },
  {
    num: 43,
    titlePt: "Alteração da Diretiva (UE) 2018/1972 (Código Europeu das Comunicações Eletrónicas)",
    titleEn: "Amendment of Directive (EU) 2018/1972 (EECC)",
    explanationPt:
      "Elimina do EECC as obrigações de segurança e notificação de incidentes dos prestadores de redes e serviços de comunicações eletrónicas públicas, remetendo-as para o regime NIS 2. Coloca telecomunicações plenamente sob NIS 2 e sua supervisão. Simplifica o quadro para operadores. Requer que autoridade reguladora nacional (ANACOM em Portugal) e autoridade NIS coordenem-se estreitamente. Reforça a coerência transetorial.",
    explanationEn:
      "Removes from the EECC the security and incident-reporting obligations of providers of public electronic communications networks and services, transferring them to the NIS 2 regime. Places telecoms fully under NIS 2 and its supervision. Simplifies the framework for operators. Requires the national regulatory authority (ANACOM in Portugal) and the NIS authority to coordinate closely. Reinforces cross-sector coherence.",
    leadImplementerPt:
      "Operadores telecom: o Lead Implementer verifica que a política de segurança referencia NIS 2 (e não mais o EECC Art. 40/41).",
    leadImplementerEn:
      "Telecom operators: the Lead Implementer verifies that the security policy references NIS 2 (no longer EECC Arts. 40/41).",
    examPt: "Raro; útil para cenários telecom.",
    examEn: "Rare; useful for telecom scenarios.",
  },
  {
    num: 44,
    titlePt: "Revogação",
    titleEn: "Repeal",
    explanationPt:
      "Revoga a Diretiva NIS 1 (Diretiva (UE) 2016/1148) a partir de 18 outubro 2024. Referências à NIS 1 entendem-se feitas à NIS 2 conforme tabela de correspondência do Anexo III. Encerra formalmente o ciclo NIS 1. Fornece continuidade jurídica para atos derivados (identificações de OES, medidas nacionais). Marco simbólico do fim de uma era.",
    explanationEn:
      "Repeals NIS 1 (Directive (EU) 2016/1148) from 18 October 2024. References to NIS 1 are read as references to NIS 2 in accordance with the correspondence table in Annex III. Formally closes the NIS 1 cycle. Provides legal continuity for derivative acts (OES identifications, national measures). Symbolic milestone of the end of an era.",
    leadImplementerPt:
      "Verificar que políticas internas atualizam referências NIS 1 → NIS 2 e removem terminologia OES/DSP obsoleta.",
    leadImplementerEn:
      "Verify that internal policies update NIS 1 → NIS 2 references and remove obsolete OES/DSP terminology.",
    examPt: "Data 18/10/2024 e correspondência via Anexo III.",
    examEn: "The 18/10/2024 date and correspondence via Annex III.",
  },
  {
    num: 45,
    titlePt: "Entrada em vigor",
    titleEn: "Entry into force",
    explanationPt:
      "A Diretiva entra em vigor no vigésimo dia após a publicação no Jornal Oficial da União Europeia. Publicada em 27 dezembro 2022, entrou em vigor a 16 janeiro 2023. Diferente da aplicabilidade (a partir de 18 outubro 2024). Data importante para efeitos de contagem de prazos (ex. atos delegados e relatórios da Comissão).",
    explanationEn:
      "The Directive enters into force on the twentieth day following its publication in the Official Journal of the European Union. Published on 27 December 2022, it entered into force on 16 January 2023. Distinct from applicability (from 18 October 2024). Important date for the counting of deadlines (e.g. delegated acts and Commission reports).",
    leadImplementerPt:
      "Diferenciar entrada em vigor vs aplicabilidade evita erros no calendário do projeto.",
    leadImplementerEn:
      "Distinguishing entry into force from applicability avoids project-schedule errors.",
    examPt: "Não confundir com transposição (Art. 41). Datas: 27/12/2022 (OJ), 16/01/2023 (vigor), 17/10/2024 (transposição), 18/10/2024 (aplicabilidade).",
    examEn: "Do not confuse with transposition (Art. 41). Dates: 27/12/2022 (OJ), 16/01/2023 (in force), 17/10/2024 (transposition), 18/10/2024 (applicability).",
  },
  {
    num: 46,
    titlePt: "Destinatários",
    titleEn: "Addressees",
    explanationPt:
      "Cláusula final: os destinatários da Diretiva são os Estados-Membros. Refere que a NIS 2, sendo diretiva, obriga os EM quanto ao resultado a alcançar mas deixa-lhes a escolha da forma e dos meios (Art. 288 TFUE). Justifica as variações nacionais na transposição. Encerra o texto legislativo. Sem impacto operacional direto, mas relevante para questões teóricas sobre a natureza dos atos jurídicos da UE.",
    explanationEn:
      "Final clause: the Directive is addressed to the Member States. Being a directive, NIS 2 is binding on MS as to the result to be achieved but leaves the choice of form and methods to them (Art. 288 TFEU). Justifies national variations in transposition. Closes the legislative text. No direct operational impact, but relevant for theoretical questions on the nature of EU legal acts.",
    leadImplementerPt:
      "Argumento útil quando o board pergunta 'porque é diferente entre EM' — resposta: natureza de diretiva.",
    leadImplementerEn:
      "Useful argument when the board asks 'why is it different across MS' — answer: nature of a directive.",
    examPt: "Muito raro; conhecimento geral de direito da UE.",
    examEn: "Very rare; general EU-law knowledge.",
  },
];
