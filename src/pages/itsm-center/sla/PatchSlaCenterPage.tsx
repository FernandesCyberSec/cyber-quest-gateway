import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { PATCH_SLA_META } from "../data/sla/patch";
import { PatchSlaCalculator } from "./calculators/PatchSlaCalculator";

export default function PatchSlaCenterPage() {
  return <MetricToolCenterPage meta={PATCH_SLA_META} Calculator={PatchSlaCalculator} />;
}
