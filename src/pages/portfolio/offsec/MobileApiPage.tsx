import ToolPhasesPage, { type Phase } from "../components/ToolPhasesPage";
import { Smartphone, Network, Code2, KeyRound } from "lucide-react";

const PHASES: Phase[] = [
  {
    id: "android", pt: "Análise Android (estática)", en: "Android (static)",
    icon: Smartphone, accent: "primary",
    items: [
      { tool: "mobsf", cmd: "docker run -p 8000:8000 opensecurity/mobile-security-framework-mobsf", pt: "MobSF — análise estática + dinâmica (open-source)", en: "MobSF — static + dynamic analysis (open-source)", level: "basico" },
      { tool: "apktool", cmd: "apktool d app.apk -o out", pt: "Descompila APK para inspecção de manifest e smali", en: "Decompile APK to inspect manifest and smali", level: "intermedio" },
      { tool: "jadx", cmd: "jadx -d out app.apk", pt: "Recupera Java legível a partir do DEX", en: "Recover readable Java from DEX", level: "intermedio" },
    ],
  },
  {
    id: "dynamic", pt: "Instrumentação dinâmica", en: "Dynamic instrumentation",
    icon: Code2, accent: "accent",
    items: [
      { tool: "frida", cmd: "frida -U -n com.app.lab -l hook.js", pt: "Hooks runtime (apenas em apps próprias)", en: "Runtime hooks (own apps only)", level: "avancado" },
      { tool: "objection", cmd: "objection -g com.app.lab explore", pt: "Wrapper Frida com comandos prontos", en: "Frida wrapper with ready commands", level: "intermedio" },
    ],
  },
  {
    id: "api", pt: "API & Web Services", en: "API & Web Services",
    icon: Network, accent: "primary",
    items: [
      { tool: "postman", cmd: "# Coleções + tests scripts (free tier)", pt: "Cliente REST/GraphQL gratuito para fuzzing manual", en: "Free REST/GraphQL client for manual fuzzing", level: "basico" },
      { tool: "graphql-cop", cmd: "graphql-cop -t https://api.lab/graphql", pt: "Audita configuração de endpoints GraphQL", en: "Audit GraphQL endpoint configuration", level: "intermedio" },
      { tool: "kiterunner", cmd: "kr scan https://api.lab -w routes.kite", pt: "Brute-force inteligente de rotas API", en: "Smart API route brute-force", level: "intermedio" },
    ],
  },
  {
    id: "auth", pt: "Tokens & autenticação", en: "Tokens & authentication",
    icon: KeyRound, accent: "accent",
    items: [
      { tool: "jwt_tool", cmd: "jwt_tool eyJ... -T", pt: "Audita JWT (alg=none, key confusion, replay)", en: "Audit JWT (alg=none, key confusion, replay)", level: "intermedio" },
      { tool: "mitmproxy", cmd: "mitmproxy --mode regular@8080", pt: "Proxy TLS interceptor (open-source)", en: "Open-source TLS interception proxy", level: "intermedio" },
    ],
  },
];

export default function MobileApiPage() {
  return (
    <ToolPhasesPage
      toolKey="mobile-api"
      eyebrow="OffSec · Mobile / API"
      titlePt="Mobile & API Pentest"
      titleEn="Mobile & API Pentest"
      descriptionPt="Análise de aplicações móveis (Android) e APIs REST/GraphQL. Apenas em apps/serviços próprios ou autorizados (OWASP MASVS / API Security Top 10)."
      descriptionEn="Mobile app (Android) and REST/GraphQL API testing. Own/authorized apps & services only (OWASP MASVS / API Security Top 10)."
      phases={PHASES}
    />
  );
}
