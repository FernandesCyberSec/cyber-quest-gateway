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

/* Lazy-loaded route components for code splitting */
const HomePage = lazy(() => import("./pages/HomePage"));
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
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("./pages/ResetPasswordPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
    },
    mutations: {
      retry: 0,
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
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/reset-password" element={<ResetPasswordPage />} />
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
