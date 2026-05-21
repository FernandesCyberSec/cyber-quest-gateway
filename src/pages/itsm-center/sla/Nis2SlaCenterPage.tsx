import MetricToolCenterPage from "../components/MetricToolCenterPage";
import { NIS2_SLA_META } from "../data/sla/nis2";
import { Nis2Calculator } from "./calculators/Nis2Calculator";

export default function Nis2SlaCenterPage() {
  return <MetricToolCenterPage meta={NIS2_SLA_META} Calculator={Nis2Calculator} />;
}
