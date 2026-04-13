import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CommandList, Command } from "@/components/CommandList";
import { LanguageProvider } from "@/contexts/LanguageContext";

const mockCommands: Command[] = [
  { cmd: "nmap -sV", descPt: "Deteção de versão", descEn: "Version detection" },
  { cmd: "nmap -O", descPt: "Deteção de SO", descEn: "OS detection" },
];

describe("CommandList", () => {
  it("renders commands", () => {
    render(
      <LanguageProvider>
        <CommandList commands={mockCommands} titlePt="Comandos" titleEn="Commands" />
      </LanguageProvider>
    );
    expect(screen.getByText("nmap -sV")).toBeInTheDocument();
    expect(screen.getByText("nmap -O")).toBeInTheDocument();
  });

  it("returns null for empty commands", () => {
    const { container } = render(
      <LanguageProvider>
        <CommandList commands={[]} titlePt="Vazio" titleEn="Empty" />
      </LanguageProvider>
    );
    expect(container.innerHTML).toBe("");
  });

  it("shows download button", () => {
    render(
      <LanguageProvider>
        <CommandList commands={mockCommands} titlePt="Comandos" titleEn="Commands" />
      </LanguageProvider>
    );
    expect(screen.getByText("Download PDF")).toBeInTheDocument();
  });
});
