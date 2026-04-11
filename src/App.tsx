import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AppLayout } from "@/components/AppLayout";
import HomePage from "./pages/HomePage";
import LegislacaoPage from "./pages/LegislacaoPage";
import SIEMPage from "./pages/SIEMPage";
import ProgramacaoPage from "./pages/ProgramacaoPage";
import FerramentasPage from "./pages/FerramentasPage";
import KaliParrotPage from "./pages/KaliParrotPage";
import CursosPage from "./pages/CursosPage";
import RedesPage from "./pages/RedesPage";
import OSINTPage from "./pages/OSINTPage";
import GRCPage from "./pages/GRCPage";
import InstallPage from "./pages/InstallPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter>
          <AppLayout>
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
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
