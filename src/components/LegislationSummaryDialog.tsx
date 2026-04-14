import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const summaries: Record<string, { pt: string; en: string }> = {
  nis2: {
    pt: `NIS2 — Diretiva (UE) 2022/2555 — Resumo Detalhado

1. INTRODUÇÃO E CONTEXTO
A Diretiva NIS2 (Network and Information Security 2) foi adotada em 14 de dezembro de 2022, substituindo a Diretiva NIS original de 2016. Entrou em vigor a 16 de janeiro de 2023, com prazo de transposição pelos Estados-Membros até 17 de outubro de 2024. O objetivo principal é estabelecer um nível comum elevado de cibersegurança em toda a União Europeia, colmatando as lacunas identificadas na primeira diretiva.

2. ÂMBITO DE APLICAÇÃO
A NIS2 alarga significativamente o âmbito em comparação com a NIS1. Aplica-se a entidades de média e grande dimensão em setores críticos. Define dois tipos de entidades: essenciais (energia, transportes, banca, saúde, infraestruturas digitais, água potável, águas residuais, administração pública, espaço) e importantes (serviços postais, gestão de resíduos, indústria química, alimentação, fabrico de dispositivos médicos, eletrónica, maquinaria, veículos motorizados, fornecedores digitais). Inclui também prestadores de serviços de DNS, registos de nomes de domínio de topo, e prestadores de serviços de computação em nuvem.

3. GOVERNAÇÃO E GESTÃO DE RISCO
Os órgãos de direção das entidades abrangidas devem aprovar e supervisionar as medidas de gestão de riscos de cibersegurança. Os membros da direção são obrigados a frequentar formação em cibersegurança. A responsabilidade não pode ser delegada — a gestão de topo é diretamente responsabilizável. As entidades devem adotar medidas técnicas, operacionais e organizativas proporcionadas para gerir os riscos de segurança das redes e sistemas de informação.

4. MEDIDAS DE SEGURANÇA OBRIGATÓRIAS
As entidades devem implementar pelo menos: políticas de análise de risco e segurança dos sistemas de informação; tratamento de incidentes; continuidade das atividades e gestão de crises; segurança da cadeia de fornecimento; segurança na aquisição, desenvolvimento e manutenção de redes e sistemas; políticas e procedimentos para avaliar a eficácia das medidas de gestão de riscos; práticas básicas de ciber-higiene e formação em cibersegurança; políticas de utilização de criptografia e cifragem; segurança dos recursos humanos, controlo de acessos e gestão de ativos; utilização de autenticação multifator ou soluções de autenticação contínua.

5. NOTIFICAÇÃO DE INCIDENTES
As entidades devem notificar os incidentes significativos à CSIRT competente ou à autoridade competente. O regime de notificação prevê: alerta precoce em 24 horas após tomar conhecimento do incidente; notificação do incidente em 72 horas com avaliação inicial da gravidade e impacto; relatório intermédio a pedido da CSIRT; relatório final no prazo de um mês após a notificação, incluindo descrição detalhada, tipo de ameaça, medidas de atenuação aplicadas e impacto transfronteiriço. Um incidente é considerado significativo quando causa perturbações operacionais graves ou perdas financeiras consideráveis, ou quando afeta outras pessoas singulares ou coletivas causando danos materiais ou imateriais consideráveis.

6. SUPERVISÃO E EXECUÇÃO
As autoridades competentes dispõem de poderes de supervisão diferenciados. Para entidades essenciais: inspeções presenciais e remotas, auditorias de segurança regulares e ad hoc, análises de segurança baseadas em critérios objetivos e transparentes, pedidos de acesso a dados e documentos. Para entidades importantes: supervisão ex post quando há provas de incumprimento. As medidas de execução incluem: advertências, instruções vinculativas, ordens para cessar condutas, ordens para garantir conformidade, ordens para informar pessoas afetadas, publicação de decisões, nomeação de um responsável pela supervisão temporária.

7. SANÇÕES
As coimas podem atingir: para entidades essenciais, pelo menos 10 milhões de euros ou 2% do volume de negócios anual mundial total, consoante o valor mais elevado; para entidades importantes, pelo menos 7 milhões de euros ou 1,4% do volume de negócios anual mundial total. Os Estados-Membros devem garantir que as coimas são efetivas, proporcionadas e dissuasivas.

8. COOPERAÇÃO EUROPEIA
A NIS2 reforça a cooperação entre Estados-Membros através do Grupo de Cooperação, da rede de CSIRT e da EU-CyCLONe (European Cyber Crises Liaison Organisation Network). Prevê revisões paritárias entre Estados-Membros, partilha voluntária de informações sobre ameaças cibernéticas, e um quadro de gestão de crises de cibersegurança em grande escala.

9. SEGURANÇA DA CADEIA DE FORNECIMENTO
As entidades devem ter em conta as vulnerabilidades específicas de cada fornecedor direto, a qualidade geral dos produtos e práticas de cibersegurança dos fornecedores, e os resultados de avaliações de risco coordenadas de cadeias de fornecimento críticas realizadas a nível da UE.

10. BASE DE DADOS DE VULNERABILIDADES
A ENISA deve desenvolver e manter uma base de dados europeia de vulnerabilidades, em cooperação com as CSIRT nacionais, permitindo a divulgação coordenada de vulnerabilidades e fornecendo informação fiável sobre vulnerabilidades em produtos e serviços TIC.`,
    en: `NIS2 — Directive (EU) 2022/2555 — Detailed Summary

1. INTRODUCTION AND CONTEXT
The NIS2 Directive (Network and Information Security 2) was adopted on 14 December 2022, replacing the original 2016 NIS Directive. It entered into force on 16 January 2023, with a transposition deadline for Member States by 17 October 2024. The main objective is to establish a common high level of cybersecurity across the European Union, addressing the gaps identified in the first directive.

2. SCOPE OF APPLICATION
NIS2 significantly broadens the scope compared to NIS1. It applies to medium and large entities in critical sectors. It defines two types of entities: essential (energy, transport, banking, healthcare, digital infrastructure, drinking water, wastewater, public administration, space) and important (postal services, waste management, chemicals, food, medical device manufacturing, electronics, machinery, motor vehicles, digital providers). It also includes DNS service providers, top-level domain name registries, and cloud computing service providers.

3. GOVERNANCE AND RISK MANAGEMENT
Management bodies of covered entities must approve and oversee cybersecurity risk management measures. Board members are required to undergo cybersecurity training. Responsibility cannot be delegated — top management is directly accountable. Entities must adopt proportionate technical, operational and organisational measures to manage the risks posed to the security of network and information systems.

4. MANDATORY SECURITY MEASURES
Entities must implement at least: risk analysis and information system security policies; incident handling; business continuity and crisis management; supply chain security; security in network and information system acquisition, development and maintenance; policies and procedures to assess the effectiveness of risk management measures; basic cyber hygiene practices and cybersecurity training; policies on the use of cryptography and encryption; human resources security, access control policies and asset management; use of multi-factor authentication or continuous authentication solutions.

5. INCIDENT NOTIFICATION
Entities must notify significant incidents to the competent CSIRT or competent authority. The notification regime provides for: early warning within 24 hours of becoming aware of the incident; incident notification within 72 hours with initial assessment of severity and impact; interim report at the request of the CSIRT; final report within one month of the notification, including detailed description, type of threat, mitigation measures applied and cross-border impact. An incident is considered significant when it causes serious operational disruption or considerable financial losses, or when it affects other natural or legal persons causing considerable material or immaterial damage.

6. SUPERVISION AND ENFORCEMENT
Competent authorities have differentiated supervisory powers. For essential entities: on-site and remote inspections, regular and ad hoc security audits, security analyses based on objective and transparent criteria, requests for access to data and documents. For important entities: ex post supervision when there is evidence of non-compliance. Enforcement measures include: warnings, binding instructions, orders to cease conduct, orders to ensure compliance, orders to inform affected persons, publication of decisions, appointment of a temporary monitoring officer.

7. PENALTIES
Fines can reach: for essential entities, at least €10 million or 2% of total worldwide annual turnover, whichever is higher; for important entities, at least €7 million or 1.4% of total worldwide annual turnover. Member States must ensure that fines are effective, proportionate and dissuasive.

8. EUROPEAN COOPERATION
NIS2 strengthens cooperation between Member States through the Cooperation Group, the CSIRT network and EU-CyCLONe (European Cyber Crises Liaison Organisation Network). It provides for peer reviews between Member States, voluntary sharing of information on cyber threats, and a framework for managing large-scale cybersecurity crises.

9. SUPPLY CHAIN SECURITY
Entities must take into account the specific vulnerabilities of each direct supplier, the overall quality of products and cybersecurity practices of suppliers, and the results of coordinated risk assessments of critical supply chains carried out at EU level.

10. VULNERABILITY DATABASE
ENISA must develop and maintain a European vulnerability database, in cooperation with national CSIRTs, enabling coordinated vulnerability disclosure and providing reliable information on vulnerabilities in ICT products and services.`,
  },
  dora: {
    pt: `DORA — Regulamento (UE) 2022/2554 — Resumo Detalhado

1. INTRODUÇÃO E OBJETIVO
O DORA (Digital Operational Resilience Act) foi publicado em 27 de dezembro de 2022 e é aplicável desde 17 de janeiro de 2025. Estabelece requisitos uniformes para a segurança das redes e dos sistemas de informação das entidades do setor financeiro. O objetivo é garantir a resiliência operacional digital do setor financeiro europeu contra perturbações e ameaças relacionadas com as TIC.

2. ÂMBITO DE APLICAÇÃO
O regulamento aplica-se a: instituições de crédito, instituições de pagamento, instituições de moeda eletrónica, empresas de investimento, prestadores de serviços de criptoativos, depositários centrais de valores mobiliários, contrapartes centrais, plataformas de negociação, repositórios de transações, gestores de fundos de investimento alternativos e sociedades gestoras de OICVM, prestadores de serviços de comunicação de dados, empresas de seguros e resseguros, mediadores de seguros, fundos de pensões profissionais, agências de notação de crédito, administradores de índices de referência, prestadores de serviços de financiamento colaborativo, repositórios de titularizações, e prestadores terceiros críticos de serviços TIC.

3. GESTÃO DE RISCOS TIC
As entidades financeiras devem estabelecer um quadro sólido de gestão de riscos TIC que inclua: estratégias, políticas, procedimentos, protocolos e ferramentas de TIC necessários para proteger adequadamente todos os ativos de informação e TIC; mecanismos de identificação, classificação e documentação de todas as funções empresariais, ativos de informação e ativos de TIC; monitorização contínua e controlo da segurança e funcionamento dos sistemas de TIC; mecanismos de deteção rápida de atividades anómalas; política de continuidade das atividades em matéria de TIC; procedimentos de recuperação e restauração das TIC abrangentes.

4. GESTÃO DE INCIDENTES RELACIONADOS COM TIC
As entidades devem definir, estabelecer e implementar um processo de gestão de incidentes relacionados com TIC. Devem classificar os incidentes com base em critérios como: número de clientes afetados, duração do incidente, dispersão geográfica, perdas de dados, criticidade dos serviços afetados, e impacto económico. Incidentes graves devem ser notificados à autoridade competente. O quadro de notificação inclui: notificação inicial, relatório intermédio e relatório final.

5. TESTES DE RESILIÊNCIA OPERACIONAL DIGITAL
As entidades devem estabelecer um programa de testes de resiliência operacional digital. Os testes básicos incluem: avaliações e análises de vulnerabilidades, análises de código-fonte aberto, avaliações de segurança de redes, análises de lacunas, revisões de segurança física, questionários e soluções de software de análise, revisões de código-fonte, testes baseados em cenários, testes de compatibilidade, testes de desempenho, testes end-to-end e testes de penetração. Testes avançados de penetração baseados em ameaças (TLPT — Threat-Led Penetration Testing) são obrigatórios para entidades significativas, devendo ser realizados pelo menos a cada três anos.

6. GESTÃO DE RISCOS DE TERCEIROS TIC
As entidades devem gerir os riscos associados a prestadores terceiros de serviços TIC. Devem manter um registo de informação sobre todos os acordos contratuais com prestadores terceiros de serviços TIC. Os contratos devem incluir: descrição completa das funções e serviços, localização do tratamento de dados, disposições sobre acessibilidade e disponibilidade, obrigações de notificação e assistência em caso de incidente, direitos de acesso e auditoria, e estratégias de saída claras.

7. QUADRO DE SUPERVISÃO DE PRESTADORES TERCEIROS CRÍTICOS
As Autoridades Europeias de Supervisão (EBA, ESMA, EIOPA) podem designar prestadores terceiros de serviços TIC como críticos. Os prestadores críticos ficam sujeitos a um quadro de supervisão europeu com um supervisor principal. O supervisor principal pode: solicitar informação e documentação, realizar inspeções presenciais e remotas, emitir recomendações, e aplicar sanções pecuniárias periódicas em caso de incumprimento.

8. PARTILHA DE INFORMAÇÃO
O DORA incentiva a partilha de informações sobre ameaças cibernéticas e inteligência entre entidades financeiras. A partilha deve respeitar a proteção de dados pessoais, o segredo comercial e as regras de concorrência. As entidades podem notificar as autoridades competentes da sua participação em acordos de partilha de informação.

9. PROPORCIONALIDADE
O regulamento aplica o princípio da proporcionalidade, tendo em conta a dimensão, o perfil de risco e a natureza, escala e complexidade dos serviços das entidades financeiras. Microempresas e certas entidades têm requisitos simplificados.

10. DISPOSIÇÕES TRANSITÓRIAS
As entidades financeiras e os prestadores terceiros de serviços TIC tiveram um período de adaptação até 17 de janeiro de 2025. As normas técnicas de regulamentação e de implementação foram desenvolvidas pelas Autoridades Europeias de Supervisão ao longo de 2023 e 2024. O DORA é diretamente aplicável em todos os Estados-Membros sem necessidade de transposição.`,
    en: `DORA — Regulation (EU) 2022/2554 — Detailed Summary

1. INTRODUCTION AND OBJECTIVE
DORA (Digital Operational Resilience Act) was published on 27 December 2022 and has been applicable since 17 January 2025. It establishes uniform requirements for the security of network and information systems of financial sector entities. The objective is to ensure the digital operational resilience of the European financial sector against ICT-related disruptions and threats.

2. SCOPE OF APPLICATION
The regulation applies to: credit institutions, payment institutions, electronic money institutions, investment firms, crypto-asset service providers, central securities depositories, central counterparties, trading venues, trade repositories, alternative investment fund managers and UCITS management companies, data reporting service providers, insurance and reinsurance undertakings, insurance intermediaries, occupational pension funds, credit rating agencies, benchmark administrators, crowdfunding service providers, securitisation repositories, and critical third-party ICT service providers.

3. ICT RISK MANAGEMENT
Financial entities must establish a robust ICT risk management framework that includes: ICT strategies, policies, procedures, protocols and tools necessary to adequately protect all information and ICT assets; mechanisms for identification, classification and documentation of all business functions, information assets and ICT assets; continuous monitoring and control of ICT system security and functioning; rapid detection of anomalous activities; ICT business continuity policy; comprehensive ICT recovery and restoration procedures.

4. ICT-RELATED INCIDENT MANAGEMENT
Entities must define, establish and implement an ICT-related incident management process. They must classify incidents based on criteria such as: number of clients affected, incident duration, geographical spread, data losses, criticality of affected services, and economic impact. Major incidents must be reported to the competent authority. The reporting framework includes: initial notification, intermediate report and final report.

5. DIGITAL OPERATIONAL RESILIENCE TESTING
Entities must establish a digital operational resilience testing programme. Basic tests include: vulnerability assessments and scans, open source analysis, network security assessments, gap analyses, physical security reviews, questionnaires and scanning software solutions, source code reviews, scenario-based tests, compatibility tests, performance tests, end-to-end tests and penetration tests. Advanced Threat-Led Penetration Testing (TLPT) is mandatory for significant entities, to be carried out at least every three years.

6. THIRD-PARTY ICT RISK MANAGEMENT
Entities must manage risks associated with third-party ICT service providers. They must maintain a register of information on all contractual arrangements with third-party ICT service providers. Contracts must include: complete description of functions and services, data processing locations, accessibility and availability provisions, notification and assistance obligations in case of incidents, access and audit rights, and clear exit strategies.

7. OVERSIGHT FRAMEWORK FOR CRITICAL THIRD-PARTY PROVIDERS
European Supervisory Authorities (EBA, ESMA, EIOPA) may designate third-party ICT service providers as critical. Critical providers are subject to a European oversight framework with a lead overseer. The lead overseer may: request information and documentation, conduct on-site and remote inspections, issue recommendations, and impose periodic penalty payments for non-compliance.

8. INFORMATION SHARING
DORA encourages the sharing of cyber threat information and intelligence among financial entities. Sharing must respect personal data protection, trade secrets and competition rules. Entities may notify competent authorities of their participation in information sharing arrangements.

9. PROPORTIONALITY
The regulation applies the principle of proportionality, taking into account the size, risk profile and nature, scale and complexity of financial entities' services. Microenterprises and certain entities have simplified requirements.

10. TRANSITIONAL PROVISIONS
Financial entities and third-party ICT service providers had an adaptation period until 17 January 2025. Regulatory and implementing technical standards were developed by the European Supervisory Authorities throughout 2023 and 2024. DORA is directly applicable in all Member States without the need for transposition.`,
  },
  iso27001: {
    pt: `ISO/IEC 27001:2022 — Resumo Detalhado

1. INTRODUÇÃO E OBJETIVO
A ISO/IEC 27001:2022 é a norma internacional para Sistemas de Gestão de Segurança da Informação (SGSI). Publicada pela ISO e IEC, esta versão substitui a ISO 27001:2013. Define os requisitos para estabelecer, implementar, manter e melhorar continuamente um SGSI. O objetivo é proteger a confidencialidade, integridade e disponibilidade da informação através de um processo de gestão de risco.

2. CONTEXTO DA ORGANIZAÇÃO
A organização deve determinar: questões externas e internas relevantes para o SGSI; as necessidades e expectativas das partes interessadas; o âmbito do SGSI considerando interfaces e dependências; e estabelecer, implementar, manter e melhorar continuamente o SGSI. A definição do âmbito deve considerar o contexto organizacional, os requisitos das partes interessadas e as interfaces com atividades realizadas por outras organizações.

3. LIDERANÇA
A gestão de topo deve demonstrar liderança e compromisso: assegurando que a política e os objetivos de segurança da informação são estabelecidos e compatíveis com a direção estratégica; assegurando a integração dos requisitos do SGSI nos processos da organização; assegurando a disponibilidade de recursos; comunicando a importância da gestão eficaz da segurança; garantindo que o SGSI atinge os resultados pretendidos; dirigindo e apoiando as pessoas; promovendo a melhoria contínua; e apoiando outros papéis de gestão relevantes.

4. PLANEAMENTO (PLAN)
A organização deve planear ações para endereçar riscos e oportunidades. O processo de avaliação de risco deve: estabelecer critérios de aceitação de risco e de avaliação; assegurar avaliações consistentes e válidas; identificar riscos para a confidencialidade, integridade e disponibilidade; analisar a probabilidade e impacto dos riscos; e avaliar e priorizar os riscos. O tratamento de risco deve: selecionar opções de tratamento adequadas; determinar os controlos necessários comparando com o Anexo A; produzir uma Declaração de Aplicabilidade (SoA); e formular um plano de tratamento de risco.

5. SUPORTE
A organização deve assegurar recursos adequados, competência das pessoas, consciencialização sobre a política e o SGSI, comunicação interna e externa, e informação documentada. A documentação deve ser controlada quanto à criação, atualização, distribuição, acesso, armazenamento, preservação e eliminação.

6. OPERAÇÃO (DO)
A organização deve planear, implementar e controlar os processos necessários. Deve realizar avaliações de risco em intervalos planeados ou quando ocorram mudanças significativas. Deve implementar o plano de tratamento de risco e reter informação documentada dos resultados.

7. AVALIAÇÃO DE DESEMPENHO (CHECK)
A organização deve monitorizar, medir, analisar e avaliar o desempenho do SGSI. Deve conduzir auditorias internas em intervalos planeados para verificar conformidade e eficácia. A gestão de topo deve rever o SGSI em intervalos planeados, considerando: estado das ações anteriores, alterações em questões externas e internas, feedback sobre o desempenho, resultados de auditorias e avaliações de risco, e oportunidades de melhoria.

8. MELHORIA (ACT)
A organização deve reagir a não conformidades com ações corretivas, avaliar a necessidade de ações para eliminar causas, e implementar melhorias contínuas à adequação e eficácia do SGSI.

9. ANEXO A — CONTROLOS DE SEGURANÇA
A versão 2022 reorganizou os controlos em 4 temas com 93 controlos (anteriormente 14 categorias e 114 controlos): Controlos Organizacionais (37 controlos) — políticas, responsabilidades, gestão de ativos, controlo de acessos, fornecedores, gestão de incidentes, continuidade, conformidade legal; Controlos de Pessoas (8 controlos) — seleção, termos de emprego, consciencialização, formação, processo disciplinar, teletrabalho; Controlos Físicos (14 controlos) — perímetros de segurança, áreas seguras, proteção de equipamento, mesa limpa, armazenamento; Controlos Tecnológicos (34 controlos) — gestão de endpoints, acessos privilegiados, restrição de acesso, código-fonte, autenticação segura, gestão de capacidade, proteção contra malware, vulnerabilidades técnicas, configuração, eliminação de informação, mascaramento de dados, prevenção de fugas de dados, monitorização, filtragem web, codificação segura.

10. CERTIFICAÇÃO E MANUTENÇÃO
A certificação ISO 27001 é obtida através de uma auditoria de certificação realizada por um organismo de certificação acreditado. O ciclo de certificação é de 3 anos, com auditorias de acompanhamento anuais e recertificação trienal. A transição da versão 2013 para 2022 devia ser concluída até 31 de outubro de 2025. A certificação demonstra compromisso com a segurança da informação perante clientes, parceiros e reguladores.`,
    en: `ISO/IEC 27001:2022 — Detailed Summary

1. INTRODUCTION AND OBJECTIVE
ISO/IEC 27001:2022 is the international standard for Information Security Management Systems (ISMS). Published by ISO and IEC, this version replaces ISO 27001:2013. It defines the requirements for establishing, implementing, maintaining and continually improving an ISMS. The objective is to protect the confidentiality, integrity and availability of information through a risk management process.

2. CONTEXT OF THE ORGANIZATION
The organization must determine: external and internal issues relevant to the ISMS; the needs and expectations of interested parties; the scope of the ISMS considering interfaces and dependencies; and establish, implement, maintain and continually improve the ISMS. Scope definition must consider the organizational context, stakeholder requirements and interfaces with activities performed by other organizations.

3. LEADERSHIP
Top management must demonstrate leadership and commitment: ensuring information security policy and objectives are established and compatible with strategic direction; ensuring integration of ISMS requirements into the organization's processes; ensuring availability of resources; communicating the importance of effective security management; ensuring the ISMS achieves its intended outcomes; directing and supporting people; promoting continual improvement; and supporting other relevant management roles.

4. PLANNING (PLAN)
The organization must plan actions to address risks and opportunities. The risk assessment process must: establish risk acceptance and assessment criteria; ensure consistent and valid assessments; identify risks to confidentiality, integrity and availability; analyse the likelihood and impact of risks; and evaluate and prioritize risks. Risk treatment must: select appropriate treatment options; determine the necessary controls comparing with Annex A; produce a Statement of Applicability (SoA); and formulate a risk treatment plan.

5. SUPPORT
The organization must ensure adequate resources, competence of people, awareness of the policy and ISMS, internal and external communication, and documented information. Documentation must be controlled regarding creation, update, distribution, access, storage, preservation and disposal.

6. OPERATION (DO)
The organization must plan, implement and control the necessary processes. It must perform risk assessments at planned intervals or when significant changes occur. It must implement the risk treatment plan and retain documented information of results.

7. PERFORMANCE EVALUATION (CHECK)
The organization must monitor, measure, analyse and evaluate ISMS performance. It must conduct internal audits at planned intervals to verify conformity and effectiveness. Top management must review the ISMS at planned intervals, considering: status of previous actions, changes in external and internal issues, feedback on performance, results of audits and risk assessments, and opportunities for improvement.

8. IMPROVEMENT (ACT)
The organization must react to nonconformities with corrective actions, evaluate the need for actions to eliminate causes, and implement continual improvements to the suitability and effectiveness of the ISMS.

9. ANNEX A — SECURITY CONTROLS
The 2022 version reorganized controls into 4 themes with 93 controls (previously 14 categories and 114 controls): Organizational Controls (37 controls) — policies, responsibilities, asset management, access control, suppliers, incident management, continuity, legal compliance; People Controls (8 controls) — screening, terms of employment, awareness, training, disciplinary process, remote working; Physical Controls (14 controls) — security perimeters, secure areas, equipment protection, clear desk, storage; Technological Controls (34 controls) — endpoint management, privileged access, access restriction, source code, secure authentication, capacity management, malware protection, technical vulnerabilities, configuration, information deletion, data masking, data leakage prevention, monitoring, web filtering, secure coding.

10. CERTIFICATION AND MAINTENANCE
ISO 27001 certification is obtained through a certification audit performed by an accredited certification body. The certification cycle is 3 years, with annual surveillance audits and triennial recertification. Transition from the 2013 to 2022 version should have been completed by 31 October 2025. Certification demonstrates commitment to information security to customers, partners and regulators.`,
  },
  rgpd: {
    pt: `RGPD — Regulamento (UE) 2016/679 — Resumo Detalhado

1. INTRODUÇÃO E CONTEXTO
O Regulamento Geral sobre a Proteção de Dados (RGPD) foi adotado em 27 de abril de 2016 e é aplicável desde 25 de maio de 2018. É diretamente aplicável em todos os Estados-Membros da UE. Estabelece regras relativas à proteção das pessoas singulares no que diz respeito ao tratamento de dados pessoais e à livre circulação desses dados. Substituiu a Diretiva 95/46/CE, harmonizando as regras de proteção de dados em toda a UE.

2. PRINCÍPIOS DO TRATAMENTO DE DADOS
O RGPD consagra sete princípios fundamentais: Licitude, lealdade e transparência — os dados devem ser tratados de forma lícita, leal e transparente; Limitação das finalidades — recolhidos para finalidades determinadas, explícitas e legítimas; Minimização dos dados — adequados, pertinentes e limitados ao necessário; Exatidão — exatos e atualizados; Limitação da conservação — conservados apenas durante o período necessário; Integridade e confidencialidade — tratados com segurança adequada; Responsabilidade — o responsável pelo tratamento é responsável e deve demonstrar conformidade.

3. BASES LEGAIS PARA O TRATAMENTO
O tratamento de dados pessoais é lícito quando se baseia em pelo menos uma das seguintes bases: consentimento do titular dos dados; execução de um contrato; cumprimento de uma obrigação legal; proteção de interesses vitais; exercício de funções de interesse público ou autoridade pública; interesses legítimos do responsável pelo tratamento. O consentimento deve ser livre, específico, informado e inequívoco. Para dados sensíveis (categorias especiais), o tratamento é proibido exceto em circunstâncias específicas.

4. DIREITOS DOS TITULARES DOS DADOS
Os titulares dos dados têm direito a: Informação — ser informados sobre o tratamento dos seus dados; Acesso — obter confirmação e acesso aos dados tratados; Retificação — solicitar a correção de dados inexatos; Apagamento (direito ao esquecimento) — solicitar a eliminação dos dados em determinadas circunstâncias; Limitação do tratamento — restringir o tratamento em certas situações; Portabilidade — receber os dados num formato estruturado e de uso corrente; Oposição — opor-se ao tratamento, incluindo para fins de marketing direto; Decisões automatizadas — não ficar sujeito a decisões baseadas unicamente em tratamento automatizado, incluindo definição de perfis, que produzam efeitos jurídicos.

5. RESPONSÁVEL PELO TRATAMENTO E SUBCONTRATANTE
O responsável pelo tratamento determina as finalidades e os meios de tratamento. O subcontratante trata dados pessoais por conta do responsável. Ambos devem manter registos das atividades de tratamento. O contrato entre responsável e subcontratante deve especificar: objeto e duração do tratamento, natureza e finalidade, tipo de dados e categorias de titulares, obrigações e direitos do responsável. O subcontratante não pode recorrer a outro subcontratante sem autorização prévia.

6. ENCARREGADO DA PROTEÇÃO DE DADOS (DPO)
A designação de um DPO é obrigatória quando: o tratamento é efetuado por uma autoridade ou organismo público; as atividades principais consistem em operações de tratamento que exigem monitorização regular e sistemática em grande escala; as atividades principais consistem no tratamento em grande escala de categorias especiais de dados ou dados relativos a condenações penais. O DPO deve: informar e aconselhar sobre obrigações, monitorizar a conformidade, prestar aconselhamento sobre avaliações de impacto, cooperar com a autoridade de controlo e servir de ponto de contacto.

7. AVALIAÇÃO DE IMPACTO SOBRE A PROTEÇÃO DE DADOS (AIPD)
Uma AIPD é obrigatória quando o tratamento é suscetível de resultar num elevado risco para os direitos e liberdades das pessoas singulares, incluindo: avaliação sistemática e exaustiva de aspetos pessoais baseada em tratamento automatizado, incluindo definição de perfis; tratamento em grande escala de categorias especiais de dados; vigilância sistemática em grande escala de uma zona acessível ao público. A AIPD deve conter: descrição das operações de tratamento, avaliação da necessidade e proporcionalidade, avaliação dos riscos, e medidas previstas para fazer face aos riscos.

8. TRANSFERÊNCIAS INTERNACIONAIS DE DADOS
A transferência de dados pessoais para países terceiros ou organizações internacionais é permitida quando: a Comissão Europeia tenha adotado uma decisão de adequação; existam garantias adequadas (cláusulas contratuais-tipo, regras vinculativas para empresas, códigos de conduta, mecanismos de certificação); se apliquem derrogações específicas (consentimento explícito, execução de contrato, interesse público, direitos em processos judiciais, interesses vitais, registos públicos).

9. VIOLAÇÕES DE DADOS PESSOAIS
O responsável pelo tratamento deve notificar a autoridade de controlo de uma violação de dados pessoais no prazo de 72 horas após tomar conhecimento, exceto se a violação não for suscetível de resultar em risco para os direitos das pessoas. Se a violação for suscetível de resultar num elevado risco, os titulares dos dados devem ser informados sem demora injustificada. A notificação deve incluir: natureza da violação, categorias e número de titulares afetados, dados de contacto do DPO, consequências prováveis e medidas adotadas.

10. SANÇÕES E APLICAÇÃO
As coimas podem atingir: até 10 milhões de euros ou 2% do volume de negócios anual mundial total para infrações de natureza técnica e organizacional; até 20 milhões de euros ou 4% do volume de negócios anual mundial total para infrações dos princípios fundamentais, direitos dos titulares ou transferências internacionais. Cada Estado-Membro designa uma ou mais autoridades de controlo independentes. O Comité Europeu para a Proteção de Dados (CEPD) assegura a aplicação coerente do regulamento em toda a UE. Os titulares dos dados têm direito a apresentar reclamação a uma autoridade de controlo e a recurso judicial efetivo.`,
    en: `GDPR — Regulation (EU) 2016/679 — Detailed Summary

1. INTRODUCTION AND CONTEXT
The General Data Protection Regulation (GDPR) was adopted on 27 April 2016 and has been applicable since 25 May 2018. It is directly applicable in all EU Member States. It lays down rules relating to the protection of natural persons with regard to the processing of personal data and the free movement of such data. It replaced Directive 95/46/EC, harmonising data protection rules across the EU.

2. DATA PROCESSING PRINCIPLES
The GDPR establishes seven fundamental principles: Lawfulness, fairness and transparency — data must be processed lawfully, fairly and transparently; Purpose limitation — collected for specified, explicit and legitimate purposes; Data minimisation — adequate, relevant and limited to what is necessary; Accuracy — accurate and kept up to date; Storage limitation — kept only for the period necessary; Integrity and confidentiality — processed with appropriate security; Accountability — the controller is responsible and must demonstrate compliance.

3. LEGAL BASES FOR PROCESSING
Processing of personal data is lawful when based on at least one of the following: consent of the data subject; performance of a contract; compliance with a legal obligation; protection of vital interests; performance of a task carried out in the public interest or in the exercise of official authority; legitimate interests of the controller. Consent must be freely given, specific, informed and unambiguous. For sensitive data (special categories), processing is prohibited except in specific circumstances.

4. DATA SUBJECT RIGHTS
Data subjects have the right to: Information — be informed about the processing of their data; Access — obtain confirmation and access to processed data; Rectification — request correction of inaccurate data; Erasure (right to be forgotten) — request deletion of data in certain circumstances; Restriction of processing — restrict processing in certain situations; Portability — receive data in a structured, commonly used format; Objection — object to processing, including for direct marketing purposes; Automated decisions — not be subject to decisions based solely on automated processing, including profiling, which produce legal effects.

5. CONTROLLER AND PROCESSOR
The controller determines the purposes and means of processing. The processor processes personal data on behalf of the controller. Both must maintain records of processing activities. The contract between controller and processor must specify: subject matter and duration of processing, nature and purpose, type of data and categories of data subjects, obligations and rights of the controller. The processor may not engage another processor without prior authorisation.

6. DATA PROTECTION OFFICER (DPO)
Designation of a DPO is mandatory when: processing is carried out by a public authority or body; core activities consist of processing operations requiring regular and systematic monitoring on a large scale; core activities consist of large-scale processing of special categories of data or data relating to criminal convictions. The DPO must: inform and advise on obligations, monitor compliance, provide advice on data protection impact assessments, cooperate with the supervisory authority and serve as a point of contact.

7. DATA PROTECTION IMPACT ASSESSMENT (DPIA)
A DPIA is mandatory when processing is likely to result in a high risk to the rights and freedoms of natural persons, including: systematic and extensive evaluation of personal aspects based on automated processing, including profiling; large-scale processing of special categories of data; systematic monitoring on a large scale of a publicly accessible area. The DPIA must contain: description of processing operations, assessment of necessity and proportionality, assessment of risks, and measures envisaged to address risks.

8. INTERNATIONAL DATA TRANSFERS
Transfer of personal data to third countries or international organisations is permitted when: the European Commission has adopted an adequacy decision; appropriate safeguards exist (standard contractual clauses, binding corporate rules, codes of conduct, certification mechanisms); specific derogations apply (explicit consent, contract performance, public interest, rights in judicial proceedings, vital interests, public registers).

9. PERSONAL DATA BREACHES
The controller must notify the supervisory authority of a personal data breach within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to individuals' rights. If the breach is likely to result in a high risk, data subjects must be informed without undue delay. The notification must include: nature of the breach, categories and number of data subjects affected, DPO contact details, likely consequences and measures adopted.

10. PENALTIES AND ENFORCEMENT
Fines can reach: up to €10 million or 2% of total worldwide annual turnover for technical and organisational infringements; up to €20 million or 4% of total worldwide annual turnover for infringements of fundamental principles, data subject rights or international transfers. Each Member State designates one or more independent supervisory authorities. The European Data Protection Board (EDPB) ensures consistent application of the regulation across the EU. Data subjects have the right to lodge a complaint with a supervisory authority and to an effective judicial remedy.`,
  },
  nist: {
    pt: `NIST Cybersecurity Framework (CSF) 2.0 — Resumo Detalhado

1. INTRODUÇÃO E CONTEXTO
O NIST Cybersecurity Framework (CSF) 2.0 foi publicado em 26 de fevereiro de 2024 pelo National Institute of Standards and Technology (NIST) dos Estados Unidos. Substitui a versão 1.1 de 2018. É um quadro de referência voluntário que fornece orientações para gerir e reduzir riscos de cibersegurança. Embora desenvolvido nos EUA, é amplamente adotado internacionalmente como referência para programas de cibersegurança. A versão 2.0 expande o âmbito para todas as organizações, não apenas infraestruturas críticas.

2. ESTRUTURA DO FRAMEWORK — 6 FUNÇÕES PRINCIPAIS
O CSF 2.0 organiza-se em torno de 6 funções: GOVERN (GV) — nova na v2.0, estabelece e monitoriza a estratégia, expectativas e políticas de gestão de risco de cibersegurança da organização; IDENTIFY (ID) — compreensão dos riscos de cibersegurança atuais para a organização; PROTECT (PR) — utilização de salvaguardas para gerir os riscos de cibersegurança; DETECT (DE) — identificação e análise de possíveis ataques e compromissos de cibersegurança; RESPOND (RS) — ações relativamente a um incidente de cibersegurança detetado; RECOVER (RC) — restauração dos ativos e operações afetados por um incidente de cibersegurança.

3. FUNÇÃO GOVERN (GV) — NOVA
A função Govern é transversal e informa como as outras cinco funções são implementadas. Inclui: Contexto Organizacional (GV.OC) — compreender o contexto da organização para decisões de gestão de risco; Estratégia de Gestão de Risco (GV.RM) — estabelecer prioridades, restrições, tolerância ao risco e apetite; Papéis, Responsabilidades e Autoridades (GV.RR) — definir e comunicar papéis de cibersegurança; Política (GV.PO) — estabelecer, comunicar e aplicar políticas; Supervisão (GV.OV) — utilizar resultados de atividades de gestão de risco para informar e ajustar a estratégia; Gestão de Risco da Cadeia de Fornecimento de Cibersegurança (GV.SC) — gestão de risco de fornecedores e parceiros.

4. FUNÇÃO IDENTIFY (ID)
Compreender os ativos, fornecedores e riscos de cibersegurança: Gestão de Ativos (ID.AM) — inventário e gestão de ativos de hardware, software e dados; Avaliação de Risco (ID.RA) — identificar, analisar e priorizar riscos; Melhoria (ID.IM) — identificar melhorias nos processos de gestão de risco.

5. FUNÇÃO PROTECT (PR)
Implementar salvaguardas adequadas: Gestão de Identidade, Autenticação e Controlo de Acessos (PR.AA); Consciencialização e Formação (PR.AT); Segurança dos Dados (PR.DS); Segurança da Plataforma (PR.PS) — hardware, software e serviços são geridos de forma consistente; Resiliência da Infraestrutura Tecnológica (PR.IR).

6. FUNÇÃO DETECT (DE)
Monitorização e análise contínuas: Monitorização Contínua (DE.CM) — monitorizar ativos para identificar anomalias e indicadores de compromisso; Análise de Eventos Adversos (DE.AE) — analisar anomalias e eventos para caracterizar e detetar incidentes.

7. FUNÇÃO RESPOND (RS)
Resposta a incidentes de cibersegurança: Gestão de Incidentes (RS.MA) — gerir e responder a incidentes; Análise de Incidentes (RS.AN) — investigar para apoiar a resposta e recuperação; Comunicação e Reporte de Incidentes (RS.CO) — coordenar atividades de resposta com stakeholders internos e externos; Mitigação de Incidentes (RS.MI) — realizar atividades para prevenir a expansão e mitigar efeitos.

8. FUNÇÃO RECOVER (RC)
Restauração após incidentes: Execução do Plano de Recuperação (RC.RP) — executar atividades de restauração para assegurar a disponibilidade dos sistemas e serviços; Comunicação de Recuperação (RC.CO) — coordenar atividades de restauração e comunicar com as partes afetadas.

9. PERFIS ORGANIZACIONAIS E TIERS
Os Perfis Organizacionais descrevem a postura de cibersegurança atual e desejada da organização, permitindo identificar lacunas e priorizar ações. Os Tiers de Implementação (1 — Partial, 2 — Risk Informed, 3 — Repeatable, 4 — Adaptive) descrevem o grau de sofisticação da gestão de risco de cibersegurança, desde abordagens informais até abordagens ágeis e em constante melhoria. Os perfis de comunidade são adaptações do framework para setores ou comunidades específicas.

10. INTEGRAÇÃO E RECURSOS COMPLEMENTARES
O CSF 2.0 fornece Referências Informativas que mapeiam subcategorias para standards, guidelines e práticas existentes, incluindo ISO 27001, COBIT, CIS Controls, NIST SP 800-53 e outros. O NIST disponibiliza ferramentas complementares como o NIST CSF Reference Tool (navegação interativa) e exemplos de implementação para cada subcategoria. O framework é gratuito e disponível em nist.gov/cyberframework. É compatível com outros frameworks de gestão de risco, facilitando a integração com programas existentes de segurança, privacidade e gestão de risco empresarial.`,
    en: `NIST Cybersecurity Framework (CSF) 2.0 — Detailed Summary

1. INTRODUCTION AND CONTEXT
The NIST Cybersecurity Framework (CSF) 2.0 was published on 26 February 2024 by the National Institute of Standards and Technology (NIST) of the United States. It replaces version 1.1 from 2018. It is a voluntary reference framework that provides guidance for managing and reducing cybersecurity risks. Although developed in the USA, it is widely adopted internationally as a reference for cybersecurity programs. Version 2.0 expands the scope to all organizations, not just critical infrastructure.

2. FRAMEWORK STRUCTURE — 6 CORE FUNCTIONS
CSF 2.0 is organized around 6 functions: GOVERN (GV) — new in v2.0, establishes and monitors the organization's cybersecurity risk management strategy, expectations and policies; IDENTIFY (ID) — understanding current cybersecurity risks to the organization; PROTECT (PR) — using safeguards to manage cybersecurity risks; DETECT (DE) — identifying and analysing possible cybersecurity attacks and compromises; RESPOND (RS) — actions regarding a detected cybersecurity incident; RECOVER (RC) — restoring assets and operations affected by a cybersecurity incident.

3. GOVERN FUNCTION (GV) — NEW
The Govern function is cross-cutting and informs how the other five functions are implemented. It includes: Organizational Context (GV.OC) — understanding the organization's context for risk management decisions; Risk Management Strategy (GV.RM) — establishing priorities, constraints, risk tolerance and appetite; Roles, Responsibilities and Authorities (GV.RR) — defining and communicating cybersecurity roles; Policy (GV.PO) — establishing, communicating and enforcing policies; Oversight (GV.OV) — using results of risk management activities to inform and adjust strategy; Cybersecurity Supply Chain Risk Management (GV.SC) — managing supplier and partner risk.

4. IDENTIFY FUNCTION (ID)
Understanding assets, suppliers and cybersecurity risks: Asset Management (ID.AM) — inventory and management of hardware, software and data assets; Risk Assessment (ID.RA) — identifying, analysing and prioritising risks; Improvement (ID.IM) — identifying improvements in risk management processes.

5. PROTECT FUNCTION (PR)
Implementing appropriate safeguards: Identity Management, Authentication and Access Control (PR.AA); Awareness and Training (PR.AT); Data Security (PR.DS); Platform Security (PR.PS) — hardware, software and services are managed consistently; Technology Infrastructure Resilience (PR.IR).

6. DETECT FUNCTION (DE)
Continuous monitoring and analysis: Continuous Monitoring (DE.CM) — monitoring assets to identify anomalies and indicators of compromise; Adverse Event Analysis (DE.AE) — analysing anomalies and events to characterise and detect incidents.

7. RESPOND FUNCTION (RS)
Response to cybersecurity incidents: Incident Management (RS.MA) — managing and responding to incidents; Incident Analysis (RS.AN) — investigating to support response and recovery; Incident Reporting and Communication (RS.CO) — coordinating response activities with internal and external stakeholders; Incident Mitigation (RS.MI) — performing activities to prevent expansion and mitigate effects.

8. RECOVER FUNCTION (RC)
Restoration after incidents: Recovery Plan Execution (RC.RP) — executing restoration activities to ensure availability of systems and services; Recovery Communication (RC.CO) — coordinating restoration activities and communicating with affected parties.

9. ORGANIZATIONAL PROFILES AND TIERS
Organizational Profiles describe the organization's current and target cybersecurity posture, enabling gap identification and action prioritisation. Implementation Tiers (1 — Partial, 2 — Risk Informed, 3 — Repeatable, 4 — Adaptive) describe the degree of sophistication of cybersecurity risk management, from informal approaches to agile and continuously improving approaches. Community profiles are framework adaptations for specific sectors or communities.

10. INTEGRATION AND COMPLEMENTARY RESOURCES
CSF 2.0 provides Informative References that map subcategories to existing standards, guidelines and practices, including ISO 27001, COBIT, CIS Controls, NIST SP 800-53 and others. NIST provides complementary tools such as the NIST CSF Reference Tool (interactive navigation) and implementation examples for each subcategory. The framework is free and available at nist.gov/cyberframework. It is compatible with other risk management frameworks, facilitating integration with existing security, privacy and enterprise risk management programs.`,
  },
};

interface Props {
  legislationKey: string;
  title: string;
}

export function LegislationSummaryDialog({ legislationKey, title }: Props) {
  const { t } = useLang();
  const summary = summaries[legislationKey];
  if (!summary) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-md bg-primary/15 border border-primary/25 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/25 transition-colors">
          <FileText className="h-3.5 w-3.5" />
          {t("Resumo do Documento", "Document Summary")}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-mono">{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
          {t(summary.pt, summary.en)}
        </div>
      </DialogContent>
    </Dialog>
  );
}
