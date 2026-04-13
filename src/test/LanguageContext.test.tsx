import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";

function TestComponent() {
  const { t, lang, setLang } = useLang();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="text">{t("Olá", "Hello")}</span>
      <button onClick={() => setLang("en")}>EN</button>
    </div>
  );
}

describe("LanguageContext", () => {
  it("defaults to Portuguese", () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    expect(screen.getByTestId("lang").textContent).toBe("pt");
    expect(screen.getByTestId("text").textContent).toBe("Olá");
  });

  it("switches to English", () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    fireEvent.click(screen.getByText("EN"));
    expect(screen.getByTestId("lang").textContent).toBe("en");
    expect(screen.getByTestId("text").textContent).toBe("Hello");
  });

  it("throws outside provider", () => {
    expect(() => render(<TestComponent />)).toThrow();
  });
});
