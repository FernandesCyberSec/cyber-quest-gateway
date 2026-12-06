import { useQuery } from "@tanstack/react-query";
import { RULES_URL, isSigmaRuleArray } from "./detection";
import type { SigmaRule } from "./types";

/** Fetched once per session from GitHub and cached by React Query. */
export function useSigmaRules() {
  return useQuery<SigmaRule[]>({
    queryKey: ["cybershield-sigma-rules"],
    queryFn: async () => {
      const r = await fetch(RULES_URL);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data: unknown = await r.json();
      if (!isSigmaRuleArray(data)) throw new Error("Formato inesperado");
      return data;
    },
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
