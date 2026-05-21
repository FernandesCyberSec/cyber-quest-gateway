import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { PHISH_SLA_META } from "../data/sla/phish";
import { PhishTakedownCalculator } from "./calculators/PhishTakedownCalculator";

export default function PhishSlaCenterPage() {
  return <MetricToolCenterPage meta={PHISH_SLA_META} Calculator={PhishTakedownCalculator} />;
}
