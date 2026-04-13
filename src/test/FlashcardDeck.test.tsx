import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FlashcardDeck, Flashcard } from "@/components/FlashcardDeck";
import { LanguageProvider } from "@/contexts/LanguageContext";

const mockCards: Flashcard[] = [
  { frontPt: "Frente 1", frontEn: "Front 1", backPt: "Verso 1", backEn: "Back 1" },
  { frontPt: "Frente 2", frontEn: "Front 2", backPt: "Verso 2", backEn: "Back 2" },
];

function renderDeck(cards = mockCards) {
  return render(
    <LanguageProvider>
      <FlashcardDeck cards={cards} titlePt="Teste" titleEn="Test" />
    </LanguageProvider>
  );
}

describe("FlashcardDeck", () => {
  it("renders title and counter", () => {
    renderDeck();
    expect(screen.getByText("Teste")).toBeInTheDocument();
    expect(screen.getByText("1/2")).toBeInTheDocument();
  });

  it("shows front of first card", () => {
    renderDeck();
    expect(screen.getByText("Frente 1")).toBeInTheDocument();
  });

  it("flips card on click", () => {
    renderDeck();
    fireEvent.click(screen.getByText("Frente 1"));
    expect(screen.getByText("Verso 1")).toBeInTheDocument();
  });

  it("returns null for empty cards", () => {
    const { container } = render(
      <LanguageProvider>
        <FlashcardDeck cards={[]} titlePt="Vazio" titleEn="Empty" />
      </LanguageProvider>
    );
    expect(container.innerHTML).toBe("");
  });
});
