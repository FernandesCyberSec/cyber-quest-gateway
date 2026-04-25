import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AppLayout } from "@/components/AppLayout";
import { ErrorBoundary } from "@/shared/components";
import { RequireAuth } from "@/shared/components/RequireAuth";
import { Loader2 } from "lucide-react";
import HomePage from "./pages/HomePage";

/* Lazy-loaded route components for code splitting */
const LegislacaoPage = lazy(() => import("./pages/LegislacaoPage"));
const SIEMPage = lazy(() => import("./pages/SIEMPage"));
const ProgramacaoPage = lazy(() => import("./pages/ProgramacaoPage"));
const FerramentasPage = lazy(() => import("./pages/FerramentasPage"));
const KaliParrotPage = lazy(() => import("./pages/KaliParrotPage"));
const CursosPage = lazy(() => import("./pages/CursosPage"));
const CertificacoesPage = lazy(() => import("./pages/CertificacoesPage"));
const FerramentasGratuitasPage = lazy(() => import("./pages/FerramentasGratuitasPage"));
const RedesPage = lazy(() => import("./pages/RedesPage"));
const OSINTPage = lazy(() => import("./pages/OSINTPage"));
const GRCPage = lazy(() => import("./pages/GRCPage"));
const InstallPage = lazy(() => import("./pages/InstallPage"));
const KordelioPage = lazy(() => import("./pages/KordelioPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

/* Reports */
const ReportsHubPage = lazy(() => import("./pages/reports/ReportsHubPage"));
const ReportsStatsPage = lazy(() => import("./pages/reports/ReportsStatsPage"));
const RgpdDpiaReportPage = lazy(() => import("./pages/reports/RgpdDpiaReportPage"));
const Iso27001SoaReportPage = lazy(() => import("./pages/reports/Iso27001SoaReportPage"));
const Nis2IncidentReportPage = lazy(() => import("./pages/reports/Nis2IncidentReportPage"));
const BiaReportPage = lazy(() => import("./pages/reports/BiaReportPage"));
const IncidentResponseReportPage = lazy(() => import("./pages/reports/IncidentResponseReportPage"));
const VulnAssessmentReportPage = lazy(() => import("./pages/reports/VulnAssessmentReportPage"));
const ThreatHuntReportPage = lazy(() => import("./pages/reports/ThreatHuntReportPage"));
const PentestEngagementReportPage = lazy(() => import("./pages/reports/PentestEngagementReportPage"));
const Iso27001InternalAuditReportPage = lazy(() => import("./pages/reports/Iso27001InternalAuditReportPage"));
const Iso27001RiskAssessmentReportPage = lazy(() => import("./pages/reports/Iso27001RiskAssessmentReportPage"));
const Nis2RiskManagementReportPage = lazy(() => import("./pages/reports/Nis2RiskManagementReportPage"));
const NistCsfAssessmentReportPage = lazy(() => import("./pages/reports/NistCsfAssessmentReportPage"));
const InternalAuditReportPage = lazy(() => import("./pages/reports/InternalAuditReportPage"));
const CisControlsReportPage = lazy(() => import("./pages/reports/CisControlsReportPage"));
const Nis2SupplyChainReportPage = lazy(() => import("./pages/reports/Nis2SupplyChainReportPage"));
const Nis2BusinessContinuityReportPage = lazy(() => import("./pages/reports/Nis2BusinessContinuityReportPage"));
const Nist80053ReportPage = lazy(() => import("./pages/reports/Nist80053ReportPage"));
const Nist80061IrPlanReportPage = lazy(() => import("./pages/reports/Nist80061IrPlanReportPage"));
const NistPrivacyFrameworkReportPage = lazy(() => import("./pages/reports/NistPrivacyFrameworkReportPage"));
const SiemEngineeringReportPage = lazy(() => import("./pages/reports/SiemEngineeringReportPage"));
const SocShiftHandoverReportPage = lazy(() => import("./pages/reports/SocShiftHandoverReportPage"));
const IamAccessReviewReportPage = lazy(() => import("./pages/reports/IamAccessReviewReportPage"));
const DfirForensicsReportPage = lazy(() => import("./pages/reports/DfirForensicsReportPage"));
const PurpleTeamReportPage = lazy(() => import("./pages/reports/PurpleTeamReportPage"));
const DetectionEngineeringReportPage = lazy(() => import("./pages/reports/DetectionEngineeringReportPage"));
const WebAppPentestReportPage = lazy(() => import("./pages/reports/WebAppPentestReportPage"));
const AdPentestReportPage = lazy(() => import("./pages/reports/AdPentestReportPage"));
const RedTeamReportPage = lazy(() => import("./pages/reports/RedTeamReportPage"));
/* New report templates (Apr 2026) */
const RgpdDpiaLiteReportPage = lazy(() => import("./pages/reports/RgpdDpiaLiteReportPage"));
const Iso27001ManagementReviewReportPage = lazy(() => import("./pages/reports/Iso27001ManagementReviewReportPage"));
const ExternalAuditFollowupReportPage = lazy(() => import("./pages/reports/ExternalAuditFollowupReportPage"));
const CobitGovernanceReportPage = lazy(() => import("./pages/reports/CobitGovernanceReportPage"));
const BcpTestReportPage = lazy(() => import("./pages/reports/BcpTestReportPage"));
const PatchManagementReportPage = lazy(() => import("./pages/reports/PatchManagementReportPage"));
const AssetInventoryReportPage = lazy(() => import("./pages/reports/AssetInventoryReportPage"));
const SoarPlaybookReportPage = lazy(() => import("./pages/reports/SoarPlaybookReportPage"));
const MemoryForensicsReportPage = lazy(() => import("./pages/reports/MemoryForensicsReportPage"));
const PurpleTeamAtomicReportPage = lazy(() => import("./pages/reports/PurpleTeamAtomicReportPage"));
const DetectionCoverageReportPage = lazy(() => import("./pages/reports/DetectionCoverageReportPage"));
const CloudPentestReportPage = lazy(() => import("./pages/reports/CloudPentestReportPage"));
const RedTeamPhishingReportPage = lazy(() => import("./pages/reports/RedTeamPhishingReportPage"));

/* New top-level modules */
const SOCDashboardPage = lazy(() => import("./pages/SOCDashboardPage"));

/* Portfolio (Security Operations) */
const PortfolioIndex = lazy(() => import("./pages/portfolio/PortfolioIndex"));
const EdrDashboardPage = lazy(() => import("./pages/portfolio/EdrDashboardPage"));
const EdrWorkflowPage = lazy(() => import("./pages/portfolio/EdrWorkflowPage"));
const EdrThreatsPage = lazy(() => import("./pages/portfolio/EdrThreatsPage"));
const NetworkCliPage = lazy(() => import("./pages/portfolio/NetworkCliPage"));
const VlansSubnetsPage = lazy(() => import("./pages/portfolio/VlansSubnetsPage"));
const PortHardeningPage = lazy(() => import("./pages/portfolio/PortHardeningPage"));
const ArsenalPentestPage = lazy(() => import("./pages/portfolio/ArsenalPentestPage"));
const ArsenalLogsPage = lazy(() => import("./pages/portfolio/ArsenalLogsPage"));
const CveLabPage = lazy(() => import("./pages/portfolio/CveLabPage"));
const RedirectNotice = lazy(() => import("./shared/components/RedirectNotice"));

/* SecOps advanced */
const SiemDashboardPage = lazy(() => import("./pages/portfolio/SiemDashboardPage"));
const VulnMgmtPage = lazy(() => import("./pages/portfolio/VulnMgmtPage"));
const IncidentTimelinePage = lazy(() => import("./pages/portfolio/IncidentTimelinePage"));
const AnomalyDetectionPage = lazy(() => import("./pages/portfolio/AnomalyDetectionPage"));

/* Blue Team */
const ThreatHuntingPage = lazy(() => import("./pages/portfolio/blueteam/ThreatHuntingPage"));
const DetectionEngineeringPage = lazy(() => import("./pages/portfolio/blueteam/DetectionEngineeringPage"));
const ForensicsPage = lazy(() => import("./pages/portfolio/blueteam/ForensicsPage"));
const PurpleTeamingPage = lazy(() => import("./pages/portfolio/blueteam/PurpleTeamingPage"));

/* OffSec extras */
const WebPentestPage = lazy(() => import("./pages/portfolio/offsec/WebPentestPage"));
const AdAttacksPage = lazy(() => import("./pages/portfolio/offsec/AdAttacksPage"));
const WirelessPage = lazy(() => import("./pages/portfolio/offsec/WirelessPage"));
const MobileApiPage = lazy(() => import("./pages/portfolio/offsec/MobileApiPage"));

/* GRC Center */
const GrcCenterIndex = lazy(() => import("./pages/grc-center/GrcCenterIndex"));
const Iso27001CenterPage = lazy(() => import("./pages/grc-center/Iso27001CenterPage"));
const NistCenterPage = lazy(() => import("./pages/grc-center/NistCenterPage"));
const RiskRegisterCenterPage = lazy(() => import("./pages/grc-center/RiskRegisterCenterPage"));
const GdprCenterPage = lazy(() => import("./pages/grc-center/GdprCenterPage"));
const BiaCenterPage = lazy(() => import("./pages/grc-center/BiaCenterPage"));
const AwarenessCenterPage = lazy(() => import("./pages/grc-center/AwarenessCenterPage"));
const CheckerCenterPage = lazy(() => import("./pages/grc-center/CheckerCenterPage"));
const ExecutiveDashboardPage = lazy(() => import("./pages/grc-center/ExecutiveDashboardPage"));
const FrameworkComparatorPage = lazy(() => import("./pages/grc-center/FrameworkComparatorPage"));
const AuditTrailPage = lazy(() => import("./pages/grc-center/AuditTrailPage"));
const GenerateReportPage = lazy(() => import("./pages/grc-center/GenerateReportPage"));
const RiskMatrixPage = lazy(() => import("./pages/grc-center/RiskMatrixPage"));
const RiskTreatmentPage = lazy(() => import("./pages/grc-center/RiskTreatmentPage"));
const Nis2CenterPage = lazy(() => import("./pages/grc-center/Nis2CenterPage"));
const CybercrimeLawPage = lazy(() => import("./pages/grc-center/CybercrimeLawPage"));
const DrpCenterPage = lazy(() => import("./pages/grc-center/DrpCenterPage"));
const Iso22301Page = lazy(() => import("./pages/grc-center/Iso22301Page"));

/* OSINT Center */
const OsintCenterIndex = lazy(() => import("./pages/osint-center/OsintCenterIndex"));
const DnsWhoisPage = lazy(() => import("./pages/osint-center/pages/DnsWhoisPage"));
const SubdomainsPage = lazy(() => import("./pages/osint-center/pages/SubdomainsPage"));
const ShodanPage = lazy(() => import("./pages/osint-center/pages/ShodanPage"));
const DorksPage = lazy(() => import("./pages/osint-center/pages/DorksPage"));
const MetadataPage = lazy(() => import("./pages/osint-center/pages/MetadataPage"));
const EmailHarvestingPage = lazy(() => import("./pages/osint-center/pages/EmailHarvestingPage"));
const IocPage = lazy(() => import("./pages/osint-center/pages/IocPage"));
const SslCertsPage = lazy(() => import("./pages/osint-center/pages/SslCertsPage"));
const AsnBgpPage = lazy(() => import("./pages/osint-center/pages/AsnBgpPage"));
const SocialNetworksPage = lazy(() => import("./pages/osint-center/pages/SocialNetworksPage"));
const BreachDataPage = lazy(() => import("./pages/osint-center/pages/BreachDataPage"));
const MispFeedsPage = lazy(() => import("./pages/osint-center/pages/MispFeedsPage"));
const MitreAttackPage = lazy(() => import("./pages/osint-center/pages/MitreAttackPage"));
const OsintReportPage = lazy(() => import("./pages/osint-center/pages/OsintReportPage"));
const ExposureMapPage = lazy(() => import("./pages/osint-center/pages/ExposureMapPage"));
const ExecutiveSummaryPage = lazy(() => import("./pages/osint-center/pages/ExecutiveSummaryPage"));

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
                  <Route path="/certificacoes" element={<CertificacoesPage />} />
                  <Route path="/ferramentas-gratuitas" element={<FerramentasGratuitasPage />} />
                  <Route path="/osint" element={<OSINTPage />} />
                  <Route path="/grc" element={<GRCPage />} />
                  <Route path="/install" element={<InstallPage />} />
                  <Route path="/kordelio" element={<KordelioPage />} />
                  <Route path="/portfolio" element={<PortfolioIndex />} />
                  <Route path="/portfolio/edr/dashboard" element={<EdrDashboardPage />} />
                  <Route path="/portfolio/edr/workflow" element={<EdrWorkflowPage />} />
                  <Route path="/portfolio/edr/threats" element={<EdrThreatsPage />} />
                  <Route path="/portfolio/network/cli" element={<NetworkCliPage />} />
                  <Route path="/portfolio/network/vlans" element={<VlansSubnetsPage />} />
                  <Route path="/portfolio/network/portsec" element={<PortHardeningPage />} />
                  <Route path="/portfolio/osint/domains" element={<RedirectNotice to="/osint-center/dns" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="/portfolio/osint/metadata" element={<RedirectNotice to="/osint-center/metadata" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="/portfolio/arsenal/pentest" element={<ArsenalPentestPage />} />
                  <Route path="/portfolio/arsenal/logs" element={<ArsenalLogsPage />} />
                  <Route path="/portfolio/arsenal/cve-lab" element={<CveLabPage />} />
                  <Route path="/portfolio/recon/threat-intel" element={<RedirectNotice to="/osint-center/ioc" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="/portfolio/grc/iso27001" element={<RedirectNotice to="/grc-center/iso27001" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="/portfolio/grc/nist" element={<RedirectNotice to="/grc-center/nist" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="/portfolio/grc/risk-register" element={<RedirectNotice to="/grc-center/risk-register" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="/portfolio/siem/dashboard" element={<SiemDashboardPage />} />
                  <Route path="/portfolio/vulnmgmt" element={<VulnMgmtPage />} />
                  <Route path="/portfolio/ir/timeline" element={<IncidentTimelinePage />} />
                  <Route path="/portfolio/anomaly" element={<AnomalyDetectionPage />} />
                  {/* Blue Team */}
                  <Route path="/portfolio/blueteam/threat-hunting" element={<ThreatHuntingPage />} />
                  <Route path="/portfolio/blueteam/detection-engineering" element={<DetectionEngineeringPage />} />
                  <Route path="/portfolio/blueteam/forensics" element={<ForensicsPage />} />
                  <Route path="/portfolio/blueteam/purple-teaming" element={<PurpleTeamingPage />} />
                  {/* OffSec extras */}
                  <Route path="/portfolio/offsec/web-pentest" element={<WebPentestPage />} />
                  <Route path="/portfolio/offsec/ad-attacks" element={<AdAttacksPage />} />
                  <Route path="/portfolio/offsec/wireless" element={<WirelessPage />} />
                  <Route path="/portfolio/offsec/mobile-api" element={<MobileApiPage />} />
                  <Route path="/grc-center" element={<GrcCenterIndex />} />
                  <Route path="/grc-center/iso27001" element={<Iso27001CenterPage />} />
                  <Route path="/grc-center/nist" element={<NistCenterPage />} />
                  <Route path="/grc-center/risk-register" element={<RiskRegisterCenterPage />} />
                  <Route path="/grc-center/risk-matrix" element={<RiskMatrixPage />} />
                  <Route path="/grc-center/treatment" element={<RiskTreatmentPage />} />
                  <Route path="/grc-center/gdpr" element={<GdprCenterPage />} />
                  <Route path="/grc-center/nis2" element={<Nis2CenterPage />} />
                  <Route path="/grc-center/cybercrime" element={<CybercrimeLawPage />} />
                  <Route path="/grc-center/bia" element={<BiaCenterPage />} />
                  <Route path="/grc-center/drp" element={<DrpCenterPage />} />
                  <Route path="/grc-center/iso22301" element={<Iso22301Page />} />
                  <Route path="/grc-center/cis" element={<CheckerCenterPage />} />
                  <Route path="/grc-center/awareness" element={<AwarenessCenterPage />} />
                  <Route path="/grc-center/checker" element={<CheckerCenterPage />} />
                  <Route path="/grc-center/executive" element={<ExecutiveDashboardPage />} />
                  <Route path="/grc-center/audit" element={<AuditTrailPage />} />
                  <Route path="/grc-center/report" element={<GenerateReportPage />} />
                  <Route path="/grc-center/comparator" element={<FrameworkComparatorPage />} />
                  <Route path="/osint-center" element={<OsintCenterIndex />} />
                  <Route path="/osint-center/dns" element={<DnsWhoisPage />} />
                  <Route path="/osint-center/subdomains" element={<SubdomainsPage />} />
                  <Route path="/osint-center/shodan" element={<ShodanPage />} />
                  <Route path="/osint-center/ssl" element={<SslCertsPage />} />
                  <Route path="/osint-center/asn" element={<AsnBgpPage />} />
                  <Route path="/osint-center/social" element={<SocialNetworksPage />} />
                  <Route path="/osint-center/email" element={<EmailHarvestingPage />} />
                  <Route path="/osint-center/breach" element={<BreachDataPage />} />
                  <Route path="/osint-center/dorks" element={<DorksPage />} />
                  <Route path="/osint-center/metadata" element={<MetadataPage />} />
                  <Route path="/osint-center/ioc" element={<IocPage />} />
                  <Route path="/osint-center/misp" element={<MispFeedsPage />} />
                  <Route path="/osint-center/mitre" element={<MitreAttackPage />} />
                  <Route path="/osint-center/report" element={<OsintReportPage />} />
                  <Route path="/osint-center/exposure" element={<ExposureMapPage />} />
                  <Route path="/osint-center/exec" element={<ExecutiveSummaryPage />} />
                  <Route path="/auth" element={<AuthPage />} />

                  {/* SOC Dashboard — fully static, public */}
                  <Route path="/soc" element={<SOCDashboardPage />} />

                  {/* Reports — public, in-memory only (drafts wiped on reload) */}
                  <Route path="/reports" element={<ReportsHubPage />} />
                  <Route path="/reports/stats" element={<ReportsStatsPage />} />
                  <Route path="/reports/rgpd-dpia/:draftId?" element={<RgpdDpiaReportPage />} />
                  <Route path="/reports/iso27001-soa/:draftId?" element={<Iso27001SoaReportPage />} />
                  <Route path="/reports/nis2-incident/:draftId?" element={<Nis2IncidentReportPage />} />
                  <Route path="/reports/bia/:draftId?" element={<BiaReportPage />} />
                  <Route path="/reports/incident-response/:draftId?" element={<IncidentResponseReportPage />} />
                  <Route path="/reports/vulnerability-assessment/:draftId?" element={<VulnAssessmentReportPage />} />
                  <Route path="/reports/threat-hunt/:draftId?" element={<ThreatHuntReportPage />} />
                  <Route path="/reports/pentest-engagement/:draftId?" element={<PentestEngagementReportPage />} />
                  <Route path="/reports/iso27001-internal-audit/:draftId?" element={<Iso27001InternalAuditReportPage />} />
                  <Route path="/reports/iso27001-risk-assessment/:draftId?" element={<Iso27001RiskAssessmentReportPage />} />
                  <Route path="/reports/nis2-risk-management/:draftId?" element={<Nis2RiskManagementReportPage />} />
                  <Route path="/reports/nist-csf-assessment/:draftId?" element={<NistCsfAssessmentReportPage />} />
                  <Route path="/reports/internal-audit/:draftId?" element={<InternalAuditReportPage />} />
                  <Route path="/reports/cis-controls-assessment/:draftId?" element={<CisControlsReportPage />} />
                  <Route path="/reports/nis2-supply-chain/:draftId?" element={<Nis2SupplyChainReportPage />} />
                  <Route path="/reports/nis2-business-continuity/:draftId?" element={<Nis2BusinessContinuityReportPage />} />
                  <Route path="/reports/nist-800-53-assessment/:draftId?" element={<Nist80053ReportPage />} />
                  <Route path="/reports/nist-800-61-ir-plan/:draftId?" element={<Nist80061IrPlanReportPage />} />
                  <Route path="/reports/nist-privacy-framework/:draftId?" element={<NistPrivacyFrameworkReportPage />} />
                  <Route path="/reports/siem-engineering/:draftId?" element={<SiemEngineeringReportPage />} />
                  <Route path="/reports/soc-shift-handover/:draftId?" element={<SocShiftHandoverReportPage />} />
                  <Route path="/reports/iam-access-review/:draftId?" element={<IamAccessReviewReportPage />} />
                  <Route path="/reports/dfir-forensics/:draftId?" element={<DfirForensicsReportPage />} />
                  <Route path="/reports/purple-team-exercise/:draftId?" element={<PurpleTeamReportPage />} />
                  <Route path="/reports/detection-engineering/:draftId?" element={<DetectionEngineeringReportPage />} />
                  <Route path="/reports/web-app-pentest/:draftId?" element={<WebAppPentestReportPage />} />
                  <Route path="/reports/ad-pentest/:draftId?" element={<AdPentestReportPage />} />
                  <Route path="/reports/red-team-engagement/:draftId?" element={<RedTeamReportPage />} />

                  {/* New report routes */}
                  <Route path="/reports/rgpd-dpia-lite/:draftId?" element={<RgpdDpiaLiteReportPage />} />
                  <Route path="/reports/iso27001-management-review/:draftId?" element={<Iso27001ManagementReviewReportPage />} />
                  <Route path="/reports/external-audit-followup/:draftId?" element={<ExternalAuditFollowupReportPage />} />
                  <Route path="/reports/cobit-governance-assessment/:draftId?" element={<CobitGovernanceReportPage />} />
                  <Route path="/reports/bcp-test-report/:draftId?" element={<BcpTestReportPage />} />
                  <Route path="/reports/patch-management/:draftId?" element={<PatchManagementReportPage />} />
                  <Route path="/reports/asset-inventory/:draftId?" element={<AssetInventoryReportPage />} />
                  <Route path="/reports/soar-playbook/:draftId?" element={<SoarPlaybookReportPage />} />
                  <Route path="/reports/memory-forensics/:draftId?" element={<MemoryForensicsReportPage />} />
                  <Route path="/reports/purple-team-atomic/:draftId?" element={<PurpleTeamAtomicReportPage />} />
                  <Route path="/reports/detection-coverage/:draftId?" element={<DetectionCoverageReportPage />} />
                  <Route path="/reports/cloud-pentest/:draftId?" element={<CloudPentestReportPage />} />
                  <Route path="/reports/red-team-phishing/:draftId?" element={<RedTeamPhishingReportPage />} />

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
