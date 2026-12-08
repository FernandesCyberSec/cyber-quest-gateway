// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://cyberprostudent.life";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Public, indexable routes. Auth, admin, /reports/*, and dynamic :param routes are omitted.
const entries: SitemapEntry[] = [
  { path: "/projetos/cybershield-dfir", changefreq: "monthly", priority: "0.8" },
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/legislacao", changefreq: "monthly", priority: "0.9" },
  { path: "/cyber-risk-assessment", changefreq: "monthly", priority: "0.8" },
  { path: "/cyber-risk-management", changefreq: "monthly", priority: "0.8" },
  { path: "/siem", changefreq: "monthly", priority: "0.9" },
  { path: "/programacao", changefreq: "monthly", priority: "0.8" },
  { path: "/ferramentas", changefreq: "monthly", priority: "0.8" },
  { path: "/ferramentas-gratuitas", changefreq: "monthly", priority: "0.8" },
  { path: "/kali-parrot", changefreq: "monthly", priority: "0.7" },
  { path: "/redes", changefreq: "monthly", priority: "0.8" },
  { path: "/windows-server", changefreq: "monthly", priority: "0.8" },
  { path: "/wazuh", changefreq: "monthly", priority: "0.8" },
  { path: "/wazuh/instalacao", changefreq: "monthly", priority: "0.7" },
  { path: "/wazuh/dashboards", changefreq: "monthly", priority: "0.7" },
  { path: "/wazuh/regras", changefreq: "monthly", priority: "0.7" },
  { path: "/wazuh/checklist", changefreq: "monthly", priority: "0.6" },
  { path: "/wazuh/estudo", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/nis2-lead-implementer", changefreq: "monthly", priority: "0.8" },
  { path: "/portfolio/homelab", changefreq: "monthly", priority: "0.6" },
  { path: "/cursos", changefreq: "monthly", priority: "0.9" },
  { path: "/certificacoes", changefreq: "monthly", priority: "0.9" },
  { path: "/osint", changefreq: "monthly", priority: "0.9" },
  { path: "/grc", changefreq: "monthly", priority: "0.9" },
  { path: "/kordelio", changefreq: "weekly", priority: "0.7" },
  { path: "/soc", changefreq: "monthly", priority: "0.7" },
  { path: "/install", changefreq: "yearly", priority: "0.3" },

  // Portfolio
  { path: "/portfolio", changefreq: "monthly", priority: "0.7" },
  { path: "/portfolio/junior-edge", changefreq: "monthly", priority: "0.6" },
  { path: "/portfolio/smart-cities", changefreq: "monthly", priority: "0.6" },
  { path: "/portfolio/edr/dashboard", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/edr/workflow", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/edr/threats", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/network/cli", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/network/vlans", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/network/portsec", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/arsenal/pentest", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/arsenal/logs", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/arsenal/cve-lab", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/siem/dashboard", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/vulnmgmt", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/ir/timeline", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/anomaly", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/blueteam/threat-hunting", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/blueteam/detection-engineering", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/blueteam/forensics", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/blueteam/purple-teaming", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/offsec/web-pentest", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/offsec/ad-attacks", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/offsec/wireless", changefreq: "monthly", priority: "0.5" },
  { path: "/portfolio/offsec/mobile-api", changefreq: "monthly", priority: "0.5" },

  // GRC Center
  { path: "/grc-center", changefreq: "monthly", priority: "0.8" },
  { path: "/grc-center/iso27001", changefreq: "monthly", priority: "0.7" },
  { path: "/grc-center/nist", changefreq: "monthly", priority: "0.7" },
  { path: "/grc-center/nis2", changefreq: "monthly", priority: "0.7" },
  { path: "/grc-center/gdpr", changefreq: "monthly", priority: "0.7" },
  { path: "/grc-center/iec62443", changefreq: "monthly", priority: "0.7" },
  { path: "/grc-center/risk-register", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/risk-matrix", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/threat-modeling", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/phishing", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/tprm", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/cybercrime", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/bia", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/drp", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/iso22301", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/awareness", changefreq: "monthly", priority: "0.6" },
  { path: "/grc-center/comparator", changefreq: "monthly", priority: "0.6" },

  // OSINT Center
  { path: "/osint-center", changefreq: "monthly", priority: "0.8" },
  { path: "/osint-center/dns", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/subdomains", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/shodan", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/ssl", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/asn", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/social", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/email", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/breach", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/dorks", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/metadata", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/ioc", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/misp", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/mitre", changefreq: "monthly", priority: "0.6" },
  { path: "/osint-center/exposure", changefreq: "monthly", priority: "0.6" },
];

function urlBlock(loc: string, alt: { hreflang: string; href: string }[], e: SitemapEntry) {
  return [
    `  <url>`,
    `    <loc>${loc}</loc>`,
    ...alt.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`),
    e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
    e.priority ? `    <priority>${e.priority}</priority>` : null,
    `  </url>`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Language-specific sitemap. PT lives at the bare path, EN under the /en prefix;
 * every entry declares both alternates plus x-default (PT) for hreflang.
 * No <lastmod>: the project has no authoritative per-page change timestamp.
 */
function generateSitemap(items: SitemapEntry[], lang: "pt" | "en") {
  const urls = items.map((e) => {
    const pt = `${BASE_URL}${e.path}`;
    const en = `${BASE_URL}/en${e.path === "/" ? "" : e.path}`;
    return urlBlock(lang === "pt" ? pt : en, [
      { hreflang: "pt-PT", href: pt },
      { hreflang: "en", href: en },
      { hreflang: "x-default", href: pt },
    ], e);
  });
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

function generateIndex(files: string[]) {
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...files.map((f) => `  <sitemap>\n    <loc>${BASE_URL}/${f}</loc>\n  </sitemap>`),
    `</sitemapindex>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap-pt.xml"), generateSitemap(entries, "pt"));
writeFileSync(resolve("public/sitemap-en.xml"), generateSitemap(entries, "en"));
writeFileSync(resolve("public/sitemap.xml"), generateIndex(["sitemap-pt.xml", "sitemap-en.xml"]));
console.log(`sitemap index + pt/en sitemaps written (${entries.length} entries each)`);
