import { ToolCenterPage } from "./ToolCenterPage";
import { TOOL_META, INTEGRATIONS, SWITCHES, RULES, EXAMPLES } from "./data/elastic-siem";
import { SIEM_DECKS } from "./data/siemStudy";
export default function ElasticSiemCenterPage() {
  const deck = SIEM_DECKS["elastic-siem"];
  return <ToolCenterPage meta={TOOL_META} rules={RULES as any} examples={EXAMPLES as any} integrations={INTEGRATIONS as any} switches={SWITCHES as any} flashcards={deck.flashcards} quizQuestions={deck.quiz} />;
}
