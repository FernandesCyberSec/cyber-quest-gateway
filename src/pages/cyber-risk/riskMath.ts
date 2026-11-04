export type RiskLevel = "Baixo" | "Médio" | "Alto" | "Crítico";
export function riskScore(probability: number, impact: number): number {
  if (![probability, impact].every(n => Number.isInteger(n) && n >= 1 && n <= 5)) throw new Error("Probabilidade e impacto devem ser inteiros entre 1 e 5.");
  return probability * impact;
}
export function riskLevel(score: number): RiskLevel {
  if (!Array.from({length: 5}, (_, p) => Array.from({length: 5}, (_, i) => (p + 1) * (i + 1))).flat().includes(score)) throw new Error("Pontuação inválida na matriz 5×5.");
  return score <= 4 ? "Baixo" : score <= 9 ? "Médio" : score <= 16 ? "Alto" : "Crítico";
}
export function calculateAle(asset: number, exposurePercent: number, aro: number) {
  if (![asset, exposurePercent, aro].every(Number.isFinite) || asset < 0 || exposurePercent < 0 || exposurePercent > 100 || aro < 0) throw new Error("Usa valores finitos e não negativos; o fator de exposição deve estar entre 0 e 100%.");
  const sle = asset * (exposurePercent / 100);
  const ale = sle * aro;
  if (![sle, ale].every(Number.isFinite)) throw new Error("Valores demasiado elevados para calcular.");
  return { sle, ale };
}
export const riskActions: Record<RiskLevel, string> = {
  Baixo: "Monitorizar e aceitar apenas com aprovação do dono do risco, dentro do apetite definido.",
  Médio: "Planear controlos proporcionais e definir uma data de revisão.",
  Alto: "Priorizar o tratamento, atribuir recursos e acompanhar o risco residual.",
  Crítico: "Escalar à gestão e aplicar medidas urgentes; ponderar suspender a atividade exposta.",
};
export const riskClasses: Record<RiskLevel, string> = {
  Baixo: "bg-risk-low/15 text-risk-low border-risk-low/40",
  Médio: "bg-risk-medium/15 text-risk-medium border-risk-medium/40",
  Alto: "bg-risk-high/15 text-risk-high border-risk-high/40",
  Crítico: "bg-risk-critical/15 text-risk-critical border-risk-critical/40",
};
