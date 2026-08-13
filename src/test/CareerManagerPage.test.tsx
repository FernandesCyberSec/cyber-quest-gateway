import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import CareerManagerPage from "@/pages/CareerManagerPage";

const mockUser = { id: "user-123", email: "test@example.com" };

const { mockSingle, mockUpdate, mockFrom } = vi.hoisted(() => {
  const mockSingle: Mock = vi.fn();
  const mockEq: Mock = vi.fn(() => ({ single: mockSingle }));
  const mockSelect: Mock = vi.fn(() => ({ eq: mockEq }));
  const mockUpdate: Mock = vi.fn(() => ({ eq: mockEq }));
  const mockFrom: Mock = vi.fn(() => ({
    select: mockSelect,
    update: mockUpdate,
  }));
  return { mockSingle, mockUpdate, mockFrom };
});

vi.mock("@/shared/hooks/useAuth", () => ({
  useAuth: () => ({ user: mockUser, isAdmin: false, loading: false }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: mockFrom,
    auth: {
      getSession: vi.fn(() => Promise.resolve({ data: { session: { user: mockUser } } })),
      onAuthStateChange: vi.fn(() => ({ subscription: { unsubscribe: vi.fn() } })),
    },
  },
}));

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
    mockSingle.mockResolvedValue({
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
    mockUpdate.mockReturnValue({ eq: vi.fn(() => Promise.resolve({ error: null })) });
    render(<CareerManagerPage />, { wrapper: Wrapper });
    await waitFor(() => expect(screen.getByDisplayValue("Tester")).toBeInTheDocument());

    const nameInput = screen.getByDisplayValue("Tester");
    fireEvent.change(nameInput, { target: { value: "UpdatedTester" } });

    const saveBtn = screen.getByRole("button", { name: /Guardar perfil|Save profile/ });
    fireEvent.click(saveBtn);

    await waitFor(() => expect(mockUpdate).toHaveBeenCalled());
  });
});
