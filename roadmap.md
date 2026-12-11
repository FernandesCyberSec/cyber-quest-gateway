# Roadmap

## Feito
- Calculadoras SLA (SOC, Phish, Patch, NIS2, CVSS) + explicações, quizzes, flashcards e testes.
- Módulos Wazuh, Windows Server, NIS2 Lead Implementer, portfólio/homelab.
- Hardening de segurança (RLS, roles, edge functions com JWT, histórico de scans, alertas).
- SEO: RouteMeta por rota, JSON-LD, robots.txt, llms.txt.
- hreflang PT-PT/EN com prefixo de URL `/en`, sitemap index + `sitemap-pt.xml` / `sitemap-en.xml`.
- Conteúdo de auditoria confirmado; 30 páginas de Risco, Continuidade e Auditoria abertas em PT/EN sem erros.
- Download PDF direto nos modelos de resiliência; relatório de risco descarregado e conteúdo confirmado em PT/EN (2 páginas).
- Quiz de Gestão de Risco concluído (8/8), progresso confirmado na página após recarregar; 11 testes de quiz/flashcards passam.
- Cyber Risk Assessment e Cyber Risk Management: conteúdo PT-PT, matriz 5×5, ALE, registo local com CSV, casos práticos, normas, quizzes e flashcards; integrados no menu, início, procura, cursos, quizzes e SEO.
- Ambos os quizzes concluídos no navegador (10/10) com progresso restaurado; CSV descarregado, entradas inválidas e temas/mobile verificados; 23 testes passam e build OK.

## Em aberto
- [x] 11/12/2026: versão GitHub v4.16 confirmada no site publicado e preview; sete capturas atuais de docs guardadas como assets e ampliação testada a 584×1189 sem overflow ou erros. README ainda identifica as capturas como v4.0; mantida esta ressalva. 31 testes passam.
- [x] CyberShield usa versão dinâmica do README e regras atuais do GitHub, revalidadas ao abrir/focar e a cada minuto; v4.16 e 44 regras confirmadas no navegador, atualização futura simulada e 31 testes aprovados.
- [x] CyberShield DFIR concluído: página pública, menu/início/pesquisa/ferramentas, regras e simulador, estudo, SEO e sitemap. Verificados no navegador: v4.16 e 44 regras atuais do GitHub, filtros e detalhes, alertas positivo/benigno, galeria por teclado, botão copiar, mobile sem overflow, quiz 10/10 e progresso restaurado; 31 testes passam.
- Google Search Console: ligar a conta Google ao projeto (Settings → integrações) para verificar
  o domínio e submeter os sitemaps. Não é possível fazer sem essa ligação.
- Migração para TanStack Start (SSR para previews sociais): operação dedicada — reescreve as
  265 rotas de `src/App.tsx` para `src/routes/`. Iniciar com "/" → "Migrate to TanStack Start".

## 2026-11-06 — novos separadores + reorganização risco
- [x] Separador Suricata (6 páginas, quiz/flashcards, checklist) à semelhança do Wazuh
- [x] Separador Kibana (6 páginas, quiz/flashcards, checklist) — conteúdo próprio (KQL, Lens, Spaces, alerting)
- [x] Cyber Risk Assessment/Management dentro do separador Gestão de Risco (nav + remover entradas duplicadas; rotas antigas redirecionam)
- [x] Rotas PT/EN, sidebar, ToolFinder, homepage, typecheck, testes (1020 passam), verificação no browser
- [x] Linha Suricata/Kibana/OpenVAS confirmada entre Kordelio e Wazuh/ZAP/Elastic no computador e telemóvel, sem overflow; 26 páginas PT/EN abertas; quizzes Suricata/Kibana concluídos (10/10), progresso e checklists restaurados após recarregar; 53 testes passam. Corrigidas referências copiadas no estudo e na checklist Suricata.

## 2026-12-11 — capturas do CyberShield substituídas
- [x] Oito capturas novas da consola (v5.2.0: sete separadores de triagem + diálogo Close case) enviadas para assets e ligadas à galeria; sete capturas antigas removidas do armazenamento.
- [x] Confirmado no navegador: 8 imagens carregadas, ampliação abre, telemóvel 390×844 sem overflow, sem erros de consola; 31 testes passam e build OK.
- [ ] Versão mostrada na página: o README do repositório ainda diz v4.16 e é dele que a página lê a versão, enquanto as capturas são da v5.2.0. À espera da decisão do autor entre manter o README ou passar a ler a última release do GitHub.
