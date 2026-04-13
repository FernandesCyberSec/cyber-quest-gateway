import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useDataFetch } from "@/shared/hooks/useDataFetch";

describe("useDataFetch", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns empty data when no path", () => {
    const { result } = renderHook(() => useDataFetch<string>(undefined));
    expect(result.current.data).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("fetches and returns data", async () => {
    const mockData = [{ id: 1 }, { id: 2 }];
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockData),
      } as Response)
    ));

    const { result } = renderHook(() => useDataFetch<{ id: number }>("/test.json"));
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    expect(result.current.data).toEqual(mockData);
    vi.unstubAllGlobals();
  });

  it("handles HTTP errors", async () => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({ ok: false, status: 404 } as Response)
    ));

    const { result } = renderHook(() => useDataFetch("/bad.json"));
    
    await waitFor(() => {
      expect(result.current.error).toBe("HTTP 404");
    });
    vi.unstubAllGlobals();
  });

  it("handles non-array responses", async () => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ not: "array" }),
      } as Response)
    ));

    const { result } = renderHook(() => useDataFetch("/obj.json"));
    
    await waitFor(() => {
      expect(result.current.error).toBe("Expected array");
    });
    vi.unstubAllGlobals();
  });
});
