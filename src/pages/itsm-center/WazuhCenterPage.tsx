import { ToolCenterPage } from "./ToolCenterPage";
import { TOOL_META, INTEGRATIONS, SWITCHES, RULES, EXAMPLES } from "./data/wazuh";
export default function WazuhCenterPage() {
  return <ToolCenterPage meta={TOOL_META} rules={RULES as any} examples={EXAMPLES as any} integrations={INTEGRATIONS as any} switches={SWITCHES as any} />;
}
