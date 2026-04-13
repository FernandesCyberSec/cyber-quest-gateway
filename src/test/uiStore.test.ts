import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useUIStore } from "@/store/uiStore";

describe("useUIStore", () => {
  it("should have dark theme by default", () => {
    const { result } = renderHook(() => useUIStore());
    expect(result.current.theme).toBe("dark");
  });

  it("should toggle theme", () => {
    const { result } = renderHook(() => useUIStore());
    act(() => result.current.setTheme("light"));
    expect(result.current.theme).toBe("light");
    act(() => result.current.setTheme("dark"));
    expect(result.current.theme).toBe("dark");
  });
});
