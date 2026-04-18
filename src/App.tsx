import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AppLayout } from "@/components/AppLayout";
import { ErrorBoundary } from "@/shared/components";
import { Loader2 } from "lucide-react";
import HomePage from "./pages/HomePage";

/* Lazy-loaded route components for code splitting */
const LegislacaoPage = lazy(() => import("./pages/LegislacaoPage"));
const SIEMPage = lazy(() => import("./pages/SIEMPage"));
const ProgramacaoPage = lazy(() => import("./pages/ProgramacaoPage"));
const FerramentasPage = lazy(() => import("./pages/FerramentasPage"));
const KaliParrotPage = lazy(() => import("./pages/KaliParrotPage"));
const CursosPage = lazy(() => import("./pages/CursosPage"));
const RedesPage = lazy(() => import("./pages/RedesPage"));
const OSINTPage = lazy(() => import("./pages/OSINTPage"));
const GRCPage = lazy(() => import("./pages/GRCPage"));
const InstallPage = lazy(() => import("./pages/InstallPage"));
const KordelioPage = lazy(() => import("./pages/KordelioPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

/* Portfolio (Security Operations) */
const PortfolioIndex = lazy(() => import("./pages/portfolio/PortfolioIndex"));
const EdrWorkflowPage = lazy(() => import("./pages/portfolio/EdrWorkflowPage"));
const EdrThreatsPage = lazy(() => import("./pages/portfolio/EdrThreatsPage"));
const NetworkCliPage = lazy(() => import("./pages/portfolio/NetworkCliPage"));
const VlansSubnetsPage = lazy(() => import("./pages/portfolio/VlansSubnetsPage"));
const PortHardeningPage = lazy(() => import("./pages/portfolio/PortHardeningPage"));
const OsintDomainsPage = lazy(() => import("./pages/portfolio/OsintDomainsPage"));
const OsintMetadataPage = lazy(() => import("./pages/portfolio/OsintMetadataPage"));
const ArsenalPentestPage = lazy(() => import("./pages/portfolio/ArsenalPentestPage"));
const ArsenalLogsPage = lazy(() => import("./pages/portfolio/ArsenalLogsPage"));
const CveLabPage = lazy(() => import("./pages/portfolio/CveLabPage"));
const ThreatIntelPage = lazy(() => import("./pages/portfolio/ThreatIntelPage"));
const Iso27001Page = lazy(() => import("./pages/portfolio/grc/Iso27001Page"));
const NistPage = lazy(() => import("./pages/portfolio/grc/NistPage"));
const RiskRegisterPage = lazy(() => import("./pages/portfolio/grc/RiskRegisterPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

/** Route loading spinner */
function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="A carregar...">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <LanguageProvider>
          <BrowserRouter>
            <AppLayout>
              <Suspense fallback={<RouteLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/legislacao" element={<LegislacaoPage />} />
                  <Route path="/siem" element={<SIEMPage />} />
                  <Route path="/programacao" element={<ProgramacaoPage />} />
                  <Route path="/ferramentas" element={<FerramentasPage />} />
                  <Route path="/kali-parrot" element={<KaliParrotPage />} />
                  <Route path="/redes" element={<RedesPage />} />
                  <Route path="/cursos" element={<CursosPage />} />
                  <Route path="/osint" element={<OSINTPage />} />
                  <Route path="/grc" element={<GRCPage />} />
                  <Route path="/install" element={<InstallPage />} />
                  <Route path="/kordelio" element={<KordelioPage />} />
                  <Route path="/portfolio" element={<PortfolioIndex />} />
                  <Route path="/portfolio/edr/workflow" element={<EdrWorkflowPage />} />
                  <Route path="/portfolio/edr/threats" element={<EdrThreatsPage />} />
                  <Route path="/portfolio/network/cli" element={<NetworkCliPage />} />
                  <Route path="/portfolio/network/vlans" element={<VlansSubnetsPage />} />
                  <Route path="/portfolio/network/portsec" element={<PortHardeningPage />} />
                  <Route path="/portfolio/osint/domains" element={<OsintDomainsPage />} />
                  <Route path="/portfolio/osint/metadata" element={<OsintMetadataPage />} />
                  <Route path="/portfolio/arsenal/pentest" element={<ArsenalPentestPage />} />
                  <Route path="/portfolio/arsenal/logs" element={<ArsenalLogsPage />} />
                  <Route path="/portfolio/arsenal/cve-lab" element={<CveLabPage />} />
                  <Route path="/portfolio/recon/threat-intel" element={<ThreatIntelPage />} />
                  <Route path="/portfolio/grc/iso27001" element={<Iso27001Page />} />
                  <Route path="/portfolio/grc/nist" element={<NistPage />} />
                  <Route path="/portfolio/grc/risk-register" element={<RiskRegisterPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </AppLayout>
          </BrowserRouter>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
