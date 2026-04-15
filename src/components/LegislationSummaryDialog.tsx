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
As entidades devem notificar os incidentes significativos à CSIRT competente ou à autoridade competente. O regime de notificação prevê: alerta precoce em 24 horas após tomar conhecimento do incidente; notificação do incidente em 72 horas com avaliação inicial da gravidade e impacto; relatório intermédio a pedido da CSIRT; relatório final no prazo de um mês após a notificação, incluindo descrição detalhada, tipo de ameaça, medidas de atenuação aplicadas e impacto transfronteiriço.

6. SUPERVISÃO E EXECUÇÃO
As autoridades competentes dispõem de poderes de supervisão diferenciados. Para entidades essenciais: inspeções presenciais e remotas, auditorias de segurança regulares e ad hoc, análises de segurança baseadas em critérios objetivos e transparentes, pedidos de acesso a dados e documentos. Para entidades importantes: supervisão ex post quando há provas de incumprimento.

7. SANÇÕES
As coimas podem atingir: para entidades essenciais, pelo menos 10 milhões de euros ou 2% do volume de negócios anual mundial total, consoante o valor mais elevado; para entidades importantes, pelo menos 7 milhões de euros ou 1,4% do volume de negócios anual mundial total. Os Estados-Membros devem garantir que as coimas são efetivas, proporcionadas e dissuasivas.

8. COOPERAÇÃO EUROPEIA
A NIS2 reforça a cooperação entre Estados-Membros através do Grupo de Cooperação, da rede de CSIRT e da EU-CyCLONe (European Cyber Crises Liaison Organisation Network). Prevê revisões paritárias entre Estados-Membros, partilha voluntária de informações sobre ameaças cibernéticas, e um quadro de gestão de crises de cibersegurança em grande escala.

9. SEGURANÇA DA CADEIA DE FORNECIMENTO
As entidades devem ter em conta as vulnerabilidades específicas de cada fornecedor direto, a qualidade geral dos produtos e práticas de cibersegurança dos fornecedores, e os resultados de avaliações de risco coordenadas de cadeias de fornecimento críticas realizadas a nível da UE.

10. BASE DE DADOS DE VULNERABILIDADES
A ENISA deve desenvolver e manter uma base de dados europeia de vulnerabilidades, em cooperação com as CSIRT nacionais, permitindo a divulgação coordenada de vulnerabilidades e fornecendo informação fiável sobre vulnerabilidades em produtos e serviços TIC.

11. CSIRT NACIONAIS
Cada Estado-Membro deve designar uma ou mais CSIRT (Computer Security Incident Response Teams). As CSIRT são responsáveis por monitorizar e analisar ameaças cibernéticas, fornecer alertas precoces, responder a incidentes, realizar análises dinâmicas de riscos e incidentes, e participar na rede de CSIRT da UE. Devem dispor de recursos adequados e operar com autonomia.

12. ESTRATÉGIAS NACIONAIS DE CIBERSEGURANÇA
Os Estados-Membros devem adotar estratégias nacionais de cibersegurança que incluam objetivos estratégicos, recursos necessários, quadro de governação, políticas de cibersegurança da cadeia de fornecimento, gestão de vulnerabilidades, promoção do desenvolvimento de competências em cibersegurança, e planos de sensibilização.

13. AUTORIDADES COMPETENTES E PONTOS DE CONTACTO ÚNICOS
Cada Estado-Membro deve designar autoridades competentes para supervisionar a aplicação da diretiva e um ponto de contacto único para a cooperação transfronteiriça. As autoridades devem ter os poderes, recursos e independência necessários para desempenhar as suas funções eficazmente.

14. EU-CyCLONe — GESTÃO DE CRISES
A European Cyber Crises Liaison Organisation Network (EU-CyCLONe) apoia a gestão coordenada de incidentes e crises de cibersegurança em grande escala ao nível operacional. Assegura o intercâmbio regular de informação entre Estados-Membros e as instituições da UE, avalia consequências e impactos, e coordena a resposta.

15. REGISTO DE ENTIDADES
Os Estados-Membros devem manter um registo atualizado de entidades essenciais e importantes. As entidades devem fornecer informações como nome, endereço, setor, contactos e gamas de endereços IP. O registo deve ser revisto e atualizado regularmente.

16. CIBER-HIGIENE E FORMAÇÃO
As entidades abrangidas devem promover práticas de ciber-higiene como: gestão de atualizações e patches, configurações seguras, segmentação de rede, gestão de identidade e acessos, sensibilização dos utilizadores, e formação regular dos colaboradores em cibersegurança. Os membros da direção devem também receber formação específica.

17. DIVULGAÇÃO COORDENADA DE VULNERABILIDADES
A NIS2 estabelece um quadro de divulgação coordenada de vulnerabilidades a nível da UE. As CSIRT atuam como intermediários de confiança, facilitando a interação entre quem descobre vulnerabilidades e os fabricantes ou prestadores de serviços. A ENISA coordena o processo a nível europeu.

18. SETORES DE ELEVADA CRITICIDADE — DETALHES
Os setores de elevada criticidade (Anexo I) incluem: Energia (eletricidade, petróleo, gás, hidrogénio, aquecimento e arrefecimento urbano); Transportes (aéreo, ferroviário, marítimo, rodoviário); Banca; Infraestruturas dos mercados financeiros; Saúde; Água potável; Águas residuais; Infraestruturas digitais; Gestão de serviços TIC (B2B); Administração pública; Espaço.

19. OUTROS SETORES CRÍTICOS — DETALHES
Os outros setores críticos (Anexo II) incluem: Serviços postais e de estafeta; Gestão de resíduos; Fabrico, produção e distribuição de produtos químicos; Produção, transformação e distribuição de produtos alimentares; Indústria transformadora (dispositivos médicos, produtos informáticos, eletrónicos e óticos, equipamento elétrico, maquinaria e equipamento, veículos a motor, outro equipamento de transporte); Fornecedores de serviços digitais (mercados em linha, motores de pesquisa, plataformas de redes sociais); Investigação.

20. RELAÇÃO COM OUTRAS LEGISLAÇÕES
A NIS2 articula-se com outras legislações da UE, incluindo o RGPD, o DORA (para o setor financeiro), o Cyber Resilience Act (CRA) para produtos com elementos digitais, e o regulamento sobre identificação eletrónica (eIDAS). Quando legislação setorial específica impõe requisitos de cibersegurança pelo menos equivalentes, esses prevalecem. A diretiva também prevê a revisão periódica pela Comissão Europeia.`,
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
Entities must notify significant incidents to the competent CSIRT or competent authority. The notification regime provides for: early warning within 24 hours of becoming aware of the incident; incident notification within 72 hours with initial assessment of severity and impact; interim report at the request of the CSIRT; final report within one month of the notification, including detailed description, type of threat, mitigation measures applied and cross-border impact.

6. SUPERVISION AND ENFORCEMENT
Competent authorities have differentiated supervisory powers. For essential entities: on-site and remote inspections, regular and ad hoc security audits, security analyses based on objective and transparent criteria, requests for access to data and documents. For important entities: ex post supervision when there is evidence of non-compliance.

7. PENALTIES
Fines can reach: for essential entities, at least €10 million or 2% of total worldwide annual turnover, whichever is higher; for important entities, at least €7 million or 1.4% of total worldwide annual turnover. Member States must ensure that fines are effective, proportionate and dissuasive.

8. EUROPEAN COOPERATION
NIS2 strengthens cooperation between Member States through the Cooperation Group, the CSIRT network and EU-CyCLONe (European Cyber Crises Liaison Organisation Network). It provides for peer reviews between Member States, voluntary sharing of information on cyber threats, and a framework for managing large-scale cybersecurity crises.

9. SUPPLY CHAIN SECURITY
Entities must take into account the specific vulnerabilities of each direct supplier, the overall quality of products and cybersecurity practices of suppliers, and the results of coordinated risk assessments of critical supply chains carried out at EU level.

10. VULNERABILITY DATABASE
ENISA must develop and maintain a European vulnerability database, in cooperation with national CSIRTs, enabling coordinated vulnerability disclosure and providing reliable information on vulnerabilities in ICT products and services.

11. NATIONAL CSIRTs
Each Member State must designate one or more CSIRTs (Computer Security Incident Response Teams). CSIRTs are responsible for monitoring and analysing cyber threats, providing early warnings, responding to incidents, conducting dynamic risk and incident analyses, and participating in the EU CSIRT network. They must have adequate resources and operate autonomously.

12. NATIONAL CYBERSECURITY STRATEGIES
Member States must adopt national cybersecurity strategies that include strategic objectives, necessary resources, governance frameworks, supply chain cybersecurity policies, vulnerability management, promotion of cybersecurity skills development, and awareness plans.

13. COMPETENT AUTHORITIES AND SINGLE POINTS OF CONTACT
Each Member State must designate competent authorities to oversee the implementation of the directive and a single point of contact for cross-border cooperation. Authorities must have the necessary powers, resources and independence to perform their functions effectively.

14. EU-CyCLONe — CRISIS MANAGEMENT
The European Cyber Crises Liaison Organisation Network (EU-CyCLONe) supports the coordinated management of large-scale cybersecurity incidents and crises at the operational level. It ensures regular information exchange between Member States and EU institutions, assesses consequences and impacts, and coordinates the response.

15. ENTITY REGISTRY
Member States must maintain an updated registry of essential and important entities. Entities must provide information such as name, address, sector, contacts and IP address ranges. The registry must be regularly reviewed and updated.

16. CYBER HYGIENE AND TRAINING
Covered entities must promote cyber hygiene practices such as: update and patch management, secure configurations, network segmentation, identity and access management, user awareness, and regular cybersecurity training for employees. Management body members must also receive specific training.

17. COORDINATED VULNERABILITY DISCLOSURE
NIS2 establishes a coordinated vulnerability disclosure framework at EU level. CSIRTs act as trusted intermediaries, facilitating interaction between vulnerability discoverers and manufacturers or service providers. ENISA coordinates the process at the European level.

18. HIGHLY CRITICAL SECTORS — DETAILS
Highly critical sectors (Annex I) include: Energy (electricity, oil, gas, hydrogen, district heating and cooling); Transport (air, rail, maritime, road); Banking; Financial market infrastructures; Healthcare; Drinking water; Wastewater; Digital infrastructure; ICT service management (B2B); Public administration; Space.

19. OTHER CRITICAL SECTORS — DETAILS
Other critical sectors (Annex II) include: Postal and courier services; Waste management; Manufacture, production and distribution of chemicals; Production, processing and distribution of food; Manufacturing (medical devices, computer, electronic and optical products, electrical equipment, machinery and equipment, motor vehicles, other transport equipment); Digital service providers (online marketplaces, search engines, social networking platforms); Research.

20. RELATIONSHIP WITH OTHER LEGISLATION
NIS2 articulates with other EU legislation, including GDPR, DORA (for the financial sector), the Cyber Resilience Act (CRA) for products with digital elements, and the electronic identification regulation (eIDAS). When sector-specific legislation imposes cybersecurity requirements at least equivalent, those prevail. The directive also provides for periodic review by the European Commission.`,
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
As entidades devem definir, estabelecer e implementar um processo de gestão de incidentes relacionados com TIC. Devem classificar os incidentes com base em critérios como: número de clientes afetados, duração do incidente, dispersão geográfica, perdas de dados, criticidade dos serviços afetados, e impacto económico. Incidentes graves devem ser notificados à autoridade competente.

5. TESTES DE RESILIÊNCIA OPERACIONAL DIGITAL
As entidades devem estabelecer um programa de testes de resiliência operacional digital. Os testes básicos incluem: avaliações e análises de vulnerabilidades, análises de código-fonte aberto, avaliações de segurança de redes, análises de lacunas, revisões de segurança física, questionários e soluções de software de análise, revisões de código-fonte, testes baseados em cenários, testes de compatibilidade, testes de desempenho, testes end-to-end e testes de penetração.

6. TESTES AVANÇADOS DE PENETRAÇÃO (TLPT)
Testes avançados de penetração baseados em ameaças (TLPT — Threat-Led Penetration Testing) são obrigatórios para entidades significativas, devendo ser realizados pelo menos a cada três anos. Os TLPT devem simular ameaças reais e ser conduzidos por testadores qualificados. Devem abranger funções críticas e sistemas de produção. Os resultados devem ser validados pela autoridade competente.

7. GESTÃO DE RISCOS DE TERCEIROS TIC
As entidades devem gerir os riscos associados a prestadores terceiros de serviços TIC. Devem manter um registo de informação sobre todos os acordos contratuais com prestadores terceiros de serviços TIC. Os contratos devem incluir: descrição completa das funções e serviços, localização do tratamento de dados, disposições sobre acessibilidade e disponibilidade, obrigações de notificação e assistência em caso de incidente, direitos de acesso e auditoria, e estratégias de saída claras.

8. QUADRO DE SUPERVISÃO DE PRESTADORES TERCEIROS CRÍTICOS
As Autoridades Europeias de Supervisão (EBA, ESMA, EIOPA) podem designar prestadores terceiros de serviços TIC como críticos. Os prestadores críticos ficam sujeitos a um quadro de supervisão europeu com um supervisor principal. O supervisor principal pode: solicitar informação e documentação, realizar inspeções presenciais e remotas, emitir recomendações, e aplicar sanções pecuniárias periódicas em caso de incumprimento.

9. PARTILHA DE INFORMAÇÃO
O DORA incentiva a partilha de informações sobre ameaças cibernéticas e inteligência entre entidades financeiras. A partilha deve respeitar a proteção de dados pessoais, o segredo comercial e as regras de concorrência. As entidades podem notificar as autoridades competentes da sua participação em acordos de partilha de informação.

10. PROPORCIONALIDADE
O regulamento aplica o princípio da proporcionalidade, tendo em conta a dimensão, o perfil de risco e a natureza, escala e complexidade dos serviços das entidades financeiras. Microempresas e certas entidades têm requisitos simplificados.

11. QUADRO DE GOVERNAÇÃO INTERNA
As entidades financeiras devem estabelecer um quadro de governação interna para a gestão de riscos TIC com linhas claras de responsabilidade. O órgão de administração é responsável por definir, aprovar, supervisionar e ser responsável pela implementação do quadro de gestão de riscos TIC. Deve alocar orçamento suficiente para as necessidades de resiliência operacional digital.

12. POLÍTICAS DE CONTINUIDADE DAS ATIVIDADES TIC
As entidades devem dispor de uma política de continuidade das atividades TIC abrangente, que inclua: análise de impacto nas atividades (BIA), cenários de perturbação graves mas plausíveis, objetivos de tempo de recuperação (RTO) e de ponto de recuperação (RPO), e procedimentos de comunicação de crise. A política deve ser testada regularmente.

13. PROCEDIMENTOS DE BACKUP E RESTAURAÇÃO
As entidades devem implementar políticas e procedimentos de backup que assegurem a restauração dos dados e sistemas de TIC. Os backups devem ser realizados com frequência adequada, armazenados em localizações seguras e fisicamente separadas, e testados periodicamente para verificar a integridade e a capacidade de restauração.

14. APRENDIZAGEM E EVOLUÇÃO
Após incidentes significativos relacionados com TIC, as entidades devem realizar revisões pós-incidente para identificar causas raiz e melhorias necessárias. As lições aprendidas devem ser integradas no quadro de gestão de riscos TIC. As entidades devem monitorizar a evolução das ameaças cibernéticas e adaptar as suas defesas.

15. COMUNICAÇÃO E REPORTE
As entidades devem definir planos de comunicação para incidentes TIC, tanto internos como externos. Devem notificar clientes e contrapartes afetados por incidentes significativos. Devem reportar regularmente ao órgão de administração sobre o estado da resiliência operacional digital e o perfil de risco TIC.

16. NORMAS TÉCNICAS DE REGULAMENTAÇÃO (RTS)
As Autoridades Europeias de Supervisão desenvolveram normas técnicas de regulamentação (RTS) e normas técnicas de implementação (ITS) que detalham os requisitos do DORA. Estas incluem: critérios de classificação de incidentes, conteúdo dos relatórios de incidentes, requisitos do registo de informação sobre terceiros, e metodologia dos TLPT.

17. CONCENTRAÇÃO DE RISCOS TIC
As entidades devem avaliar os riscos de concentração TIC relacionados com a dependência de prestadores terceiros. Devem considerar a substituibilidade dos prestadores, os riscos de dependência excessiva de um único prestador, e garantir que existem alternativas viáveis para as funções críticas.

18. SUBCONTRATAÇÃO POR PRESTADORES TERCEIROS
Os prestadores terceiros de serviços TIC que subcontratam funções críticas devem obter autorização prévia da entidade financeira. A cadeia de subcontratação deve ser transparente e a entidade financeira deve manter supervisão adequada. As condições contratuais devem estender-se aos subcontratantes.

19. COOPERAÇÃO ENTRE AUTORIDADES DE SUPERVISÃO
O DORA estabelece mecanismos de cooperação entre autoridades de supervisão financeira e autoridades de cibersegurança. Prevê a partilha de informação entre o quadro de supervisão dos prestadores terceiros críticos e as autoridades nacionais competentes. As autoridades devem coordenar-se em situações de crise.

20. DISPOSIÇÕES TRANSITÓRIAS E APLICAÇÃO
As entidades financeiras e os prestadores terceiros de serviços TIC tiveram um período de adaptação até 17 de janeiro de 2025. O DORA é diretamente aplicável em todos os Estados-Membros sem necessidade de transposição. A Comissão Europeia deve rever o regulamento periodicamente. As sanções por incumprimento são definidas pelos Estados-Membros, devendo ser efetivas, proporcionadas e dissuasivas.`,
    en: `DORA — Regulation (EU) 2022/2554 — Detailed Summary

1. INTRODUCTION AND OBJECTIVE
DORA (Digital Operational Resilience Act) was published on 27 December 2022 and has been applicable since 17 January 2025. It establishes uniform requirements for the security of network and information systems of financial sector entities. The objective is to ensure the digital operational resilience of the European financial sector against ICT-related disruptions and threats.

2. SCOPE OF APPLICATION
The regulation applies to: credit institutions, payment institutions, electronic money institutions, investment firms, crypto-asset service providers, central securities depositories, central counterparties, trading venues, trade repositories, alternative investment fund managers and UCITS management companies, data reporting service providers, insurance and reinsurance undertakings, insurance intermediaries, occupational pension funds, credit rating agencies, benchmark administrators, crowdfunding service providers, securitisation repositories, and critical third-party ICT service providers.

3. ICT RISK MANAGEMENT
Financial entities must establish a robust ICT risk management framework that includes: ICT strategies, policies, procedures, protocols and tools necessary to adequately protect all information and ICT assets; mechanisms for identification, classification and documentation of all business functions, information assets and ICT assets; continuous monitoring and control of ICT system security and functioning; rapid detection of anomalous activities; ICT business continuity policy; comprehensive ICT recovery and restoration procedures.

4. ICT-RELATED INCIDENT MANAGEMENT
Entities must define, establish and implement an ICT-related incident management process. They must classify incidents based on criteria such as: number of clients affected, incident duration, geographical spread, data losses, criticality of affected services, and economic impact. Major incidents must be reported to the competent authority.

5. DIGITAL OPERATIONAL RESILIENCE TESTING
Entities must establish a digital operational resilience testing programme. Basic tests include: vulnerability assessments and scans, open source analysis, network security assessments, gap analyses, physical security reviews, questionnaires and scanning software solutions, source code reviews, scenario-based tests, compatibility tests, performance tests, end-to-end tests and penetration tests.

6. ADVANCED PENETRATION TESTING (TLPT)
Advanced Threat-Led Penetration Testing (TLPT) is mandatory for significant entities, to be carried out at least every three years. TLPTs must simulate real threats and be conducted by qualified testers. They must cover critical functions and production systems. Results must be validated by the competent authority.

7. THIRD-PARTY ICT RISK MANAGEMENT
Entities must manage risks associated with third-party ICT service providers. They must maintain a register of information on all contractual arrangements with third-party ICT service providers. Contracts must include: complete description of functions and services, data processing locations, accessibility and availability provisions, notification and assistance obligations in case of incidents, access and audit rights, and clear exit strategies.

8. OVERSIGHT FRAMEWORK FOR CRITICAL THIRD-PARTY PROVIDERS
European Supervisory Authorities (EBA, ESMA, EIOPA) may designate third-party ICT service providers as critical. Critical providers are subject to a European oversight framework with a lead overseer. The lead overseer may: request information and documentation, conduct on-site and remote inspections, issue recommendations, and impose periodic penalty payments for non-compliance.

9. INFORMATION SHARING
DORA encourages the sharing of cyber threat information and intelligence among financial entities. Sharing must respect personal data protection, trade secrets and competition rules. Entities may notify competent authorities of their participation in information sharing arrangements.

10. PROPORTIONALITY
The regulation applies the principle of proportionality, taking into account the size, risk profile and nature, scale and complexity of financial entities' services. Microenterprises and certain entities have simplified requirements.

11. INTERNAL GOVERNANCE FRAMEWORK
Financial entities must establish an internal governance framework for ICT risk management with clear lines of responsibility. The management body is responsible for defining, approving, overseeing and being accountable for the implementation of the ICT risk management framework. It must allocate sufficient budget for digital operational resilience needs.

12. ICT BUSINESS CONTINUITY POLICIES
Entities must have a comprehensive ICT business continuity policy that includes: business impact analysis (BIA), severe but plausible disruption scenarios, recovery time objectives (RTO) and recovery point objectives (RPO), and crisis communication procedures. The policy must be tested regularly.

13. BACKUP AND RESTORATION PROCEDURES
Entities must implement backup policies and procedures that ensure the restoration of ICT data and systems. Backups must be performed at adequate frequency, stored in secure and physically separated locations, and periodically tested to verify integrity and restoration capability.

14. LEARNING AND EVOLUTION
Following significant ICT-related incidents, entities must conduct post-incident reviews to identify root causes and necessary improvements. Lessons learned must be integrated into the ICT risk management framework. Entities must monitor the evolution of cyber threats and adapt their defences accordingly.

15. COMMUNICATION AND REPORTING
Entities must define communication plans for ICT incidents, both internal and external. They must notify affected clients and counterparties of significant incidents. They must regularly report to the management body on the state of digital operational resilience and the ICT risk profile.

16. REGULATORY TECHNICAL STANDARDS (RTS)
The European Supervisory Authorities have developed regulatory technical standards (RTS) and implementing technical standards (ITS) that detail DORA requirements. These include: incident classification criteria, incident report content, requirements for the register of information on third parties, and TLPT methodology.

17. ICT CONCENTRATION RISK
Entities must assess ICT concentration risks related to dependence on third-party providers. They must consider the substitutability of providers, the risks of excessive dependence on a single provider, and ensure that viable alternatives exist for critical functions.

18. SUBCONTRACTING BY THIRD-PARTY PROVIDERS
Third-party ICT service providers that subcontract critical functions must obtain prior authorisation from the financial entity. The subcontracting chain must be transparent and the financial entity must maintain adequate oversight. Contractual conditions must extend to subcontractors.

19. COOPERATION BETWEEN SUPERVISORY AUTHORITIES
DORA establishes cooperation mechanisms between financial supervisory authorities and cybersecurity authorities. It provides for information sharing between the oversight framework for critical third-party providers and national competent authorities. Authorities must coordinate in crisis situations.

20. TRANSITIONAL PROVISIONS AND APPLICATION
Financial entities and third-party ICT service providers had an adaptation period until 17 January 2025. DORA is directly applicable in all Member States without the need for transposition. The European Commission must review the regulation periodically. Penalties for non-compliance are defined by Member States and must be effective, proportionate and dissuasive.`,
  },
  iso27001: {
    pt: `ISO/IEC 27001:2022 — Resumo Detalhado

1. INTRODUÇÃO E OBJETIVO
A ISO/IEC 27001:2022 é a norma internacional para Sistemas de Gestão de Segurança da Informação (SGSI). Publicada pela ISO e IEC, esta versão substitui a ISO 27001:2013. Define os requisitos para estabelecer, implementar, manter e melhorar continuamente um SGSI. O objetivo é proteger a confidencialidade, integridade e disponibilidade da informação através de um processo de gestão de risco.

2. CONTEXTO DA ORGANIZAÇÃO
A organização deve determinar: questões externas e internas relevantes para o SGSI; as necessidades e expectativas das partes interessadas; o âmbito do SGSI considerando interfaces e dependências; e estabelecer, implementar, manter e melhorar continuamente o SGSI. A definição do âmbito deve considerar o contexto organizacional, os requisitos das partes interessadas e as interfaces com atividades realizadas por outras organizações.

3. LIDERANÇA
A gestão de topo deve demonstrar liderança e compromisso: assegurando que a política e os objetivos de segurança da informação são estabelecidos e compatíveis com a direção estratégica; assegurando a integração dos requisitos do SGSI nos processos da organização; assegurando a disponibilidade de recursos; comunicando a importância da gestão eficaz da segurança; garantindo que o SGSI atinge os resultados pretendidos.

4. POLÍTICA DE SEGURANÇA DA INFORMAÇÃO
A política de segurança da informação deve: ser adequada ao propósito da organização; incluir objetivos de segurança da informação ou fornecer o enquadramento para os definir; incluir o compromisso de satisfazer os requisitos aplicáveis; incluir o compromisso de melhoria contínua do SGSI; estar disponível como informação documentada; ser comunicada dentro da organização; e estar disponível para as partes interessadas conforme apropriado.

5. PLANEAMENTO (PLAN)
A organização deve planear ações para endereçar riscos e oportunidades. O processo de avaliação de risco deve: estabelecer critérios de aceitação de risco e de avaliação; assegurar avaliações consistentes e válidas; identificar riscos para a confidencialidade, integridade e disponibilidade; analisar a probabilidade e impacto dos riscos; e avaliar e priorizar os riscos. O tratamento de risco deve produzir uma Declaração de Aplicabilidade (SoA).

6. SUPORTE
A organização deve assegurar recursos adequados, competência das pessoas, consciencialização sobre a política e o SGSI, comunicação interna e externa, e informação documentada. A documentação deve ser controlada quanto à criação, atualização, distribuição, acesso, armazenamento, preservação e eliminação.

7. OPERAÇÃO (DO)
A organização deve planear, implementar e controlar os processos necessários. Deve realizar avaliações de risco em intervalos planeados ou quando ocorram mudanças significativas. Deve implementar o plano de tratamento de risco e reter informação documentada dos resultados.

8. AVALIAÇÃO DE DESEMPENHO (CHECK)
A organização deve monitorizar, medir, analisar e avaliar o desempenho do SGSI. Deve conduzir auditorias internas em intervalos planeados para verificar conformidade e eficácia. A gestão de topo deve rever o SGSI em intervalos planeados, considerando o estado das ações anteriores, alterações, feedback e oportunidades de melhoria.

9. MELHORIA (ACT)
A organização deve reagir a não conformidades com ações corretivas, avaliar a necessidade de ações para eliminar causas, e implementar melhorias contínuas à adequação e eficácia do SGSI.

10. ANEXO A — CONTROLOS ORGANIZACIONAIS (37 CONTROLOS)
Incluem: políticas de segurança da informação, papéis e responsabilidades, segregação de funções, responsabilidades de gestão, contacto com autoridades e grupos de interesse especial, informação sobre ameaças, segurança na gestão de projetos, inventário de informação e ativos, utilização aceitável de informação, devolução de ativos, classificação da informação, rotulagem, transferência de informação, controlo de acessos, gestão de identidades, autenticação, direitos de acesso, segurança de fornecedores, e gestão de incidentes.

11. ANEXO A — CONTROLOS DE PESSOAS (8 CONTROLOS)
Incluem: verificação de antecedentes (screening), termos e condições de emprego, consciencialização e formação em segurança da informação, processo disciplinar, responsabilidades após término ou mudança de emprego, acordos de confidencialidade ou não divulgação, trabalho remoto, e reporte de eventos de segurança da informação.

12. ANEXO A — CONTROLOS FÍSICOS (14 CONTROLOS)
Incluem: perímetros de segurança física, entradas físicas, proteção de escritórios e instalações, monitorização de segurança física, proteção contra ameaças ambientais, trabalho em áreas seguras, mesa limpa e ecrã limpo, localização e proteção de equipamento, segurança de ativos fora das instalações, meios de armazenamento, utilitários de suporte, segurança de cablagem, manutenção de equipamento, e eliminação ou reutilização segura de equipamento.

13. ANEXO A — CONTROLOS TECNOLÓGICOS (34 CONTROLOS)
Incluem: dispositivos endpoint do utilizador, gestão de acessos privilegiados, restrição de acesso à informação, acesso ao código-fonte, autenticação segura, gestão de capacidade, proteção contra malware, gestão de vulnerabilidades técnicas, gestão de configuração, eliminação de informação, mascaramento de dados, prevenção de fugas de dados, backup de informação, redundância de instalações de processamento, registo de eventos (logging), atividades de monitorização, sincronização de relógios, uso de programas utilitários privilegiados, instalação de software em sistemas operacionais, segurança de redes, segurança de serviços de rede, segregação de redes, filtragem web, uso de criptografia, ciclo de vida de desenvolvimento seguro, requisitos de segurança de aplicações, arquitetura de sistemas seguros e princípios de engenharia, codificação segura, testes de segurança, gestão de mudanças, separação de ambientes, e proteção de redes e sistemas de informação.

14. DECLARAÇÃO DE APLICABILIDADE (SoA)
A Declaração de Aplicabilidade é um documento obrigatório que lista todos os controlos do Anexo A, justifica a inclusão ou exclusão de cada controlo, e indica o estado de implementação. É um dos documentos centrais auditados durante a certificação e deve ser mantida atualizada.

15. AVALIAÇÃO E TRATAMENTO DE RISCO — DETALHES
O processo de avaliação de risco deve identificar os riscos associados à perda de confidencialidade, integridade e disponibilidade. A organização deve selecionar opções de tratamento: mitigar (aplicar controlos), aceitar (dentro do apetite de risco), transferir (seguros, terceiros), ou evitar (eliminar a atividade). O plano de tratamento deve ser documentado e aprovado pelos responsáveis pelo risco.

16. AUDITORIA INTERNA — REQUISITOS
As auditorias internas devem ser conduzidas em intervalos planeados, cobrindo todos os processos do SGSI. Os auditores devem ser objetivos e imparciais (não auditam o seu próprio trabalho). Os resultados devem ser reportados à gestão e as não conformidades documentadas com ações corretivas acompanhadas até à resolução.

17. REVISÃO PELA GESTÃO
A gestão de topo deve rever o SGSI em intervalos regulares, considerando: estado das ações de revisões anteriores, mudanças em questões internas/externas, feedback sobre o desempenho de segurança (não conformidades, monitorização, auditorias, cumprimento de objetivos), feedback das partes interessadas, resultados de avaliações de risco, e oportunidades de melhoria. As saídas devem incluir decisões sobre oportunidades de melhoria e necessidades de recursos.

18. CERTIFICAÇÃO E CICLO DE AUDITORIA
A certificação ISO 27001 é obtida através de auditoria por um organismo acreditado. O processo inclui: Fase 1 (revisão documental e avaliação de prontidão) e Fase 2 (auditoria de certificação presencial). O ciclo é de 3 anos com auditorias de acompanhamento anuais (anos 1 e 2) e recertificação no ano 3. A transição da versão 2013 para 2022 devia ser concluída até 31 de outubro de 2025.

19. RELAÇÃO COM OUTRAS NORMAS
A ISO 27001 é complementada pela: ISO 27002 (guia de implementação de controlos), ISO 27003 (orientações para implementação do SGSI), ISO 27004 (monitorização e medição), ISO 27005 (gestão de risco de segurança da informação), ISO 27017 (segurança em cloud), ISO 27018 (proteção de dados pessoais em cloud), e ISO 27701 (gestão de privacidade). Alinha-se com a estrutura de alto nível (Annex SL) da ISO, facilitando a integração com ISO 9001, ISO 14001 e outras.

20. BENEFÍCIOS DA IMPLEMENTAÇÃO
A implementação de um SGSI certificado oferece: demonstração de compromisso com a segurança perante clientes e parceiros; conformidade com requisitos legais e regulamentares (RGPD, NIS2, DORA); redução de riscos e incidentes de segurança; melhoria da confiança dos stakeholders; vantagem competitiva em processos de contratação; estruturação e melhoria contínua dos processos de segurança; proteção de propriedade intelectual e informação sensível; e alinhamento com boas práticas internacionais reconhecidas.`,
    en: `ISO/IEC 27001:2022 — Detailed Summary

1. INTRODUCTION AND OBJECTIVE
ISO/IEC 27001:2022 is the international standard for Information Security Management Systems (ISMS). Published by ISO and IEC, this version replaces ISO 27001:2013. It defines the requirements for establishing, implementing, maintaining and continually improving an ISMS. The objective is to protect the confidentiality, integrity and availability of information through a risk management process.

2. CONTEXT OF THE ORGANIZATION
The organization must determine: external and internal issues relevant to the ISMS; the needs and expectations of interested parties; the scope of the ISMS considering interfaces and dependencies; and establish, implement, maintain and continually improve the ISMS. Scope definition must consider the organizational context, stakeholder requirements and interfaces with activities performed by other organizations.

3. LEADERSHIP
Top management must demonstrate leadership and commitment: ensuring information security policy and objectives are established and compatible with strategic direction; ensuring integration of ISMS requirements into the organization's processes; ensuring availability of resources; communicating the importance of effective security management; ensuring the ISMS achieves its intended outcomes.

4. INFORMATION SECURITY POLICY
The information security policy must: be appropriate to the purpose of the organization; include information security objectives or provide the framework for setting them; include a commitment to satisfy applicable requirements; include a commitment to continual improvement of the ISMS; be available as documented information; be communicated within the organization; and be available to interested parties as appropriate.

5. PLANNING (PLAN)
The organization must plan actions to address risks and opportunities. The risk assessment process must: establish risk acceptance and assessment criteria; ensure consistent and valid assessments; identify risks to confidentiality, integrity and availability; analyse the likelihood and impact of risks; and evaluate and prioritize risks. Risk treatment must produce a Statement of Applicability (SoA).

6. SUPPORT
The organization must ensure adequate resources, competence of people, awareness of the policy and ISMS, internal and external communication, and documented information. Documentation must be controlled regarding creation, update, distribution, access, storage, preservation and disposal.

7. OPERATION (DO)
The organization must plan, implement and control the necessary processes. It must perform risk assessments at planned intervals or when significant changes occur. It must implement the risk treatment plan and retain documented information of results.

8. PERFORMANCE EVALUATION (CHECK)
The organization must monitor, measure, analyse and evaluate ISMS performance. It must conduct internal audits at planned intervals to verify conformity and effectiveness. Top management must review the ISMS at planned intervals, considering status of previous actions, changes, feedback and opportunities for improvement.

9. IMPROVEMENT (ACT)
The organization must react to nonconformities with corrective actions, evaluate the need for actions to eliminate causes, and implement continual improvements to the suitability and effectiveness of the ISMS.

10. ANNEX A — ORGANIZATIONAL CONTROLS (37 CONTROLS)
Include: information security policies, roles and responsibilities, segregation of duties, management responsibilities, contact with authorities and special interest groups, threat intelligence, security in project management, inventory of information and assets, acceptable use of information, return of assets, information classification, labelling, information transfer, access control, identity management, authentication, access rights, supplier security, and incident management.

11. ANNEX A — PEOPLE CONTROLS (8 CONTROLS)
Include: screening, terms and conditions of employment, information security awareness and training, disciplinary process, responsibilities after termination or change of employment, confidentiality or non-disclosure agreements, remote working, and information security event reporting.

12. ANNEX A — PHYSICAL CONTROLS (14 CONTROLS)
Include: physical security perimeters, physical entry, securing offices and facilities, physical security monitoring, protecting against environmental threats, working in secure areas, clear desk and clear screen, equipment siting and protection, security of assets off-premises, storage media, supporting utilities, cabling security, equipment maintenance, and secure disposal or re-use of equipment.

13. ANNEX A — TECHNOLOGICAL CONTROLS (34 CONTROLS)
Include: user endpoint devices, privileged access management, information access restriction, access to source code, secure authentication, capacity management, protection against malware, management of technical vulnerabilities, configuration management, information deletion, data masking, data leakage prevention, information backup, redundancy of information processing facilities, logging, monitoring activities, clock synchronisation, use of privileged utility programmes, installation of software on operational systems, networks security, security of network services, segregation of networks, web filtering, use of cryptography, secure development life cycle, application security requirements, secure systems architecture and engineering principles, secure coding, security testing, change management, separation of environments, and information networks and systems protection.

14. STATEMENT OF APPLICABILITY (SoA)
The Statement of Applicability is a mandatory document that lists all Annex A controls, justifies the inclusion or exclusion of each control, and indicates the implementation status. It is one of the central documents audited during certification and must be kept up to date.

15. RISK ASSESSMENT AND TREATMENT — DETAILS
The risk assessment process must identify risks associated with the loss of confidentiality, integrity and availability. The organization must select treatment options: mitigate (apply controls), accept (within risk appetite), transfer (insurance, third parties), or avoid (eliminate the activity). The treatment plan must be documented and approved by risk owners.

16. INTERNAL AUDIT — REQUIREMENTS
Internal audits must be conducted at planned intervals, covering all ISMS processes. Auditors must be objective and impartial (they do not audit their own work). Results must be reported to management and nonconformities documented with corrective actions tracked to resolution.

17. MANAGEMENT REVIEW
Top management must review the ISMS at regular intervals, considering: status of actions from previous reviews, changes in internal/external issues, feedback on security performance (nonconformities, monitoring, audits, fulfilment of objectives), feedback from interested parties, results of risk assessments, and opportunities for improvement. Outputs must include decisions on improvement opportunities and resource needs.

18. CERTIFICATION AND AUDIT CYCLE
ISO 27001 certification is obtained through an audit by an accredited body. The process includes: Stage 1 (document review and readiness assessment) and Stage 2 (on-site certification audit). The cycle is 3 years with annual surveillance audits (years 1 and 2) and recertification in year 3. Transition from the 2013 to 2022 version should have been completed by 31 October 2025.

19. RELATIONSHIP WITH OTHER STANDARDS
ISO 27001 is complemented by: ISO 27002 (control implementation guide), ISO 27003 (ISMS implementation guidance), ISO 27004 (monitoring and measurement), ISO 27005 (information security risk management), ISO 27017 (cloud security), ISO 27018 (personal data protection in cloud), and ISO 27701 (privacy management). It aligns with the ISO high-level structure (Annex SL), facilitating integration with ISO 9001, ISO 14001 and others.

20. BENEFITS OF IMPLEMENTATION
Implementing a certified ISMS offers: demonstration of commitment to security for customers and partners; compliance with legal and regulatory requirements (GDPR, NIS2, DORA); reduction of security risks and incidents; improved stakeholder confidence; competitive advantage in procurement processes; structuring and continual improvement of security processes; protection of intellectual property and sensitive information; and alignment with internationally recognised best practices.`,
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
Os titulares dos dados têm direito a: Informação — ser informados sobre o tratamento dos seus dados; Acesso — obter confirmação e acesso aos dados tratados; Retificação — solicitar a correção de dados inexatos; Apagamento (direito ao esquecimento) — solicitar a eliminação dos dados em determinadas circunstâncias; Limitação do tratamento — restringir o tratamento em certas situações; Portabilidade — receber os dados num formato estruturado e de uso corrente; Oposição — opor-se ao tratamento, incluindo para fins de marketing direto; Decisões automatizadas — não ficar sujeito a decisões baseadas unicamente em tratamento automatizado.

5. RESPONSÁVEL PELO TRATAMENTO E SUBCONTRATANTE
O responsável pelo tratamento determina as finalidades e os meios de tratamento. O subcontratante trata dados pessoais por conta do responsável. Ambos devem manter registos das atividades de tratamento. O contrato entre responsável e subcontratante deve especificar: objeto e duração do tratamento, natureza e finalidade, tipo de dados e categorias de titulares, obrigações e direitos do responsável. O subcontratante não pode recorrer a outro subcontratante sem autorização prévia.

6. ENCARREGADO DA PROTEÇÃO DE DADOS (DPO)
A designação de um DPO é obrigatória quando: o tratamento é efetuado por uma autoridade ou organismo público; as atividades principais consistem em operações de tratamento que exigem monitorização regular e sistemática em grande escala; as atividades principais consistem no tratamento em grande escala de categorias especiais de dados ou dados relativos a condenações penais.

7. AVALIAÇÃO DE IMPACTO SOBRE A PROTEÇÃO DE DADOS (AIPD)
Uma AIPD é obrigatória quando o tratamento é suscetível de resultar num elevado risco para os direitos e liberdades das pessoas singulares. A AIPD deve conter: descrição das operações de tratamento, avaliação da necessidade e proporcionalidade, avaliação dos riscos, e medidas previstas para fazer face aos riscos. A autoridade de controlo deve ser consultada previamente quando o risco residual permanecer elevado.

8. TRANSFERÊNCIAS INTERNACIONAIS DE DADOS
A transferência de dados pessoais para países terceiros é permitida quando: a Comissão Europeia tenha adotado uma decisão de adequação; existam garantias adequadas (cláusulas contratuais-tipo, regras vinculativas para empresas, códigos de conduta, mecanismos de certificação); se apliquem derrogações específicas (consentimento explícito, execução de contrato, interesse público, direitos em processos judiciais, interesses vitais, registos públicos).

9. VIOLAÇÕES DE DADOS PESSOAIS
O responsável pelo tratamento deve notificar a autoridade de controlo de uma violação de dados pessoais no prazo de 72 horas após tomar conhecimento. Se a violação for suscetível de resultar num elevado risco, os titulares dos dados devem ser informados sem demora injustificada. A notificação deve incluir: natureza da violação, categorias e número de titulares afetados, dados de contacto do DPO, consequências prováveis e medidas adotadas.

10. SANÇÕES E COIMAS
As coimas podem atingir: até 10 milhões de euros ou 2% do volume de negócios anual mundial total para infrações de natureza técnica e organizacional; até 20 milhões de euros ou 4% do volume de negócios anual mundial total para infrações dos princípios fundamentais, direitos dos titulares ou transferências internacionais. As coimas devem ser efetivas, proporcionadas e dissuasivas.

11. CATEGORIAS ESPECIAIS DE DADOS
O tratamento de categorias especiais de dados (dados sensíveis) é proibido por defeito. Estas incluem: origem racial ou étnica, opiniões políticas, convicções religiosas ou filosóficas, filiação sindical, dados genéticos, dados biométricos, dados relativos à saúde, e dados relativos à vida sexual ou orientação sexual. O tratamento é permitido apenas em exceções específicas como consentimento explícito, obrigações laborais, proteção de interesses vitais, ou razões de interesse público substancial.

12. PROTEÇÃO DE DADOS DESDE A CONCEÇÃO E POR DEFEITO
O responsável pelo tratamento deve aplicar medidas técnicas e organizativas adequadas tanto no momento da definição dos meios de tratamento como no próprio tratamento (privacy by design). Deve igualmente aplicar medidas que assegurem que, por defeito, só sejam tratados os dados pessoais necessários para cada finalidade específica (privacy by default). Isto aplica-se à quantidade de dados, ao âmbito do tratamento, ao prazo de conservação e à acessibilidade.

13. REGISTOS DAS ATIVIDADES DE TRATAMENTO
Os responsáveis pelo tratamento e subcontratantes devem manter registos das atividades de tratamento. Estes registos devem incluir: nome e contactos do responsável, finalidades do tratamento, categorias de titulares e dados, categorias de destinatários, transferências para países terceiros, prazos de conservação, e descrição geral das medidas de segurança. A obrigação aplica-se a organizações com mais de 250 trabalhadores, ou quando o tratamento possa resultar em risco para os direitos dos titulares.

14. SEGURANÇA DO TRATAMENTO
O responsável e o subcontratante devem aplicar medidas técnicas e organizativas adequadas para garantir um nível de segurança adequado ao risco, incluindo: pseudonimização e cifragem de dados pessoais; capacidade de assegurar a confidencialidade, integridade, disponibilidade e resiliência permanentes dos sistemas; capacidade de restabelecer a disponibilidade dos dados em caso de incidente; e processos para testar, apreciar e avaliar regularmente a eficácia das medidas.

15. CÓDIGOS DE CONDUTA E CERTIFICAÇÃO
O RGPD incentiva a elaboração de códigos de conduta destinados a contribuir para a correta aplicação do regulamento em função das especificidades dos vários setores. Prevê também mecanismos de certificação, selos e marcas de proteção de dados para demonstrar conformidade. As autoridades de controlo e o CEPD incentivam a criação destes mecanismos.

16. AUTORIDADES DE CONTROLO
Cada Estado-Membro designa uma ou mais autoridades de controlo independentes responsáveis pela fiscalização do RGPD. As autoridades têm poderes de investigação (auditorias, acesso a dados), poderes corretivos (advertências, ordens, limitação de tratamento, coimas), e poderes de autorização e consultivos. Devem cooperar entre si e com o CEPD para garantir uma aplicação coerente.

17. MECANISMO DE BALCÃO ÚNICO
O mecanismo de balcão único (one-stop-shop) permite que uma entidade com tratamento transfronteiriço lide principalmente com a autoridade de controlo do seu estabelecimento principal. A autoridade principal coopera com as autoridades interessadas dos outros Estados-Membros. Em caso de desacordo, o CEPD emite uma decisão vinculativa.

18. COMITÉ EUROPEU PARA A PROTEÇÃO DE DADOS (CEPD)
O CEPD (European Data Protection Board — EDPB) é um organismo independente da UE que assegura a aplicação coerente do RGPD. Emite orientações, recomendações, pareceres e decisões vinculativas. É composto pelos diretores das autoridades de controlo de cada Estado-Membro e pela Autoridade Europeia para a Proteção de Dados (AEPD).

19. DIREITO A RECURSO E RESPONSABILIDADE
Os titulares dos dados têm direito a apresentar reclamação a uma autoridade de controlo e a recurso judicial efetivo contra decisões da autoridade ou do responsável pelo tratamento. Qualquer pessoa que tenha sofrido danos materiais ou imateriais devido a uma violação do regulamento tem direito a indemnização. A responsabilidade pode ser solidária quando existem vários responsáveis ou subcontratantes envolvidos.

20. ÂMBITO TERRITORIAL E APLICAÇÃO EXTRATERRITORIAL
O RGPD aplica-se ao tratamento de dados pessoais no contexto das atividades de um estabelecimento de um responsável ou subcontratante na UE, independentemente de o tratamento ocorrer ou não na UE. Aplica-se também a entidades fora da UE que: ofereçam bens ou serviços a titulares na UE (mesmo gratuitos); ou monitorizem o comportamento de titulares na UE. Estas entidades devem designar um representante na UE.`,
    en: `GDPR — Regulation (EU) 2016/679 — Detailed Summary

1. INTRODUCTION AND CONTEXT
The General Data Protection Regulation (GDPR) was adopted on 27 April 2016 and has been applicable since 25 May 2018. It is directly applicable in all EU Member States. It lays down rules relating to the protection of natural persons with regard to the processing of personal data and the free movement of such data. It replaced Directive 95/46/EC, harmonising data protection rules across the EU.

2. DATA PROCESSING PRINCIPLES
The GDPR establishes seven fundamental principles: Lawfulness, fairness and transparency — data must be processed lawfully, fairly and transparently; Purpose limitation — collected for specified, explicit and legitimate purposes; Data minimisation — adequate, relevant and limited to what is necessary; Accuracy — accurate and kept up to date; Storage limitation — kept only for the period necessary; Integrity and confidentiality — processed with appropriate security; Accountability — the controller is responsible and must demonstrate compliance.

3. LEGAL BASES FOR PROCESSING
Processing of personal data is lawful when based on at least one of the following: consent of the data subject; performance of a contract; compliance with a legal obligation; protection of vital interests; performance of a task carried out in the public interest or in the exercise of official authority; legitimate interests of the controller. Consent must be freely given, specific, informed and unambiguous. For sensitive data (special categories), processing is prohibited except in specific circumstances.

4. DATA SUBJECT RIGHTS
Data subjects have the right to: Information — be informed about the processing of their data; Access — obtain confirmation and access to processed data; Rectification — request correction of inaccurate data; Erasure (right to be forgotten) — request deletion of data in certain circumstances; Restriction of processing — restrict processing in certain situations; Portability — receive data in a structured, commonly used format; Objection — object to processing, including for direct marketing purposes; Automated decisions — not be subject to decisions based solely on automated processing.

5. CONTROLLER AND PROCESSOR
The controller determines the purposes and means of processing. The processor processes personal data on behalf of the controller. Both must maintain records of processing activities. The contract between controller and processor must specify: subject matter and duration of processing, nature and purpose, type of data and categories of data subjects, obligations and rights of the controller. The processor may not engage another processor without prior authorisation.

6. DATA PROTECTION OFFICER (DPO)
Designation of a DPO is mandatory when: processing is carried out by a public authority or body; core activities consist of processing operations requiring regular and systematic monitoring on a large scale; core activities consist of large-scale processing of special categories of data or data relating to criminal convictions.

7. DATA PROTECTION IMPACT ASSESSMENT (DPIA)
A DPIA is mandatory when processing is likely to result in a high risk to the rights and freedoms of natural persons. The DPIA must contain: description of processing operations, assessment of necessity and proportionality, assessment of risks, and measures envisaged to address risks. The supervisory authority must be consulted prior when the residual risk remains high.

8. INTERNATIONAL DATA TRANSFERS
Transfer of personal data to third countries is permitted when: the European Commission has adopted an adequacy decision; appropriate safeguards exist (standard contractual clauses, binding corporate rules, codes of conduct, certification mechanisms); specific derogations apply (explicit consent, contract performance, public interest, rights in judicial proceedings, vital interests, public registers).

9. PERSONAL DATA BREACHES
The controller must notify the supervisory authority of a personal data breach within 72 hours of becoming aware. If the breach is likely to result in a high risk, data subjects must be informed without undue delay. The notification must include: nature of the breach, categories and number of data subjects affected, DPO contact details, likely consequences and measures adopted.

10. PENALTIES AND FINES
Fines can reach: up to €10 million or 2% of total worldwide annual turnover for technical and organisational infringements; up to €20 million or 4% of total worldwide annual turnover for infringements of fundamental principles, data subject rights or international transfers. Fines must be effective, proportionate and dissuasive.

11. SPECIAL CATEGORIES OF DATA
Processing of special categories of data (sensitive data) is prohibited by default. These include: racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data, health data, and data concerning sex life or sexual orientation. Processing is permitted only under specific exceptions such as explicit consent, employment obligations, protection of vital interests, or reasons of substantial public interest.

12. DATA PROTECTION BY DESIGN AND BY DEFAULT
The controller must implement appropriate technical and organisational measures both at the time of determining the means of processing and at the time of processing itself (privacy by design). It must also implement measures to ensure that, by default, only personal data necessary for each specific purpose is processed (privacy by default). This applies to the amount of data, extent of processing, storage period and accessibility.

13. RECORDS OF PROCESSING ACTIVITIES
Controllers and processors must maintain records of processing activities. These records must include: name and contacts of the controller, purposes of processing, categories of data subjects and data, categories of recipients, transfers to third countries, storage periods, and a general description of security measures. The obligation applies to organisations with more than 250 employees, or when processing may result in a risk to data subjects' rights.

14. SECURITY OF PROCESSING
The controller and processor must implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including: pseudonymisation and encryption of personal data; ability to ensure ongoing confidentiality, integrity, availability and resilience of systems; ability to restore data availability in the event of an incident; and processes for regularly testing, assessing and evaluating the effectiveness of measures.

15. CODES OF CONDUCT AND CERTIFICATION
The GDPR encourages the drawing up of codes of conduct to contribute to the proper application of the regulation taking into account the specific features of various sectors. It also provides for certification mechanisms, seals and data protection marks to demonstrate compliance. Supervisory authorities and the EDPB encourage the creation of these mechanisms.

16. SUPERVISORY AUTHORITIES
Each Member State designates one or more independent supervisory authorities responsible for monitoring GDPR compliance. Authorities have investigative powers (audits, data access), corrective powers (warnings, orders, processing restrictions, fines), and authorisation and advisory powers. They must cooperate with each other and with the EDPB to ensure consistent application.

17. ONE-STOP-SHOP MECHANISM
The one-stop-shop mechanism allows an entity with cross-border processing to deal primarily with the supervisory authority of its main establishment. The lead authority cooperates with concerned authorities in other Member States. In case of disagreement, the EDPB issues a binding decision.

18. EUROPEAN DATA PROTECTION BOARD (EDPB)
The EDPB (European Data Protection Board) is an independent EU body that ensures consistent application of the GDPR. It issues guidelines, recommendations, opinions and binding decisions. It is composed of the heads of supervisory authorities of each Member State and the European Data Protection Supervisor (EDPS).

19. RIGHT TO REMEDY AND LIABILITY
Data subjects have the right to lodge a complaint with a supervisory authority and to an effective judicial remedy against decisions of the authority or the controller. Any person who has suffered material or non-material damage due to a violation of the regulation has the right to compensation. Liability may be joint and several when multiple controllers or processors are involved.

20. TERRITORIAL SCOPE AND EXTRATERRITORIAL APPLICATION
The GDPR applies to the processing of personal data in the context of the activities of an establishment of a controller or processor in the EU, regardless of whether processing takes place in the EU or not. It also applies to entities outside the EU that: offer goods or services to data subjects in the EU (even free of charge); or monitor the behaviour of data subjects in the EU. These entities must designate a representative in the EU.`,
  },
  nist: {
    pt: `NIST Cybersecurity Framework (CSF) 2.0 — Resumo Detalhado

1. INTRODUÇÃO E CONTEXTO
O NIST Cybersecurity Framework (CSF) 2.0 foi publicado em 26 de fevereiro de 2024 pelo National Institute of Standards and Technology (NIST) dos Estados Unidos. Substitui a versão 1.1 de 2018. É um quadro de referência voluntário que fornece orientações para gerir e reduzir riscos de cibersegurança. Embora desenvolvido nos EUA, é amplamente adotado internacionalmente como referência para programas de cibersegurança. A versão 2.0 expande o âmbito para todas as organizações, não apenas infraestruturas críticas.

2. ESTRUTURA DO FRAMEWORK — 6 FUNÇÕES PRINCIPAIS
O CSF 2.0 organiza-se em torno de 6 funções: GOVERN (GV) — nova na v2.0, estabelece e monitoriza a estratégia de gestão de risco de cibersegurança; IDENTIFY (ID) — compreensão dos riscos atuais; PROTECT (PR) — salvaguardas para gerir riscos; DETECT (DE) — identificação de ataques e compromissos; RESPOND (RS) — ações relativamente a incidentes detetados; RECOVER (RC) — restauração de ativos e operações após incidentes.

3. FUNÇÃO GOVERN (GV) — NOVA
A função Govern é transversal e informa como as outras cinco funções são implementadas. Inclui: Contexto Organizacional (GV.OC); Estratégia de Gestão de Risco (GV.RM); Papéis, Responsabilidades e Autoridades (GV.RR); Política (GV.PO); Supervisão (GV.OV); Gestão de Risco da Cadeia de Fornecimento de Cibersegurança (GV.SC).

4. CONTEXTO ORGANIZACIONAL (GV.OC)
As organizações devem compreender o seu contexto para tomar decisões informadas de gestão de risco. Isto inclui: missão, objetivos e stakeholders; dependências e ativos críticos; requisitos legais, regulamentares e contratuais; e o ambiente de ameaças. O contexto organizacional fundamenta todas as decisões de cibersegurança.

5. ESTRATÉGIA DE GESTÃO DE RISCO (GV.RM)
A organização deve estabelecer: prioridades organizacionais; restrições e recursos disponíveis; tolerância ao risco e apetite de risco; e a estratégia de gestão de risco. A estratégia deve ser comunicada e revista periodicamente. Deve alinhar-se com os objetivos de negócio e a missão organizacional.

6. FUNÇÃO IDENTIFY (ID)
Compreender os ativos, fornecedores e riscos de cibersegurança: Gestão de Ativos (ID.AM) — inventário e gestão de ativos de hardware, software e dados; Avaliação de Risco (ID.RA) — identificar, analisar e priorizar riscos; Melhoria (ID.IM) — identificar melhorias nos processos de gestão de risco. Inclui também a compreensão do ambiente empresarial e a posição da organização na cadeia de fornecimento.

7. FUNÇÃO PROTECT (PR)
Implementar salvaguardas adequadas: Gestão de Identidade, Autenticação e Controlo de Acessos (PR.AA); Consciencialização e Formação (PR.AT); Segurança dos Dados (PR.DS); Segurança da Plataforma (PR.PS) — hardware, software e serviços são geridos de forma consistente; Resiliência da Infraestrutura Tecnológica (PR.IR). Os controlos devem ser proporcionais ao risco identificado.

8. FUNÇÃO DETECT (DE)
Monitorização e análise contínuas: Monitorização Contínua (DE.CM) — monitorizar ativos para identificar anomalias e indicadores de compromisso; Análise de Eventos Adversos (DE.AE) — analisar anomalias e eventos para caracterizar e detetar incidentes. A deteção deve ser atempada para permitir resposta eficaz.

9. FUNÇÃO RESPOND (RS)
Resposta a incidentes de cibersegurança: Gestão de Incidentes (RS.MA) — gerir e responder a incidentes; Análise de Incidentes (RS.AN) — investigar para apoiar a resposta e recuperação; Comunicação e Reporte de Incidentes (RS.CO) — coordenar com stakeholders; Mitigação de Incidentes (RS.MI) — prevenir expansão e mitigar efeitos. Inclui contenção, erradicação e atividades pós-incidente.

10. FUNÇÃO RECOVER (RC)
Restauração após incidentes: Execução do Plano de Recuperação (RC.RP) — executar atividades de restauração; Comunicação de Recuperação (RC.CO) — coordenar atividades de restauração e comunicar com as partes afetadas. A recuperação deve ser atempada para minimizar o impacto nos serviços e na missão.

11. PERFIS ORGANIZACIONAIS
Os Perfis Organizacionais descrevem a postura de cibersegurança atual (Current Profile) e desejada (Target Profile) da organização. Permitem identificar lacunas entre a situação atual e os objetivos, priorizar ações de melhoria, e alocar recursos de forma eficaz. Os perfis devem ser personalizados para refletir os requisitos específicos da organização.

12. TIERS DE IMPLEMENTAÇÃO
Os Tiers de Implementação descrevem o grau de sofisticação da gestão de risco: Tier 1 (Partial) — abordagem ad hoc, consciência limitada; Tier 2 (Risk Informed) — práticas aprovadas pela gestão mas não formalizadas; Tier 3 (Repeatable) — políticas formais, atualizadas regularmente; Tier 4 (Adaptive) — abordagem ágil, melhoria contínua baseada em lições aprendidas e indicadores preditivos. Os tiers não representam níveis de maturidade obrigatórios.

13. PERFIS DE COMUNIDADE
Os perfis de comunidade são adaptações do CSF para setores, indústrias ou comunidades específicas. Fornecem orientação contextualizada e ajudam organizações do mesmo setor a adotar práticas consistentes. Exemplos incluem perfis para saúde, energia, infraestruturas de água, e governo. São desenvolvidos colaborativamente com stakeholders do setor.

14. CATEGORIAS E SUBCATEGORIAS
Cada função é dividida em categorias e subcategorias que fornecem resultados específicos de cibersegurança. O CSF 2.0 contém 6 funções, 22 categorias e 106 subcategorias. As subcategorias são resultados concretos que apoiam a consecução de cada categoria. Cada subcategoria pode ser mapeada para standards e práticas existentes.

15. REFERÊNCIAS INFORMATIVAS
O CSF 2.0 fornece Referências Informativas que mapeiam subcategorias para standards, guidelines e práticas existentes, incluindo: ISO 27001, ISO 27002, COBIT, CIS Controls, NIST SP 800-53, NIST SP 800-171, e outros. Estas referências ajudam as organizações a implementar os resultados do framework usando recursos existentes e a demonstrar conformidade com múltiplos requisitos.

16. GESTÃO DE RISCO DA CADEIA DE FORNECIMENTO (C-SCRM)
A subcategoria GV.SC aborda a gestão de risco da cadeia de fornecimento de cibersegurança. As organizações devem: identificar e priorizar fornecedores e parceiros; estabelecer requisitos de cibersegurança para fornecedores; integrar C-SCRM nos processos de aquisição; monitorizar o risco de fornecedores ao longo do relacionamento; e planear para contingências de fornecimento.

17. MELHORIA CONTÍNUA
O CSF 2.0 enfatiza a melhoria contínua como um resultado-chave do framework. A subcategoria ID.IM foca-se na identificação de melhorias a partir de avaliações, exercícios e incidentes. As organizações devem: avaliar regularmente a sua postura de cibersegurança; incorporar lições aprendidas; acompanhar métricas e indicadores; e ajustar o programa com base em mudanças no ambiente de ameaças.

18. FERRAMENTAS E RECURSOS COMPLEMENTARES
O NIST disponibiliza ferramentas complementares: NIST CSF Reference Tool (navegação interativa online), exemplos de implementação para cada subcategoria, guias de início rápido (Quick Start Guides) para diferentes tipos de organizações, e recursos de mapeamento entre o CSF e outros frameworks. Todos os recursos são gratuitos e estão disponíveis em nist.gov/cyberframework.

19. INTEGRAÇÃO COM OUTROS FRAMEWORKS
O CSF 2.0 foi concebido para ser compatível e complementar com outros frameworks de gestão de risco. Integra-se facilmente com: NIST Risk Management Framework (RMF), NIST Privacy Framework, ISO 27001/27002, COBIT, CIS Controls, e frameworks setoriais. A estrutura flexível permite que as organizações usem o CSF em conjunto com os frameworks que já adotam.

20. APLICAÇÃO GLOBAL E ADOÇÃO
Embora desenvolvido pelo NIST dos EUA, o CSF é amplamente adotado internacionalmente. É utilizado como referência por governos, reguladores e organizações em dezenas de países. O QNSC português é baseado no NIST CSF. A versão 2.0 foi desenvolvida com contributos da comunidade internacional. O framework é aplicável a organizações de qualquer dimensão, setor ou nível de maturidade de cibersegurança, tornando-o uma das referências mais universais disponíveis.`,
    en: `NIST Cybersecurity Framework (CSF) 2.0 — Detailed Summary

1. INTRODUCTION AND CONTEXT
The NIST Cybersecurity Framework (CSF) 2.0 was published on 26 February 2024 by the National Institute of Standards and Technology (NIST) of the United States. It replaces version 1.1 from 2018. It is a voluntary reference framework that provides guidance for managing and reducing cybersecurity risks. Although developed in the USA, it is widely adopted internationally as a reference for cybersecurity programs. Version 2.0 expands the scope to all organizations, not just critical infrastructure.

2. FRAMEWORK STRUCTURE — 6 CORE FUNCTIONS
CSF 2.0 is organized around 6 functions: GOVERN (GV) — new in v2.0, establishes and monitors the cybersecurity risk management strategy; IDENTIFY (ID) — understanding current risks; PROTECT (PR) — safeguards to manage risks; DETECT (DE) — identifying attacks and compromises; RESPOND (RS) — actions regarding detected incidents; RECOVER (RC) — restoring assets and operations after incidents.

3. GOVERN FUNCTION (GV) — NEW
The Govern function is cross-cutting and informs how the other five functions are implemented. It includes: Organizational Context (GV.OC); Risk Management Strategy (GV.RM); Roles, Responsibilities and Authorities (GV.RR); Policy (GV.PO); Oversight (GV.OV); Cybersecurity Supply Chain Risk Management (GV.SC).

4. ORGANIZATIONAL CONTEXT (GV.OC)
Organizations must understand their context to make informed risk management decisions. This includes: mission, objectives and stakeholders; dependencies and critical assets; legal, regulatory and contractual requirements; and the threat environment. Organizational context underpins all cybersecurity decisions.

5. RISK MANAGEMENT STRATEGY (GV.RM)
The organization must establish: organizational priorities; constraints and available resources; risk tolerance and risk appetite; and the risk management strategy. The strategy must be communicated and reviewed periodically. It must align with business objectives and the organizational mission.

6. IDENTIFY FUNCTION (ID)
Understanding assets, suppliers and cybersecurity risks: Asset Management (ID.AM) — inventory and management of hardware, software and data assets; Risk Assessment (ID.RA) — identifying, analysing and prioritising risks; Improvement (ID.IM) — identifying improvements in risk management processes. Also includes understanding the business environment and the organization's position in the supply chain.

7. PROTECT FUNCTION (PR)
Implementing appropriate safeguards: Identity Management, Authentication and Access Control (PR.AA); Awareness and Training (PR.AT); Data Security (PR.DS); Platform Security (PR.PS) — hardware, software and services are managed consistently; Technology Infrastructure Resilience (PR.IR). Controls should be proportional to identified risk.

8. DETECT FUNCTION (DE)
Continuous monitoring and analysis: Continuous Monitoring (DE.CM) — monitoring assets to identify anomalies and indicators of compromise; Adverse Event Analysis (DE.AE) — analysing anomalies and events to characterise and detect incidents. Detection must be timely to enable effective response.

9. RESPOND FUNCTION (RS)
Response to cybersecurity incidents: Incident Management (RS.MA) — managing and responding to incidents; Incident Analysis (RS.AN) — investigating to support response and recovery; Incident Reporting and Communication (RS.CO) — coordinating with stakeholders; Incident Mitigation (RS.MI) — preventing expansion and mitigating effects. Includes containment, eradication and post-incident activities.

10. RECOVER FUNCTION (RC)
Restoration after incidents: Recovery Plan Execution (RC.RP) — executing restoration activities; Recovery Communication (RC.CO) — coordinating restoration activities and communicating with affected parties. Recovery must be timely to minimise impact on services and mission.

11. ORGANIZATIONAL PROFILES
Organizational Profiles describe the organization's current (Current Profile) and target (Target Profile) cybersecurity posture. They enable gap identification between the current situation and objectives, prioritise improvement actions, and allocate resources effectively. Profiles should be customised to reflect the organization's specific requirements.

12. IMPLEMENTATION TIERS
Implementation Tiers describe the degree of sophistication of risk management: Tier 1 (Partial) — ad hoc approach, limited awareness; Tier 2 (Risk Informed) — management-approved practices but not formalised; Tier 3 (Repeatable) — formal policies, regularly updated; Tier 4 (Adaptive) — agile approach, continuous improvement based on lessons learned and predictive indicators. Tiers do not represent mandatory maturity levels.

13. COMMUNITY PROFILES
Community profiles are CSF adaptations for specific sectors, industries or communities. They provide contextualised guidance and help organizations in the same sector adopt consistent practices. Examples include profiles for healthcare, energy, water infrastructure, and government. They are developed collaboratively with sector stakeholders.

14. CATEGORIES AND SUBCATEGORIES
Each function is divided into categories and subcategories that provide specific cybersecurity outcomes. CSF 2.0 contains 6 functions, 22 categories and 106 subcategories. Subcategories are concrete outcomes that support the achievement of each category. Each subcategory can be mapped to existing standards and practices.

15. INFORMATIVE REFERENCES
CSF 2.0 provides Informative References that map subcategories to existing standards, guidelines and practices, including: ISO 27001, ISO 27002, COBIT, CIS Controls, NIST SP 800-53, NIST SP 800-171, and others. These references help organizations implement framework outcomes using existing resources and demonstrate compliance with multiple requirements.

16. SUPPLY CHAIN RISK MANAGEMENT (C-SCRM)
The GV.SC subcategory addresses cybersecurity supply chain risk management. Organizations must: identify and prioritise suppliers and partners; establish cybersecurity requirements for suppliers; integrate C-SCRM into procurement processes; monitor supplier risk throughout the relationship; and plan for supply contingencies.

17. CONTINUOUS IMPROVEMENT
CSF 2.0 emphasises continuous improvement as a key framework outcome. The ID.IM subcategory focuses on identifying improvements from assessments, exercises and incidents. Organizations must: regularly assess their cybersecurity posture; incorporate lessons learned; track metrics and indicators; and adjust the program based on changes in the threat environment.

18. COMPLEMENTARY TOOLS AND RESOURCES
NIST provides complementary tools: NIST CSF Reference Tool (interactive online navigation), implementation examples for each subcategory, Quick Start Guides for different types of organizations, and mapping resources between the CSF and other frameworks. All resources are free and available at nist.gov/cyberframework.

19. INTEGRATION WITH OTHER FRAMEWORKS
CSF 2.0 was designed to be compatible and complementary with other risk management frameworks. It integrates easily with: NIST Risk Management Framework (RMF), NIST Privacy Framework, ISO 27001/27002, COBIT, CIS Controls, and sector-specific frameworks. The flexible structure allows organizations to use the CSF alongside the frameworks they already adopt.

20. GLOBAL APPLICATION AND ADOPTION
Although developed by NIST in the USA, the CSF is widely adopted internationally. It is used as a reference by governments, regulators and organizations in dozens of countries. The Portuguese QNSC is based on the NIST CSF. Version 2.0 was developed with input from the international community. The framework is applicable to organizations of any size, sector or cybersecurity maturity level, making it one of the most universal references available.`,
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
