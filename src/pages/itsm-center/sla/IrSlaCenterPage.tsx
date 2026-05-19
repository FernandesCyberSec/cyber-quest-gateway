import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { IR_SLA_META } from "../data/sla/ir";
import { IrSlaCalculator } from "./calculators/IrSlaCalculator";

export default function IrSlaCenterPage() {
  return <MetricToolCenterPage meta={IR_SLA_META} Calculator={IrSlaCalculator} />;
}
