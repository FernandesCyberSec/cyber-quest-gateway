import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { SOC_SLA_META } from "../data/sla/soc";
import { SocTriageCalculator } from "./calculators/SocTriageCalculator";

export default function SocSlaCenterPage() {
  return <MetricToolCenterPage meta={SOC_SLA_META} Calculator={SocTriageCalculator} />;
}
