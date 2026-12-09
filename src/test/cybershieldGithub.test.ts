import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchGithubText, GITHUB_REFRESH_OPTIONS, parseProjectVersion } from "@/pages/projects/cybershield/githubSource";

afterEach(() => vi.unstubAllGlobals());
describe("Current GitHub version", () => {
  it("reads the actual upstream version instead of v4.6", () => {
    expect(parseProjectVersion("# 🛡️ CyberShield DFIR v4.16 — Educational Console")).toBe("v4.16");
  });
  it("automatically accepts a future version", () => {
    expect(parseProjectVersion("# CyberShield DFIR v5.2.1 — Console")).toBe("v5.2.1");
  });
  it("does not invent an old fallback version on invalid content", () => {
    expect(() => parseProjectVersion("# Repository unavailable")).toThrow();
  });
  it("rechecks on every visit and focus rather than caching indefinitely", () => {
    expect(GITHUB_REFRESH_OPTIONS.staleTime).toBe(0);
    expect(GITHUB_REFRESH_OPTIONS.refetchOnMount).toBe("always");
    expect(GITHUB_REFRESH_OPTIONS.refetchOnWindowFocus).toBe("always");
    expect(GITHUB_REFRESH_OPTIONS.refetchInterval).toBe(60000);
  });
  it("bypasses HTTP cache when retrieving current public files", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("# CyberShield DFIR v4.16"));
    vi.stubGlobal("fetch", fetchMock);
    const controller = new AbortController();
    const url = "https://raw.githubusercontent.com/FernandesCyberSec/cybershield-dfir/main/README.md";
    expect(await fetchGithubText(url, controller.signal)).toBe("# CyberShield DFIR v4.16");
    expect(fetchMock).toHaveBeenCalledWith(url, { cache: "no-store", signal: controller.signal });
  });
  it("reports failed upstream requests instead of claiming an outdated version is current", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Unavailable", { status: 503 })));
    await expect(fetchGithubText("https://example.org/file")).rejects.toThrow("GitHub HTTP 503");
  });
});
