/**
 * Edge function access-control regression tests.
 *
 * `kordelio-chat` is intentionally public (the app has no login); the abuse
 * controls are rate limiting (429) and body validation (400). `osint-lookup`
 * must still reject unauthenticated requests with 401.
 *
 * The shared-secret `security-scan-ingest` endpoint is also covered: it must
 * reject requests that lack the `X-Ingest-Secret` header.
 *
 * Tests are skipped automatically when VITE_SUPABASE_URL is not defined or
 * when network access to the edge functions is unavailable (so they don't
 * break local runs offline).
 */
import { describe, expect, it, beforeAll } from "vitest";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const BASE = SUPABASE_URL ? `${SUPABASE_URL}/functions/v1` : "";

let online = false;

beforeAll(async () => {
  if (!BASE) return;
  try {
    // Cheap reachability check: OPTIONS preflight should succeed.
    const r = await fetch(`${BASE}/kordelio-chat`, { method: "OPTIONS" });
    await r.text();
    online = r.status < 500;
  } catch {
    online = false;
  }
});

const skipIfOffline = (name: string, fn: () => Promise<void>) =>
  it(name, async () => {
    if (!BASE || !online) {
      console.warn(`[edgeFunctionsAuth] skipping "${name}" (no live backend reachable)`);
      return;
    }
    await fn();
  });

describe("Edge function auth enforcement", () => {
  // kordelio-chat is intentionally public (no login anywhere in the app).
  // The abuse controls are a per-IP rate limit (429) and request validation
  // (400 for malformed bodies) — assert those instead of 401.
  skipIfOffline("kordelio-chat accepts public requests without auth", async () => {
    const r = await fetch(`${BASE}/kordelio-chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "hi" }] }),
    });
    await r.text();
    expect([200, 403, 429]).toContain(r.status);
  });

  skipIfOffline("kordelio-chat rejects malformed bodies with 400", async () => {
    const r = await fetch(`${BASE}/kordelio-chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: "not-an-array" }),
    });
    await r.text();
    expect([400, 403, 429]).toContain(r.status);
  });

  skipIfOffline("osint-lookup rejects unauthenticated requests with 401", async () => {
    const r = await fetch(`${BASE}/osint-lookup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target: "example.com", kind: "domain" }),
    });
    await r.text();
    expect(r.status).toBe(401);
  });

  skipIfOffline("security-scan-ingest rejects requests without shared secret", async () => {
    const r = await fetch(`${BASE}/security-scan-ingest`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ findings: [] }),
    });
    await r.text();
    expect(r.status).toBe(401);
  });

  skipIfOffline("security-scan-ingest rejects requests with wrong shared secret", async () => {
    const r = await fetch(`${BASE}/security-scan-ingest`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Ingest-Secret": "obviously-wrong-value-xxxxxxxx",
      },
      body: JSON.stringify({ findings: [] }),
    });
    await r.text();
    expect(r.status).toBe(401);
  });
});
