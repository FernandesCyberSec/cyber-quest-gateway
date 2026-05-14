import { ToolCenterPage } from "./ToolCenterPage";
import { TOOL_META, INTEGRATIONS, SWITCHES, RULES, EXAMPLES } from "./data/elastic-security";
export default function ElasticSecurityCenterPage() {
  return <ToolCenterPage meta={TOOL_META} rules={RULES as any} examples={EXAMPLES as any} integrations={INTEGRATIONS as any} switches={SWITCHES as any} />;
}
