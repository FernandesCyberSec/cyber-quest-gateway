// OSINT lookup edge function — DNS over HTTPS (Google) + RDAP (IANA)
// No API keys required. Read-only public sources. Requires a signed-in user.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const DOMAIN_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const IPV4_RE = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d?\d)$/;

async function dohQuery(name: string, type: string) {
  const url = `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`;
  const r = await fetch(url, { headers: { Accept: "application/dns-json" } });
  if (!r.ok) return { type, error: `DoH ${type} ${r.status}` };
  const data = await r.json();
  return {
    type,
    status: data.Status,
    answers: (data.Answer || []).map((a: { name: string; type: number; TTL: number; data: string }) => ({
      name: a.name, ttl: a.TTL, value: a.data,
    })),
  };
}

async function rdapDomain(domain: string) {
  const r = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`);
  if (!r.ok) return { error: `RDAP ${r.status}` };
  const d = await r.json();
  const events = (d.events || []).map((e: { eventAction: string; eventDate: string }) => ({
    action: e.eventAction, date: e.eventDate,
  }));
  const nameservers = (d.nameservers || []).map((n: { ldhName: string }) => n.ldhName);
  const entities = (d.entities || []).map((e: { roles?: string[]; vcardArray?: unknown[] }) => ({
    roles: e.roles || [],
  }));
  return {
    handle: d.handle, ldhName: d.ldhName, status: d.status,
    events, nameservers, entities,
  };
}

async function rdapIp(ip: string) {
  const r = await fetch(`https://rdap.org/ip/${encodeURIComponent(ip)}`);
  if (!r.ok) return { error: `RDAP ${r.status}` };
  const d = await r.json();
  return {
    handle: d.handle, name: d.name, country: d.country,
    startAddress: d.startAddress, endAddress: d.endAddress,
    cidr: (d.cidr0_cidrs || []).map((c: { v4prefix?: string; v6prefix?: string; length: number }) =>
      `${c.v4prefix || c.v6prefix}/${c.length}`),
    status: d.status,
    events: (d.events || []).map((e: { eventAction: string; eventDate: string }) => ({
      action: e.eventAction, date: e.eventDate,
    })),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // --- Authentication: require a valid signed-in user JWT ---
  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return json({ error: "Unauthorized" }, 401);
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_ANON_KEY") ?? "",
  );
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
  if (claimsError || !claimsData?.claims?.sub) {
    return json({ error: "Unauthorized" }, 401);
  }

  let body: { target?: string; kind?: "domain" | "ip" };
  try { body = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }

  const target = (body.target || "").trim().toLowerCase();
  if (!target || target.length > 253) return json({ error: "invalid_target" }, 400);

  const isIp = IPV4_RE.test(target);
  const isDomain = DOMAIN_RE.test(target);
  if (!isIp && !isDomain) return json({ error: "target_must_be_domain_or_ipv4" }, 400);

  try {
    if (isIp) {
      const rdap = await rdapIp(target);
      return json({ kind: "ip", target, rdap });
    }
    const [a, aaaa, mx, ns, txt, rdap] = await Promise.all([
      dohQuery(target, "A"),
      dohQuery(target, "AAAA"),
      dohQuery(target, "MX"),
      dohQuery(target, "NS"),
      dohQuery(target, "TXT"),
      rdapDomain(target),
    ]);
    return json({ kind: "domain", target, dns: { a, aaaa, mx, ns, txt }, rdap });
  } catch (e) {
    console.error("OSINT lookup error:", e);
    return json({ error: "lookup_failed" }, 500);
  }
});
