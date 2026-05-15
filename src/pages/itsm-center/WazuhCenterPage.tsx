import { ToolCenterPage } from "./ToolCenterPage";
import { TOOL_META, INTEGRATIONS, SWITCHES, RULES, EXAMPLES } from "./data/wazuh";
import { SIEM_DECKS } from "./data/siemStudy";
export default function WazuhCenterPage() {
  const deck = SIEM_DECKS.wazuh;
  return <ToolCenterPage meta={TOOL_META} rules={RULES as any} examples={EXAMPLES as any} integrations={INTEGRATIONS as any} switches={SWITCHES as any} flashcards={deck.flashcards} quizQuestions={deck.quiz} />;
}
