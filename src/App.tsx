import { Navigate } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider, useLang, type Lang } from "@/contexts/LanguageContext";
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
const CertificacoesPage = lazy(() => import("./pages/CertificacoesPage"));
const FerramentasGratuitasPage = lazy(() => import("./pages/FerramentasGratuitasPage"));
const RedesPage = lazy(() => import("./pages/RedesPage"));
const WindowsServerPage = lazy(() => import("./pages/WindowsServerPage"));
const OSINTPage = lazy(() => import("./pages/OSINTPage"));
const GRCPage = lazy(() => import("./pages/GRCPage"));
const InstallPage = lazy(() => import("./pages/InstallPage"));
const KordelioPage = lazy(() => import("./pages/KordelioPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CareerManagerPage = lazy(() => import("./pages/CareerManagerPage"));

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
const OtRiskAssessmentReportPage = lazy(() => import("./pages/reports/OtRiskAssessmentReportPage"));
const CisBenchmarkAuditReportPage = lazy(() => import("./pages/reports/CisBenchmarkAuditReportPage"));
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
const SmartCityIotInventoryReportPage = lazy(() => import("./pages/reports/SmartCityIotInventoryReportPage"));
const SmartCityMqttAuditReportPage = lazy(() => import("./pages/reports/SmartCityMqttAuditReportPage"));
const SmartCityLorawanKeysReportPage = lazy(() => import("./pages/reports/SmartCityLorawanKeysReportPage"));
const SmartCityCctvDpiaReportPage = lazy(() => import("./pages/reports/SmartCityCctvDpiaReportPage"));
const SmartCityTrafficOtPentestReportPage = lazy(() => import("./pages/reports/SmartCityTrafficOtPentestReportPage"));
const SmartCityEvChargingAuditReportPage = lazy(() => import("./pages/reports/SmartCityEvChargingAuditReportPage"));
const SmartCityWaterScadaSegmentationReportPage = lazy(() => import("./pages/reports/SmartCityWaterScadaSegmentationReportPage"));
const SmartCityAirQualityDataIntegrityReportPage = lazy(() => import("./pages/reports/SmartCityAirQualityDataIntegrityReportPage"));
const SoarPlaybookReportPage = lazy(() => import("./pages/reports/SoarPlaybookReportPage"));
const MemoryForensicsReportPage = lazy(() => import("./pages/reports/MemoryForensicsReportPage"));
const PurpleTeamAtomicReportPage = lazy(() => import("./pages/reports/PurpleTeamAtomicReportPage"));
const DetectionCoverageReportPage = lazy(() => import("./pages/reports/DetectionCoverageReportPage"));
const CloudPentestReportPage = lazy(() => import("./pages/reports/CloudPentestReportPage"));
const RedTeamPhishingReportPage = lazy(() => import("./pages/reports/RedTeamPhishingReportPage"));
const SocSlaReportPage = lazy(() => import("./pages/reports/SocSlaReportPage"));
const Iec62443RiskAssessmentReportPage = lazy(() => import("./pages/reports/Iec62443RiskAssessmentReportPage"));
const Iec62443SystemSecurityReportPage = lazy(() => import("./pages/reports/Iec62443SystemSecurityReportPage"));
const Iec62443ComponentRequirementsReportPage = lazy(() => import("./pages/reports/Iec62443ComponentRequirementsReportPage"));
const Iec62443CsmsReportPage = lazy(() => import("./pages/reports/Iec62443CsmsReportPage"));
const Iec62443PatchMgmtReportPage = lazy(() => import("./pages/reports/Iec62443PatchMgmtReportPage"));
const Iec62443ServiceProvidersReportPage = lazy(() => import("./pages/reports/Iec62443ServiceProvidersReportPage"));
const Iec62443SdlReportPage = lazy(() => import("./pages/reports/Iec62443SdlReportPage"));
const Iec62443OtIncidentResponseReportPage = lazy(() => import("./pages/reports/Iec62443OtIncidentResponseReportPage"));
const Iec62443OtMonitoringReportPage = lazy(() => import("./pages/reports/Iec62443OtMonitoringReportPage"));
const Iec62443NetworkSegmentationReportPage = lazy(() => import("./pages/reports/Iec62443NetworkSegmentationReportPage"));
const Iec62443OtAssetInventoryReportPage = lazy(() => import("./pages/reports/Iec62443OtAssetInventoryReportPage"));
const Iec62443ProcurementReportPage = lazy(() => import("./pages/reports/Iec62443ProcurementReportPage"));
const Iec62443RemoteAccessReportPage = lazy(() => import("./pages/reports/Iec62443RemoteAccessReportPage"));
const ZabbixCenterPage = lazy(() => import("./pages/itsm-center/ZabbixCenterPage"));
const GrafanaCenterPage = lazy(() => import("./pages/itsm-center/GrafanaCenterPage"));
const SplunkCenterPage = lazy(() => import("./pages/itsm-center/SplunkCenterPage"));
const WazuhCenterPage = lazy(() => import("./pages/itsm-center/WazuhCenterPage"));
const QradarCenterPage = lazy(() => import("./pages/itsm-center/QradarCenterPage"));
const ElasticSiemCenterPage = lazy(() => import("./pages/itsm-center/ElasticSiemCenterPage"));
const ElasticSecurityCenterPage = lazy(() => import("./pages/itsm-center/ElasticSecurityCenterPage"));
const OssecCenterPage = lazy(() => import("./pages/itsm-center/OssecCenterPage"));
const OpenxdrCenterPage = lazy(() => import("./pages/itsm-center/OpenxdrCenterPage"));
const CyberShieldPage = lazy(() => import("./pages/projects/cybershield/CyberShieldPage"));
const WazuhIndexPage = lazy(() => import("./pages/wazuh/WazuhIndexPage"));
const WazuhInstallPage = lazy(() => import("./pages/wazuh/WazuhInstallPage"));
const WazuhDashboardsPage = lazy(() => import("./pages/wazuh/WazuhDashboardsPage"));
const WazuhRulesPage = lazy(() => import("./pages/wazuh/WazuhRulesPage"));
const WazuhChecklistPage = lazy(() => import("./pages/wazuh/WazuhChecklistPage"));
const WazuhStudyPage = lazy(() => import("./pages/wazuh/WazuhStudyPage"));
const SuricataIndexPage = lazy(() => import("./pages/suricata/SuricataIndexPage"));
const SuricataInstallPage = lazy(() => import("./pages/suricata/SuricataInstallPage"));
const SuricataDashboardsPage = lazy(() => import("./pages/suricata/SuricataDashboardsPage"));
const SuricataRulesPage = lazy(() => import("./pages/suricata/SuricataRulesPage"));
const SuricataChecklistPage = lazy(() => import("./pages/suricata/SuricataChecklistPage"));
const SuricataStudyPage = lazy(() => import("./pages/suricata/SuricataStudyPage"));
const KibanaIndexPage = lazy(() => import("./pages/kibana/KibanaIndexPage"));
const KibanaInstallPage = lazy(() => import("./pages/kibana/KibanaInstallPage"));
const KibanaDashboardsPage = lazy(() => import("./pages/kibana/KibanaDashboardsPage"));
const KibanaRulesPage = lazy(() => import("./pages/kibana/KibanaRulesPage"));
const KibanaChecklistPage = lazy(() => import("./pages/kibana/KibanaChecklistPage"));
const KibanaStudyPage = lazy(() => import("./pages/kibana/KibanaStudyPage"));
const ElasticIndexPage = lazy(() => import("./pages/elastic/ElasticIndexPage"));
const ElasticInstallPage = lazy(() => import("./pages/elastic/ElasticInstallPage"));
const ElasticDashboardsPage = lazy(() => import("./pages/elastic/ElasticDashboardsPage"));
const ElasticRulesPage = lazy(() => import("./pages/elastic/ElasticRulesPage"));
const ElasticChecklistPage = lazy(() => import("./pages/elastic/ElasticChecklistPage"));
const ElasticStudyPage = lazy(() => import("./pages/elastic/ElasticStudyPage"));
const OpenvasIndexPage = lazy(() => import("./pages/openvas/OpenvasIndexPage"));
const OpenvasInstallPage = lazy(() => import("./pages/openvas/OpenvasInstallPage"));
const OpenvasReportsPage = lazy(() => import("./pages/openvas/OpenvasReportsPage"));
const OpenvasConfigsPage = lazy(() => import("./pages/openvas/OpenvasConfigsPage"));
const OpenvasChecklistPage = lazy(() => import("./pages/openvas/OpenvasChecklistPage"));
const OpenvasStudyPage = lazy(() => import("./pages/openvas/OpenvasStudyPage"));
const ResilienceSection = lazy(() => import("./pages/resilience/ResilienceSection"));
const ZapIndexPage = lazy(() => import("./pages/zap/ZapIndexPage"));
const ZapInstallPage = lazy(() => import("./pages/zap/ZapInstallPage"));
const ZapReportsPage = lazy(() => import("./pages/zap/ZapReportsPage"));
const ZapConfigsPage = lazy(() => import("./pages/zap/ZapConfigsPage"));
const ZapChecklistPage = lazy(() => import("./pages/zap/ZapChecklistPage"));
const ZapStudyPage = lazy(() => import("./pages/zap/ZapStudyPage"));

const AuditAnnualPlanReportPage = lazy(() => import("./pages/reports/AuditAnnualPlanReportPage"));
const AuditItgcReportPage = lazy(() => import("./pages/reports/AuditItgcReportPage"));
const AuditSupplierReportPage = lazy(() => import("./pages/reports/AuditSupplierReportPage"));
const AuditWorkpapersReportPage = lazy(() => import("./pages/reports/AuditWorkpapersReportPage"));
const BcmCrisisCommsReportPage = lazy(() => import("./pages/reports/BcmCrisisCommsReportPage"));
const BcmDrpStrategyReportPage = lazy(() => import("./pages/reports/BcmDrpStrategyReportPage"));
const BcmSupplyChainReportPage = lazy(() => import("./pages/reports/BcmSupplyChainReportPage"));
const BcmTabletopReportPage = lazy(() => import("./pages/reports/BcmTabletopReportPage"));
const DoraAssessmentReportPage = lazy(() => import("./pages/reports/DoraAssessmentReportPage"));
const ForensicsCloudReportPage = lazy(() => import("./pages/reports/ForensicsCloudReportPage"));
const ForensicsDiskReportPage = lazy(() => import("./pages/reports/ForensicsDiskReportPage"));
const ForensicsMobileReportPage = lazy(() => import("./pages/reports/ForensicsMobileReportPage"));
const ForensicsNetworkReportPage = lazy(() => import("./pages/reports/ForensicsNetworkReportPage"));
const HuntAnomalyReportPage = lazy(() => import("./pages/reports/HuntAnomalyReportPage"));
const HuntCtiReportPage = lazy(() => import("./pages/reports/HuntCtiReportPage"));
const HuntHypothesisReportPage = lazy(() => import("./pages/reports/HuntHypothesisReportPage"));
const HuntTtpReportPage = lazy(() => import("./pages/reports/HuntTtpReportPage"));
const IamJmlReportPage = lazy(() => import("./pages/reports/IamJmlReportPage"));
const IamMfaReportPage = lazy(() => import("./pages/reports/IamMfaReportPage"));
const IamPamReportPage = lazy(() => import("./pages/reports/IamPamReportPage"));
const IamSodReportPage = lazy(() => import("./pages/reports/IamSodReportPage"));
const IrBecReportPage = lazy(() => import("./pages/reports/IrBecReportPage"));
const IrDataBreachReportPage = lazy(() => import("./pages/reports/IrDataBreachReportPage"));
const IrInsiderReportPage = lazy(() => import("./pages/reports/IrInsiderReportPage"));
const IrPostIncidentReviewReportPage = lazy(() => import("./pages/reports/IrPostIncidentReviewReportPage"));
const IrRansomwareReportPage = lazy(() => import("./pages/reports/IrRansomwareReportPage"));
const Iso27001CompetenceReportPage = lazy(() => import("./pages/reports/Iso27001CompetenceReportPage"));
const Iso27001ContextLeadershipReportPage = lazy(() => import("./pages/reports/Iso27001ContextLeadershipReportPage"));
const Iso27001ContinualImprovementReportPage = lazy(() => import("./pages/reports/Iso27001ContinualImprovementReportPage"));
const Iso27001NonconformityReportPage = lazy(() => import("./pages/reports/Iso27001NonconformityReportPage"));
const Iso27017CloudReportPage = lazy(() => import("./pages/reports/Iso27017CloudReportPage"));
const MitreAttackCoverageReportPage = lazy(() => import("./pages/reports/MitreAttackCoverageReportPage"));
const Nis2EarlyWarningReportPage = lazy(() => import("./pages/reports/Nis2EarlyWarningReportPage"));
const Nis2GovernanceReportPage = lazy(() => import("./pages/reports/Nis2GovernanceReportPage"));
const Nis2RegistrationReportPage = lazy(() => import("./pages/reports/Nis2RegistrationReportPage"));
const Nis2SelfAssessmentReportPage = lazy(() => import("./pages/reports/Nis2SelfAssessmentReportPage"));
const Nist800171ReportPage = lazy(() => import("./pages/reports/Nist800171ReportPage"));
const NistCsfProfileReportPage = lazy(() => import("./pages/reports/NistCsfProfileReportPage"));
const NistSsdfReportPage = lazy(() => import("./pages/reports/NistSsdfReportPage"));
const NistZeroTrustReportPage = lazy(() => import("./pages/reports/NistZeroTrustReportPage"));
const PciDssV4ReportPage = lazy(() => import("./pages/reports/PciDssV4ReportPage"));
const PentestApiReportPage = lazy(() => import("./pages/reports/PentestApiReportPage"));
const PentestInternalReportPage = lazy(() => import("./pages/reports/PentestInternalReportPage"));
const PentestIotOtReportPage = lazy(() => import("./pages/reports/PentestIotOtReportPage"));
const PentestMobileReportPage = lazy(() => import("./pages/reports/PentestMobileReportPage"));
const PurpleAssumedBreachReportPage = lazy(() => import("./pages/reports/PurpleAssumedBreachReportPage"));
const PurpleContinuousReportPage = lazy(() => import("./pages/reports/PurpleContinuousReportPage"));
const PurpleMetricsReportPage = lazy(() => import("./pages/reports/PurpleMetricsReportPage"));
const PurpleRemediationReportPage = lazy(() => import("./pages/reports/PurpleRemediationReportPage"));
const RedExecutiveReportPage = lazy(() => import("./pages/reports/RedExecutiveReportPage"));
const RedExfilReportPage = lazy(() => import("./pages/reports/RedExfilReportPage"));
const RedInitialAccessReportPage = lazy(() => import("./pages/reports/RedInitialAccessReportPage"));
const RedLateralReportPage = lazy(() => import("./pages/reports/RedLateralReportPage"));
const RedPersistenceReportPage = lazy(() => import("./pages/reports/RedPersistenceReportPage"));
const RedPhysicalReportPage = lazy(() => import("./pages/reports/RedPhysicalReportPage"));
const SiemOnboardingReportPage = lazy(() => import("./pages/reports/SiemOnboardingReportPage"));
const SocMonthlyReportPage = lazy(() => import("./pages/reports/SocMonthlyReportPage"));
const SocTriageQualityReportPage = lazy(() => import("./pages/reports/SocTriageQualityReportPage"));
const SocUseCaseCatalogueReportPage = lazy(() => import("./pages/reports/SocUseCaseCatalogueReportPage"));
const VmContainerReportPage = lazy(() => import("./pages/reports/VmContainerReportPage"));
const VmExternalScanReportPage = lazy(() => import("./pages/reports/VmExternalScanReportPage"));
const VmProgramReportPage = lazy(() => import("./pages/reports/VmProgramReportPage"));
const VmRetestReportPage = lazy(() => import("./pages/reports/VmRetestReportPage"));const ItsmIncidentReportPage = lazy(() => import("./pages/reports/ItsmIncidentReportPage"));
const ItsmProblemReportPage = lazy(() => import("./pages/reports/ItsmProblemReportPage"));
const ItsmChangeRfcReportPage = lazy(() => import("./pages/reports/ItsmChangeRfcReportPage"));
const ItsmSlaReportPage = lazy(() => import("./pages/reports/ItsmSlaReportPage"));
const ItsmServiceCatalogueReportPage = lazy(() => import("./pages/reports/ItsmServiceCatalogueReportPage"));
const ItsmCmdbAuditReportPage = lazy(() => import("./pages/reports/ItsmCmdbAuditReportPage"));
const ITSMPage = lazy(() => import("./pages/ITSMPage"));
const ItsmCenterIndex = lazy(() => import("./pages/itsm-center/ItsmCenterIndex"));
const ItsmFrameworkPage = lazy(() => import("./pages/itsm-center/ItsmFrameworkPage"));
const ItsmStudyPage = lazy(() => import("./pages/itsm-center/ItsmStudyPage"));
const ItsmSlaToolsPage = lazy(() => import("./pages/itsm-center/ItsmSlaToolsPage"));
const ItsmKpiToolsPage = lazy(() => import("./pages/itsm-center/ItsmKpiToolsPage"));
const SocKpiDashboardPage = lazy(() => import("./pages/itsm-center/SocKpiDashboardPage"));
const IrSlaCenterPage = lazy(() => import("./pages/itsm-center/sla/IrSlaCenterPage"));
const Nis2SlaCenterPage = lazy(() => import("./pages/itsm-center/sla/Nis2SlaCenterPage"));
const VulnSlaCenterPage = lazy(() => import("./pages/itsm-center/sla/VulnSlaCenterPage"));
const SocSlaCenterPage = lazy(() => import("./pages/itsm-center/sla/SocSlaCenterPage"));
const PhishSlaCenterPage = lazy(() => import("./pages/itsm-center/sla/PhishSlaCenterPage"));
const PatchSlaCenterPage = lazy(() => import("./pages/itsm-center/sla/PatchSlaCenterPage"));
const SlaStudyPage = lazy(() => import("./pages/itsm-center/sla/SlaStudyPage"));

/* New top-level modules */
const SOCDashboardPage = lazy(() => import("./pages/SOCDashboardPage"));

/* Portfolio (Security Operations) */
const PortfolioIndex = lazy(() => import("./pages/portfolio/PortfolioIndex"));
const EdrDashboardPage = lazy(() => import("./pages/portfolio/EdrDashboardPage"));
const EdrWorkflowPage = lazy(() => import("./pages/portfolio/EdrWorkflowPage"));
const EdrThreatsPage = lazy(() => import("./pages/portfolio/EdrThreatsPage"));
const NetworkCliPage = lazy(() => import("./pages/portfolio/NetworkCliPage"));
const VlansSubnetsPage = lazy(() => import("./pages/portfolio/VlansSubnetsPage"));
const HomeLabPage = lazy(() => import("./pages/portfolio/HomeLabPage"));
const PortHardeningPage = lazy(() => import("./pages/portfolio/PortHardeningPage"));
const ArsenalPentestPage = lazy(() => import("./pages/portfolio/ArsenalPentestPage"));
const ArsenalLogsPage = lazy(() => import("./pages/portfolio/ArsenalLogsPage"));
const CveLabPage = lazy(() => import("./pages/portfolio/CveLabPage"));
const JuniorEdgePage = lazy(() => import("./pages/portfolio/JuniorEdgePage"));
const SmartCitiesPage = lazy(() => import("./pages/portfolio/SmartCitiesPage"));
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
const Nis2LeadImplementerPage = lazy(() => import("./pages/grc-center/Nis2LeadImplementerPage"));
const CybercrimeLawPage = lazy(() => import("./pages/grc-center/CybercrimeLawPage"));
const DrpCenterPage = lazy(() => import("./pages/grc-center/DrpCenterPage"));
const Iso22301Page = lazy(() => import("./pages/grc-center/Iso22301Page"));
const MasterAuditorToolsPage = lazy(() => import("./pages/grc-center/MasterAuditorToolsPage"));
const Iso27001AuditKitPage = lazy(() => import("./pages/grc-center/Iso27001AuditKitPage"));
const Iec62443CenterPage = lazy(() => import("./pages/grc-center/Iec62443CenterPage"));
const Iec62443AuditKitPage = lazy(() => import("./pages/grc-center/Iec62443AuditKitPage"));
const ThreatModelingStridePage = lazy(() => import("./pages/grc-center/ThreatModelingStridePage"));
const PhishingSimulatorPage = lazy(() => import("./pages/grc-center/PhishingSimulatorPage"));
const TprmCenterPage = lazy(() => import("./pages/grc-center/TprmCenterPage"));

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

/** Route tree, mounted at "/" (PT) and "/en" (EN). Paths are relative. */
function LocalizedRoutes({ lang }: { lang: Lang }) {
  const { setLang } = useLang();
  useEffect(() => {
    if (lang === "en") setLang("en");
    // Only the /en prefix forces a language; on "/" the user's toggle wins.
  }, [lang, setLang]);
  return (
                <Routes>
                  <Route index element={<HomePage />} />
                  <Route path="legislacao" element={<LegislacaoPage />} />
                  <Route path="cyber-risk-assessment" element={<Navigate to="../gestao-risco/cyber-risk-assessment" replace />} />
                  <Route path="cyber-risk-management" element={<Navigate to="../gestao-risco/cyber-risk-management" replace />} />
                  <Route path="siem" element={<SIEMPage />} />
                  <Route path="programacao" element={<ProgramacaoPage />} />
                  <Route path="ferramentas" element={<FerramentasPage />} />
                  <Route path="kali-parrot" element={<KaliParrotPage />} />
                 <Route path="redes" element={<RedesPage />} />
                   <Route path="windows-server" element={<WindowsServerPage />} />
                   <Route path="carreira" element={<CareerManagerPage />} />
                   <Route path="cursos" element={<CursosPage />} />
                   <Route path="certificacoes" element={<CertificacoesPage />} />
                  <Route path="ferramentas-gratuitas" element={<FerramentasGratuitasPage />} />
                  <Route path="osint" element={<OSINTPage />} />
                  <Route path="grc" element={<GRCPage />} />
                  <Route path="install" element={<InstallPage />} />
                  <Route path="kordelio" element={<KordelioPage />} />
                  <Route path="portfolio" element={<PortfolioIndex />} />
                  <Route path="portfolio/junior-edge" element={<JuniorEdgePage />} />
                  <Route path="portfolio/smart-cities" element={<SmartCitiesPage />} />
                  <Route path="portfolio/edr/dashboard" element={<EdrDashboardPage />} />
                  <Route path="portfolio/edr/workflow" element={<EdrWorkflowPage />} />
                  <Route path="portfolio/edr/threats" element={<EdrThreatsPage />} />
                  <Route path="portfolio/network/cli" element={<NetworkCliPage />} />
                  <Route path="portfolio/network/vlans" element={<VlansSubnetsPage />} />
                  <Route path="portfolio/homelab" element={<HomeLabPage />} />
                  <Route path="portfolio/network/portsec" element={<PortHardeningPage />} />
                  <Route path="portfolio/osint/domains" element={<RedirectNotice to="/osint-center/dns" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="portfolio/osint/metadata" element={<RedirectNotice to="/osint-center/metadata" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="portfolio/arsenal/pentest" element={<ArsenalPentestPage />} />
                  <Route path="portfolio/arsenal/logs" element={<ArsenalLogsPage />} />
                  <Route path="portfolio/arsenal/cve-lab" element={<CveLabPage />} />
                  <Route path="portfolio/recon/threat-intel" element={<RedirectNotice to="/osint-center/ioc" centerPt="OSINT Center" centerEn="OSINT Center" />} />
                  <Route path="portfolio/grc/iso27001" element={<RedirectNotice to="/grc-center/iso27001" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="portfolio/grc/nist" element={<RedirectNotice to="/grc-center/nist" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="portfolio/grc/risk-register" element={<RedirectNotice to="/grc-center/risk-register" centerPt="GRC Center" centerEn="GRC Center" />} />
                  <Route path="portfolio/siem/dashboard" element={<SiemDashboardPage />} />
                  <Route path="portfolio/vulnmgmt" element={<VulnMgmtPage />} />
                  <Route path="portfolio/ir/timeline" element={<IncidentTimelinePage />} />
                  <Route path="portfolio/anomaly" element={<AnomalyDetectionPage />} />
                  {/* Blue Team */}
                  <Route path="portfolio/blueteam/threat-hunting" element={<ThreatHuntingPage />} />
                  <Route path="portfolio/blueteam/detection-engineering" element={<DetectionEngineeringPage />} />
                  <Route path="portfolio/blueteam/forensics" element={<ForensicsPage />} />
                  <Route path="portfolio/blueteam/purple-teaming" element={<PurpleTeamingPage />} />
                  {/* OffSec extras */}
                  <Route path="portfolio/offsec/web-pentest" element={<WebPentestPage />} />
                  <Route path="portfolio/offsec/ad-attacks" element={<AdAttacksPage />} />
                  <Route path="portfolio/offsec/wireless" element={<WirelessPage />} />
                  <Route path="portfolio/offsec/mobile-api" element={<MobileApiPage />} />
                  <Route path="grc-center" element={<GrcCenterIndex />} />
                  <Route path="grc-center/iso27001" element={<Iso27001CenterPage />} />
                  <Route path="grc-center/nist" element={<NistCenterPage />} />
                  <Route path="grc-center/risk-register" element={<RiskRegisterCenterPage />} />
                  <Route path="grc-center/risk-matrix" element={<RiskMatrixPage />} />
                  <Route path="grc-center/treatment" element={<RiskTreatmentPage />} />
                  <Route path="grc-center/gdpr" element={<GdprCenterPage />} />
                  <Route path="grc-center/nis2" element={<Nis2CenterPage />} />
                  <Route path="grc-center/nis2-lead-implementer" element={<Nis2LeadImplementerPage />} />
                  <Route path="grc-center/cybercrime" element={<CybercrimeLawPage />} />
                  <Route path="grc-center/bia" element={<BiaCenterPage />} />
                  <Route path="grc-center/drp" element={<DrpCenterPage />} />
                  <Route path="grc-center/iso22301" element={<Iso22301Page />} />
                  <Route path="grc-center/cis" element={<CheckerCenterPage />} />
                  <Route path="grc-center/awareness" element={<AwarenessCenterPage />} />
                  <Route path="grc-center/checker" element={<CheckerCenterPage />} />
                  <Route path="grc-center/executive" element={<ExecutiveDashboardPage />} />
                  <Route path="grc-center/audit" element={<AuditTrailPage />} />
                  <Route path="grc-center/report" element={<GenerateReportPage />} />
                  <Route path="grc-center/comparator" element={<FrameworkComparatorPage />} />
                  <Route path="grc-center/master-auditor" element={<MasterAuditorToolsPage />} />
                  <Route path="grc-center/iso27001-audit-kit" element={<Iso27001AuditKitPage />} />
                  <Route path="grc-center/iec62443" element={<Iec62443CenterPage />} />
                  <Route path="grc-center/iec62443-audit-kit" element={<Iec62443AuditKitPage />} />
                  <Route path="grc-center/threat-modeling" element={<ThreatModelingStridePage />} />
                  <Route path="grc-center/phishing" element={<PhishingSimulatorPage />} />
                  <Route path="grc-center/tprm" element={<TprmCenterPage />} />
                  <Route path="osint-center" element={<OsintCenterIndex />} />
                  <Route path="osint-center/dns" element={<DnsWhoisPage />} />
                  <Route path="osint-center/subdomains" element={<SubdomainsPage />} />
                  <Route path="osint-center/shodan" element={<ShodanPage />} />
                  <Route path="osint-center/ssl" element={<SslCertsPage />} />
                  <Route path="osint-center/asn" element={<AsnBgpPage />} />
                  <Route path="osint-center/social" element={<SocialNetworksPage />} />
                  <Route path="osint-center/email" element={<EmailHarvestingPage />} />
                  <Route path="osint-center/breach" element={<BreachDataPage />} />
                  <Route path="osint-center/dorks" element={<DorksPage />} />
                  <Route path="osint-center/metadata" element={<MetadataPage />} />
                  <Route path="osint-center/ioc" element={<IocPage />} />
                  <Route path="osint-center/misp" element={<MispFeedsPage />} />
                  <Route path="osint-center/mitre" element={<MitreAttackPage />} />
                  <Route path="osint-center/report" element={<OsintReportPage />} />
                  <Route path="osint-center/exposure" element={<ExposureMapPage />} />
                  <Route path="osint-center/exec" element={<ExecutiveSummaryPage />} />
                  <Route path="auth" element={<Navigate to="/" replace />} />

                  {/* SOC Dashboard — fully static, public */}
                  <Route path="soc" element={<SOCDashboardPage />} />

                  {/* Reports — public, in-memory only (drafts wiped on reload) */}
                  <Route path="reports" element={<ReportsHubPage />} />
                  <Route path="reports/stats" element={<ReportsStatsPage />} />
                  <Route path="reports/rgpd-dpia/:draftId?" element={<RgpdDpiaReportPage />} />
                  <Route path="reports/iso27001-soa/:draftId?" element={<Iso27001SoaReportPage />} />
                  <Route path="reports/nis2-incident/:draftId?" element={<Nis2IncidentReportPage />} />
                  <Route path="reports/bia/:draftId?" element={<BiaReportPage />} />
                  <Route path="reports/incident-response/:draftId?" element={<IncidentResponseReportPage />} />
                  <Route path="reports/vulnerability-assessment/:draftId?" element={<VulnAssessmentReportPage />} />
                  <Route path="reports/threat-hunt/:draftId?" element={<ThreatHuntReportPage />} />
                  <Route path="reports/pentest-engagement/:draftId?" element={<PentestEngagementReportPage />} />
                  <Route path="reports/iso27001-internal-audit/:draftId?" element={<Iso27001InternalAuditReportPage />} />
                  <Route path="reports/iso27001-risk-assessment/:draftId?" element={<Iso27001RiskAssessmentReportPage />} />
                  <Route path="reports/nis2-risk-management/:draftId?" element={<Nis2RiskManagementReportPage />} />
                  <Route path="reports/nist-csf-assessment/:draftId?" element={<NistCsfAssessmentReportPage />} />
                  <Route path="reports/internal-audit/:draftId?" element={<InternalAuditReportPage />} />
                  <Route path="reports/cis-controls-assessment/:draftId?" element={<CisControlsReportPage />} />
                  <Route path="reports/ot-risk-assessment/:draftId?" element={<OtRiskAssessmentReportPage />} />
                  <Route path="reports/cis-benchmark-audit/:draftId?" element={<CisBenchmarkAuditReportPage />} />
                  <Route path="reports/nis2-supply-chain/:draftId?" element={<Nis2SupplyChainReportPage />} />
                  <Route path="reports/nis2-business-continuity/:draftId?" element={<Nis2BusinessContinuityReportPage />} />
                  <Route path="reports/nist-800-53-assessment/:draftId?" element={<Nist80053ReportPage />} />
                  <Route path="reports/nist-800-61-ir-plan/:draftId?" element={<Nist80061IrPlanReportPage />} />
                  <Route path="reports/nist-privacy-framework/:draftId?" element={<NistPrivacyFrameworkReportPage />} />
                  <Route path="reports/siem-engineering/:draftId?" element={<SiemEngineeringReportPage />} />
                  <Route path="reports/soc-shift-handover/:draftId?" element={<SocShiftHandoverReportPage />} />
                  <Route path="reports/iam-access-review/:draftId?" element={<IamAccessReviewReportPage />} />
                  <Route path="reports/dfir-forensics/:draftId?" element={<DfirForensicsReportPage />} />
                  <Route path="reports/purple-team-exercise/:draftId?" element={<PurpleTeamReportPage />} />
                  <Route path="reports/detection-engineering/:draftId?" element={<DetectionEngineeringReportPage />} />
                  <Route path="reports/web-app-pentest/:draftId?" element={<WebAppPentestReportPage />} />
                  <Route path="reports/ad-pentest/:draftId?" element={<AdPentestReportPage />} />
                  <Route path="reports/red-team-engagement/:draftId?" element={<RedTeamReportPage />} />

                  {/* New report routes */}
                  <Route path="reports/rgpd-dpia-lite/:draftId?" element={<RgpdDpiaLiteReportPage />} />
                  <Route path="reports/iso27001-management-review/:draftId?" element={<Iso27001ManagementReviewReportPage />} />
                  <Route path="reports/external-audit-followup/:draftId?" element={<ExternalAuditFollowupReportPage />} />
                  <Route path="reports/cobit-governance-assessment/:draftId?" element={<CobitGovernanceReportPage />} />
                  <Route path="reports/bcp-test-report/:draftId?" element={<BcpTestReportPage />} />
                  <Route path="reports/patch-management/:draftId?" element={<PatchManagementReportPage />} />
                  <Route path="reports/asset-inventory/:draftId?" element={<AssetInventoryReportPage />} />

                  {/* Smart Cities */}
                  <Route path="reports/smartcity-iot-inventory/:draftId?" element={<SmartCityIotInventoryReportPage />} />
                  <Route path="reports/smartcity-mqtt-audit/:draftId?" element={<SmartCityMqttAuditReportPage />} />
                  <Route path="reports/smartcity-lorawan-keys/:draftId?" element={<SmartCityLorawanKeysReportPage />} />
                  <Route path="reports/smartcity-cctv-dpia/:draftId?" element={<SmartCityCctvDpiaReportPage />} />
                  <Route path="reports/smartcity-traffic-ot-pentest/:draftId?" element={<SmartCityTrafficOtPentestReportPage />} />
                  <Route path="reports/smartcity-ev-charging-audit/:draftId?" element={<SmartCityEvChargingAuditReportPage />} />
                  <Route path="reports/smartcity-water-scada-segmentation/:draftId?" element={<SmartCityWaterScadaSegmentationReportPage />} />
                  <Route path="reports/smartcity-air-quality-data-integrity/:draftId?" element={<SmartCityAirQualityDataIntegrityReportPage />} />
                  <Route path="reports/soar-playbook/:draftId?" element={<SoarPlaybookReportPage />} />
                  <Route path="reports/memory-forensics/:draftId?" element={<MemoryForensicsReportPage />} />
                  <Route path="reports/purple-team-atomic/:draftId?" element={<PurpleTeamAtomicReportPage />} />
                  <Route path="reports/detection-coverage/:draftId?" element={<DetectionCoverageReportPage />} />
                  <Route path="reports/cloud-pentest/:draftId?" element={<CloudPentestReportPage />} />
                  <Route path="reports/red-team-phishing/:draftId?" element={<RedTeamPhishingReportPage />} />

                  <Route path="reports/audit-plan-annual/:draftId?" element={<AuditAnnualPlanReportPage />} />
                  <Route path="reports/audit-it-general-controls/:draftId?" element={<AuditItgcReportPage />} />
                  <Route path="reports/audit-supplier-thirdparty/:draftId?" element={<AuditSupplierReportPage />} />
                  <Route path="reports/audit-workpapers/:draftId?" element={<AuditWorkpapersReportPage />} />
                  <Route path="reports/bcm-crisis-communication/:draftId?" element={<BcmCrisisCommsReportPage />} />
                  <Route path="reports/bcm-drp-strategy/:draftId?" element={<BcmDrpStrategyReportPage />} />
                  <Route path="reports/bcm-supply-chain-continuity/:draftId?" element={<BcmSupplyChainReportPage />} />
                  <Route path="reports/bcm-tabletop-exercise/:draftId?" element={<BcmTabletopReportPage />} />
                  <Route path="reports/dora-assessment/:draftId?" element={<DoraAssessmentReportPage />} />
                  <Route path="reports/forensics-cloud/:draftId?" element={<ForensicsCloudReportPage />} />
                  <Route path="reports/forensics-disk-image/:draftId?" element={<ForensicsDiskReportPage />} />
                  <Route path="reports/forensics-mobile/:draftId?" element={<ForensicsMobileReportPage />} />
                  <Route path="reports/forensics-network-pcap/:draftId?" element={<ForensicsNetworkReportPage />} />
                  <Route path="reports/hunt-anomaly-baseline/:draftId?" element={<HuntAnomalyReportPage />} />
                  <Route path="reports/hunt-cti-pivot/:draftId?" element={<HuntCtiReportPage />} />
                  <Route path="reports/hunt-hypothesis-driven/:draftId?" element={<HuntHypothesisReportPage />} />
                  <Route path="reports/hunt-ttp-based/:draftId?" element={<HuntTtpReportPage />} />
                  <Route path="reports/iam-jml-audit/:draftId?" element={<IamJmlReportPage />} />
                  <Route path="reports/iam-mfa-coverage/:draftId?" element={<IamMfaReportPage />} />
                  <Route path="reports/iam-privileged-access-review/:draftId?" element={<IamPamReportPage />} />
                  <Route path="reports/iam-segregation-of-duties/:draftId?" element={<IamSodReportPage />} />
                  <Route path="reports/ir-business-email-compromise/:draftId?" element={<IrBecReportPage />} />
                  <Route path="reports/ir-data-breach/:draftId?" element={<IrDataBreachReportPage />} />
                  <Route path="reports/ir-insider-threat/:draftId?" element={<IrInsiderReportPage />} />
                  <Route path="reports/ir-post-incident-review/:draftId?" element={<IrPostIncidentReviewReportPage />} />
                  <Route path="reports/ir-ransomware-playbook/:draftId?" element={<IrRansomwareReportPage />} />
                  <Route path="reports/iso27001-competence-awareness/:draftId?" element={<Iso27001CompetenceReportPage />} />
                  <Route path="reports/iso27001-context-leadership/:draftId?" element={<Iso27001ContextLeadershipReportPage />} />
                  <Route path="reports/iso27001-continual-improvement/:draftId?" element={<Iso27001ContinualImprovementReportPage />} />
                  <Route path="reports/iso27001-nonconformity-capa/:draftId?" element={<Iso27001NonconformityReportPage />} />
                  <Route path="reports/iso27017-cloud/:draftId?" element={<Iso27017CloudReportPage />} />
                  <Route path="reports/mitre-attack-coverage/:draftId?" element={<MitreAttackCoverageReportPage />} />
                  <Route path="reports/nis2-24h-early-warning/:draftId?" element={<Nis2EarlyWarningReportPage />} />
                  <Route path="reports/nis2-governance-accountability/:draftId?" element={<Nis2GovernanceReportPage />} />
                  <Route path="reports/nis2-register-essential-entities/:draftId?" element={<Nis2RegistrationReportPage />} />
                  <Route path="reports/nis2-compliance-self-assessment/:draftId?" element={<Nis2SelfAssessmentReportPage />} />
                  <Route path="reports/nist-800-171-assessment/:draftId?" element={<Nist800171ReportPage />} />
                  <Route path="reports/nist-csf-profile-target/:draftId?" element={<NistCsfProfileReportPage />} />
                  <Route path="reports/nist-ssdf-assessment/:draftId?" element={<NistSsdfReportPage />} />
                  <Route path="reports/nist-zero-trust/:draftId?" element={<NistZeroTrustReportPage />} />
                  <Route path="reports/pci-dss-v4/:draftId?" element={<PciDssV4ReportPage />} />
                  <Route path="reports/pentest-api-owasp/:draftId?" element={<PentestApiReportPage />} />
                  <Route path="reports/pentest-internal-network/:draftId?" element={<PentestInternalReportPage />} />
                  <Route path="reports/pentest-iot-ot/:draftId?" element={<PentestIotOtReportPage />} />
                  <Route path="reports/pentest-mobile-owasp-mas/:draftId?" element={<PentestMobileReportPage />} />
                  <Route path="reports/purple-assumed-breach/:draftId?" element={<PurpleAssumedBreachReportPage />} />
                  <Route path="reports/purple-detection-validation-continuous/:draftId?" element={<PurpleContinuousReportPage />} />
                  <Route path="reports/purple-metrics-program/:draftId?" element={<PurpleMetricsReportPage />} />
                  <Route path="reports/purple-post-engagement-remediation/:draftId?" element={<PurpleRemediationReportPage />} />
                  <Route path="reports/red-full-chain-executive/:draftId?" element={<RedExecutiveReportPage />} />
                  <Route path="reports/red-data-exfiltration/:draftId?" element={<RedExfilReportPage />} />
                  <Route path="reports/red-initial-access-campaign/:draftId?" element={<RedInitialAccessReportPage />} />
                  <Route path="reports/red-lateral-movement/:draftId?" element={<RedLateralReportPage />} />
                  <Route path="reports/red-persistence-evasion/:draftId?" element={<RedPersistenceReportPage />} />
                  <Route path="reports/red-physical-social/:draftId?" element={<RedPhysicalReportPage />} />
                  <Route path="reports/siem-log-source-onboarding/:draftId?" element={<SiemOnboardingReportPage />} />
                  <Route path="reports/soc-monthly-report/:draftId?" element={<SocMonthlyReportPage />} />
                  <Route path="reports/soc-alert-triage-quality/:draftId?" element={<SocTriageQualityReportPage />} />
                  <Route path="reports/soc-use-case-catalogue/:draftId?" element={<SocUseCaseCatalogueReportPage />} />
                  <Route path="reports/vm-container-image/:draftId?" element={<VmContainerReportPage />} />
                  <Route path="reports/vm-scan-report-external/:draftId?" element={<VmExternalScanReportPage />} />
                  <Route path="reports/vm-program-kpis/:draftId?" element={<VmProgramReportPage />} />
                  <Route path="reports/vm-pen-test-retest/:draftId?" element={<VmRetestReportPage />} />
                  <Route path="itsm" element={<ITSMPage />} />
                  <Route path="itsm-center" element={<ItsmCenterIndex />} />
                  <Route path="itsm-center/quizzes" element={<ItsmStudyPage />} />
                  <Route path="itsm-center/flashcards" element={<ItsmStudyPage />} />
                  <Route path="itsm-center/sla-tools" element={<ItsmSlaToolsPage />} />
                  <Route path="itsm-center/kpi-tools" element={<ItsmKpiToolsPage />} />
                  <Route path="itsm-center/sla/ir" element={<IrSlaCenterPage />} />
                  <Route path="itsm-center/sla/nis2" element={<Nis2SlaCenterPage />} />
                  <Route path="itsm-center/sla/vuln" element={<VulnSlaCenterPage />} />
                  <Route path="itsm-center/sla/soc" element={<SocSlaCenterPage />} />
                  <Route path="itsm-center/sla/phish" element={<PhishSlaCenterPage />} />
                  <Route path="itsm-center/sla/patch" element={<PatchSlaCenterPage />} />
                  <Route path="itsm-center/sla/study" element={<SlaStudyPage />} />
                  <Route path="itsm-center/zabbix" element={<ZabbixCenterPage />} />
                  <Route path="itsm-center/grafana" element={<GrafanaCenterPage />} />
                  <Route path="siem-center/splunk" element={<SplunkCenterPage />} />
                  <Route path="siem-center/wazuh" element={<WazuhCenterPage />} />
                  <Route path="siem-center/qradar" element={<QradarCenterPage />} />
                  <Route path="siem-center/elastic-siem" element={<ElasticSiemCenterPage />} />
                  <Route path="siem-center/elastic-security" element={<ElasticSecurityCenterPage />} />
                  <Route path="siem-center/ossec" element={<OssecCenterPage />} />
                  <Route path="siem-center/openxdr" element={<OpenxdrCenterPage />} />
                  <Route path="itsm-center/wazuh" element={<WazuhCenterPage />} />
                  <Route path="projetos/cybershield-dfir" element={<CyberShieldPage />} />
                  <Route path="wazuh" element={<WazuhIndexPage />} />
                  <Route path="wazuh/instalacao" element={<WazuhInstallPage />} />
                  <Route path="wazuh/dashboards" element={<WazuhDashboardsPage />} />
                  <Route path="wazuh/regras" element={<WazuhRulesPage />} />
                  <Route path="wazuh/checklist" element={<WazuhChecklistPage />} />
                  <Route path="wazuh/estudo" element={<WazuhStudyPage />} />
                  <Route path="suricata" element={<SuricataIndexPage />} />
                  <Route path="suricata/instalacao" element={<SuricataInstallPage />} />
                  <Route path="suricata/dashboards" element={<SuricataDashboardsPage />} />
                  <Route path="suricata/regras" element={<SuricataRulesPage />} />
                  <Route path="suricata/checklist" element={<SuricataChecklistPage />} />
                  <Route path="suricata/estudo" element={<SuricataStudyPage />} />
                  <Route path="kibana" element={<KibanaIndexPage />} />
                  <Route path="kibana/instalacao" element={<KibanaInstallPage />} />
                  <Route path="kibana/dashboards" element={<KibanaDashboardsPage />} />
                  <Route path="kibana/regras" element={<KibanaRulesPage />} />
                  <Route path="kibana/checklist" element={<KibanaChecklistPage />} />
                  <Route path="kibana/estudo" element={<KibanaStudyPage />} />
                  <Route path="elastic" element={<ElasticIndexPage />} />
                  <Route path="elastic/instalacao" element={<ElasticInstallPage />} />
                  <Route path="elastic/dashboards" element={<ElasticDashboardsPage />} />
                  <Route path="elastic/regras" element={<ElasticRulesPage />} />
                  <Route path="elastic/checklist" element={<ElasticChecklistPage />} />
                  <Route path="elastic/estudo" element={<ElasticStudyPage />} />
                  <Route path="openvas" element={<OpenvasIndexPage />} />
                  <Route path="openvas/instalacao" element={<OpenvasInstallPage />} />
                  <Route path="openvas/relatorios" element={<OpenvasReportsPage />} />
                  <Route path="openvas/configuracoes" element={<OpenvasConfigsPage />} />
                  <Route path="openvas/checklist" element={<OpenvasChecklistPage />} />
                  <Route path="openvas/estudo" element={<OpenvasStudyPage />} />
                  <Route path="gestao-risco" element={<ResilienceSection domain="risk" view="overview" />} />
                  <Route path="gestao-risco/normas" element={<ResilienceSection domain="risk" view="standards" />} />
                  <Route path="gestao-risco/templates" element={<ResilienceSection domain="risk" view="templates" />} />
                  <Route path="gestao-risco/checklists" element={<ResilienceSection domain="risk" view="checklists" />} />
                  <Route path="gestao-risco/estudo" element={<ResilienceSection domain="risk" view="study" />} />
                  <Route path="gestao-risco/cyber-risk-assessment" element={<ResilienceSection domain="risk" view="cyber-assessment" />} />
                  <Route path="gestao-risco/cyber-risk-management" element={<ResilienceSection domain="risk" view="cyber-management" />} />
                  <Route path="continuidade-negocio" element={<ResilienceSection domain="bcm" view="overview" />} />
                  <Route path="continuidade-negocio/normas" element={<ResilienceSection domain="bcm" view="standards" />} />
                  <Route path="continuidade-negocio/templates" element={<ResilienceSection domain="bcm" view="templates" />} />
                  <Route path="continuidade-negocio/checklists" element={<ResilienceSection domain="bcm" view="checklists" />} />
                  <Route path="continuidade-negocio/estudo" element={<ResilienceSection domain="bcm" view="study" />} />
                  <Route path="auditoria" element={<ResilienceSection domain="audit" view="overview" />} />
                  <Route path="auditoria/normas" element={<ResilienceSection domain="audit" view="standards" />} />
                  <Route path="auditoria/templates" element={<ResilienceSection domain="audit" view="templates" />} />
                  <Route path="auditoria/checklists" element={<ResilienceSection domain="audit" view="checklists" />} />
                  <Route path="auditoria/estudo" element={<ResilienceSection domain="audit" view="study" />} />
                  <Route path="zap" element={<ZapIndexPage />} />
                  <Route path="zap/instalacao" element={<ZapInstallPage />} />
                  <Route path="zap/relatorios" element={<ZapReportsPage />} />
                  <Route path="zap/configuracoes" element={<ZapConfigsPage />} />
                  <Route path="zap/checklist" element={<ZapChecklistPage />} />
                  <Route path="zap/estudo" element={<ZapStudyPage />} />
                  <Route path="itsm-center/soc-dashboard" element={<SocKpiDashboardPage />} />
                  <Route path="itsm-center/:framework" element={<ItsmFrameworkPage />} />
                  <Route path="reports/itsm-incident/:draftId?" element={<ItsmIncidentReportPage />} />
                  <Route path="reports/itsm-problem/:draftId?" element={<ItsmProblemReportPage />} />
                  <Route path="reports/itsm-change/:draftId?" element={<ItsmChangeRfcReportPage />} />
                  <Route path="reports/itsm-sla/:draftId?" element={<ItsmSlaReportPage />} />
                  <Route path="reports/itsm-service-catalogue/:draftId?" element={<ItsmServiceCatalogueReportPage />} />
                  <Route path="reports/itsm-cmdb-audit/:draftId?" element={<ItsmCmdbAuditReportPage />} />
                  <Route path="reports/soc-sla/:draftId?" element={<SocSlaReportPage />} />
                  <Route path="reports/iec62443-risk-assessment/:draftId?" element={<Iec62443RiskAssessmentReportPage />} />
                  <Route path="reports/iec62443-system-security/:draftId?" element={<Iec62443SystemSecurityReportPage />} />
                  <Route path="reports/iec62443-component-requirements/:draftId?" element={<Iec62443ComponentRequirementsReportPage />} />
                  <Route path="reports/iec62443-csms/:draftId?" element={<Iec62443CsmsReportPage />} />
                  <Route path="reports/iec62443-patch-mgmt/:draftId?" element={<Iec62443PatchMgmtReportPage />} />
                  <Route path="reports/iec62443-service-providers/:draftId?" element={<Iec62443ServiceProvidersReportPage />} />
                  <Route path="reports/iec62443-sdl/:draftId?" element={<Iec62443SdlReportPage />} />
                  <Route path="reports/iec62443-ot-ir/:draftId?" element={<Iec62443OtIncidentResponseReportPage />} />
                  <Route path="reports/iec62443-ot-monitoring/:draftId?" element={<Iec62443OtMonitoringReportPage />} />
                  <Route path="reports/iec62443-segmentation/:draftId?" element={<Iec62443NetworkSegmentationReportPage />} />
                  <Route path="reports/iec62443-ot-assets/:draftId?" element={<Iec62443OtAssetInventoryReportPage />} />
                  <Route path="reports/iec62443-procurement/:draftId?" element={<Iec62443ProcurementReportPage />} />
                  <Route path="reports/iec62443-remote-access/:draftId?" element={<Iec62443RemoteAccessReportPage />} />

                  <Route path="*" element={<NotFound />} />
                </Routes>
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
                  <Route path="/en/*" element={<LocalizedRoutes lang="en" />} />
                  <Route path="/*" element={<LocalizedRoutes lang="pt" />} />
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
