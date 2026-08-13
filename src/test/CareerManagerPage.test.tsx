import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import CareerManagerPage from "@/pages/CareerManagerPage";

const mockUser = { id: "user-123", email: "test@example.com" };

vi.mock("@/shared/hooks/useAuth", () => ({
  useAuth: () => ({ user: mockUser, isAdmin: false, loading: false }),
}));

vi.mock("@/integrations/supabase/client", () => {
  const mockSingle = vi.fn();
  const mockEq = vi.fn(() => ({ single: mockSingle }));
  const mockSelect = vi.fn(() => ({ eq: mockEq }));
  const mockUpdate = vi.fn(() => ({ eq: mockEq }));
  const mockFrom = vi.fn(() => ({
    select: mockSelect,
    update: mockUpdate,
  }));

  return {
    supabase: {
      from: mockFrom,
      auth: {
        getSession: vi.fn(() => Promise.resolve({ data: { session: { user: mockUser } } })),
        onAuthStateChange: vi.fn(() => ({ subscription: { unsubscribe: vi.fn() } })),
      },
    },
    __mockSingle: mockSingle,
    __mockUpdate: mockUpdate,
  };
});

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter>
      <LanguageProvider>{children}</LanguageProvider>
    </MemoryRouter>
  );
}

describe("CareerManagerPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    const { __mockSingle } = vi.mocked(await import("@/integrations/supabase/client")) as any;
    __mockSingle.mockResolvedValue({
      data: {
        id: "p1",
        user_id: mockUser.id,
        display_name: "Tester",
        bio: "Goal",
        area_interesse: "SOC / Blue Team",
        empresa_alvo: "MSSP",
      },
      error: null,
    });
  });

  it("renders the career manager heading", async () => {
    render(<CareerManagerPage />, { wrapper: Wrapper });
    await waitFor(() => expect(screen.getByText(/Gestor de Carreira|Career Manager/)).toBeInTheDocument());
  });

  it("loads and displays profile fields", async () => {
    render(<CareerManagerPage />, { wrapper: Wrapper });
    await waitFor(() => expect(screen.getByDisplayValue("Tester")).toBeInTheDocument());
    expect(screen.getByDisplayValue("Goal")).toBeInTheDocument();
    expect(screen.getByDisplayValue("MSSP")).toBeInTheDocument();
  });

  it("shows suggestions when an interest area is selected", async () => {
    render(<CareerManagerPage />, { wrapper: Wrapper });
    await waitFor(() => expect(screen.getByDisplayValue("Tester")).toBeInTheDocument());
    expect(screen.getByText(/Sugestões para a tua área|Suggestions for your area/)).toBeInTheDocument();
  });

  it("saves profile updates", async () => {
    const { __mockUpdate } = vi.mocked(await import("@/integrations/supabase/client")) as any;
    __mockUpdate.mockReturnValue({ eq: vi.fn(() => Promise.resolve({ error: null })) });

    render(<CareerManagerPage />, { wrapper: Wrapper });
    await waitFor(() => expect(screen.getByDisplayValue("Tester")).toBeInTheDocument());

    const nameInput = screen.getByDisplayValue("Tester");
    fireEvent.change(nameInput, { target: { value: "Updated Tester" } });

    const saveBtn = screen.getByRole("button", { name: /Guardar perfil|Save profile/ });
    fireEvent.click(saveBtn);

    await waitFor(() => expect(__mockUpdate).toHaveBeenCalled());
  });
});
