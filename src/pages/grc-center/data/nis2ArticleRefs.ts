/**
 * Per-article official references for the NIS 2 Lead Implementer study guide.
 * All articles get a default EUR-Lex anchor pointing to the article; selected
 * high-value articles get extra ENISA / Commission / national CSIRT references.
 */

export type ArticleRef = { labelPt: string; labelEn: string; url: string };

const EURLEX_BASE = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022L2555";

function eurlex(num: number): ArticleRef {
  return {
    labelPt: `EUR-Lex — Diretiva (UE) 2022/2555, Art. ${num}`,
    labelEn: `EUR-Lex — Directive (EU) 2022/2555, Art. ${num}`,
    url: `${EURLEX_BASE}#d1e${num}`,
  };
}

const EXTRA: Record<number, ArticleRef[]> = {
  6: [
    { labelPt: "ENISA — Glossário NIS 2", labelEn: "ENISA — NIS 2 glossary",
      url: "https://www.enisa.europa.eu/topics/nis-directive" },
  ],
  20: [
    { labelPt: "ENISA — Cybersecurity governance for management bodies",
      labelEn: "ENISA — Cybersecurity governance for management bodies",
      url: "https://www.enisa.europa.eu/publications/cybersecurity-management" },
  ],
  21: [
    { labelPt: "Reg. Execução (UE) 2024/2690 — medidas técnicas Art. 21",
      labelEn: "Implementing Reg. (EU) 2024/2690 — Art. 21 technical measures",
      url: "https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj" },
    { labelPt: "ISO/IEC 27001:2022 Annex A — mapping",
      labelEn: "ISO/IEC 27001:2022 Annex A — mapping",
      url: "https://www.iso.org/standard/27001" },
  ],
  22: [
    { labelPt: "NIS Cooperation Group — 5G toolbox",
      labelEn: "NIS Cooperation Group — 5G toolbox",
      url: "https://digital-strategy.ec.europa.eu/en/library/cybersecurity-5g-networks-eu-toolbox-risk-mitigating-measures" },
  ],
  23: [
    { labelPt: "ENISA — Reporting significant incidents under NIS 2",
      labelEn: "ENISA — Reporting significant incidents under NIS 2",
      url: "https://www.enisa.europa.eu/publications/reporting-significant-incidents-under-nis-2" },
    { labelPt: "CNCS — Notificação de incidentes",
      labelEn: "CNCS (PT) — Incident notification",
      url: "https://www.cncs.gov.pt/pt/notificacao-de-incidentes/" },
  ],
  26: [
    { labelPt: "COM — Guidance on main establishment",
      labelEn: "COM — Guidance on main establishment",
      url: "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive" },
  ],
  32: [
    { labelPt: "ENISA — Supervision of essential entities",
      labelEn: "ENISA — Supervision of essential entities",
      url: "https://www.enisa.europa.eu/topics/nis-directive" },
  ],
  34: [
    { labelPt: "COM — Sanctions regime FAQ",
      labelEn: "COM — Sanctions regime FAQ",
      url: "https://digital-strategy.ec.europa.eu/en/faqs/directive-measures-high-common-level-cybersecurity-across-union-nis2-directive-faqs" },
  ],
};

export function getArticleRefs(num: number): ArticleRef[] {
  return [eurlex(num), ...(EXTRA[num] ?? [])];
}
