/**
 * Map of route → dynamic import factory for prefetching on hover/focus.
 * Calling the factory triggers the chunk download; React.lazy will reuse
 * the same promise once the user actually navigates.
 */
const PREFETCH: Record<string, () => Promise<unknown>> = {
  "/portfolio": () => import("@/pages/portfolio/PortfolioIndex"),
  "/grc-center": () => import("@/pages/grc-center/GrcCenterIndex"),
  "/osint-center": () => import("@/pages/osint-center/OsintCenterIndex"),
  "/reports": () => import("@/pages/reports/ReportsHubPage"),
  "/cursos": () => import("@/pages/CursosPage"),
  "/certificacoes": () => import("@/pages/CertificacoesPage"),
  "/ferramentas-gratuitas": () => import("@/pages/FerramentasGratuitasPage"),
  "/legislacao": () => import("@/pages/LegislacaoPage"),
  "/siem": () => import("@/pages/SIEMPage"),
  "/programacao": () => import("@/pages/ProgramacaoPage"),
  "/ferramentas": () => import("@/pages/FerramentasPage"),
  "/kali-parrot": () => import("@/pages/KaliParrotPage"),
  "/redes": () => import("@/pages/RedesPage"),
  "/osint": () => import("@/pages/OSINTPage"),
  "/grc": () => import("@/pages/GRCPage"),
  "/kordelio": () => import("@/pages/KordelioPage"),
  "/auth": () => import("@/pages/AuthPage"),
};

const prefetched = new Set<string>();

export function prefetchRoute(path: string): void {
  if (prefetched.has(path)) return;
  const factory = PREFETCH[path];
  if (!factory) return;
  prefetched.add(path);
  // Fire-and-forget; ignore failures (offline, etc.)
  factory().catch(() => prefetched.delete(path));
}
