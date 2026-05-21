import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { VULN_SLA_META } from "../data/sla/vuln";
import { VulnSlaCalculator } from "./calculators/VulnSlaCalculator";

export default function VulnSlaCenterPage() {
  return <MetricToolCenterPage meta={VULN_SLA_META} Calculator={VulnSlaCalculator} />;
}
