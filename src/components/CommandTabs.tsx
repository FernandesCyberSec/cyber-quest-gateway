import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CommandList, Command } from "@/components/CommandList";
import { ChevronRight } from "lucide-react";

interface ToolCommands {
  name: string;
  cmdFile: string;
}

interface CommandTabsProps {
  tools: ToolCommands[];
  commandsData: Record<string, Command[]>;
}

export function CommandTabs({ tools, commandsData }: CommandTabsProps) {
  const { t } = useLang();
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const availableTools = tools.filter((tool) => commandsData[tool.cmdFile]?.length > 0);

  if (availableTools.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
        {availableTools.map((tool) => (
          <button
            key={tool.cmdFile}
            onClick={() => setSelectedTool(selectedTool === tool.cmdFile ? null : tool.cmdFile)}
            className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-sm font-medium transition-all duration-200 ${
              selectedTool === tool.cmdFile
                ? "border-primary/40 bg-primary/10 text-primary shadow-sm"
                : "border-border/50 bg-card text-foreground hover:border-primary/30 hover:bg-muted/50"
            }`}
          >
            <span>{tool.name}</span>
            <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${selectedTool === tool.cmdFile ? "rotate-90" : ""}`} />
          </button>
        ))}
      </div>

      {selectedTool && commandsData[selectedTool] && (
        <div className="animate-fade-in">
          <CommandList
            commands={commandsData[selectedTool]}
            titlePt={`${availableTools.find(t2 => t2.cmdFile === selectedTool)?.name} — 50 ${t("Comandos Mais Usados", "Most Used Commands")}`}
            titleEn={`${availableTools.find(t2 => t2.cmdFile === selectedTool)?.name} — 50 Most Used Commands`}
            showCount={50}
            pdfTitlePt={`${availableTools.find(t2 => t2.cmdFile === selectedTool)?.name} — Todos os Comandos`}
            pdfTitleEn={`${availableTools.find(t2 => t2.cmdFile === selectedTool)?.name} — All Commands`}
          />
        </div>
      )}
    </div>
  );
}
