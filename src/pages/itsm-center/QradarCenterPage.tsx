import { ToolCenterPage } from "./ToolCenterPage";
import { TOOL_META, INTEGRATIONS, SWITCHES, RULES, EXAMPLES } from "./data/qradar";
export default function QradarCenterPage() {
  return <ToolCenterPage meta={TOOL_META} rules={RULES as any} examples={EXAMPLES as any} integrations={INTEGRATIONS as any} switches={SWITCHES as any} />;
}
