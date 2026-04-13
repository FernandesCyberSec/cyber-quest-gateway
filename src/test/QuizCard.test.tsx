import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { QuizCard, QuizQuestion } from "@/components/QuizCard";
import { LanguageProvider } from "@/contexts/LanguageContext";

const mockQuestions: QuizQuestion[] = [
  {
    questionPt: "Qual é o protocolo seguro?",
    questionEn: "Which is the secure protocol?",
    options: [
      { pt: "HTTP", en: "HTTP" },
      { pt: "HTTPS", en: "HTTPS" },
      { pt: "FTP", en: "FTP" },
    ],
    correctIndex: 1,
    explanationPt: "HTTPS usa TLS.",
    explanationEn: "HTTPS uses TLS.",
  },
  {
    questionPt: "Porta SSH?",
    questionEn: "SSH port?",
    options: [
      { pt: "21", en: "21" },
      { pt: "22", en: "22" },
    ],
    correctIndex: 1,
    explanationPt: "SSH usa porta 22.",
    explanationEn: "SSH uses port 22.",
  },
];

function renderQuiz(props: Partial<React.ComponentProps<typeof QuizCard>> = {}) {
  return render(
    <LanguageProvider>
      <QuizCard
        questions={mockQuestions}
        titlePt="Quiz Teste"
        titleEn="Test Quiz"
        sessionSize={2}
        {...props}
      />
    </LanguageProvider>
  );
}

describe("QuizCard", () => {
  it("renders the quiz title", () => {
    renderQuiz();
    expect(screen.getByText("Quiz Teste")).toBeInTheDocument();
  });

  it("shows question text", () => {
    renderQuiz();
    expect(screen.getByText("Qual é o protocolo seguro?")).toBeInTheDocument();
  });

  it("shows options", () => {
    renderQuiz();
    expect(screen.getByText("HTTP")).toBeInTheDocument();
    expect(screen.getByText("HTTPS")).toBeInTheDocument();
    expect(screen.getByText("FTP")).toBeInTheDocument();
  });

  it("highlights correct answer on selection", () => {
    renderQuiz();
    fireEvent.click(screen.getByText("HTTPS"));
    expect(screen.getByText("HTTPS uses TLS.").textContent || screen.getByText("HTTPS usa TLS.")).toBeTruthy();
  });

  it("shows next button after answering", () => {
    renderQuiz();
    fireEvent.click(screen.getByText("HTTP"));
    expect(screen.getByText("Próxima")).toBeInTheDocument();
  });

  it("returns null when no questions", () => {
    const { container } = render(
      <LanguageProvider>
        <QuizCard questions={[]} titlePt="Vazio" titleEn="Empty" />
      </LanguageProvider>
    );
    expect(container.innerHTML).toBe("");
  });

  it("shows loading state with jsonPath", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderQuiz({ questions: undefined, jsonPath: "/quiz-data/test.json" });
    expect(screen.getByText("A carregar perguntas…")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });
});
