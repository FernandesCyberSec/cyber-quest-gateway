import { useQuery } from "@tanstack/react-query";
import { RULES_URL, isSigmaRuleArray } from "./detection";
import { fetchGithubText, GITHUB_REFRESH_OPTIONS } from "./githubSource";
import type { SigmaRule } from "./types";

/** Refresh public main-branch rules on each visit, focus and active minute. */
export function useSigmaRules() {
  return useQuery<SigmaRule[]>({
    queryKey: ["cybershield-sigma-rules"],
    queryFn: async ({ signal }) => {
      const data: unknown = JSON.parse(await fetchGithubText(RULES_URL, signal));
      if (!isSigmaRuleArray(data)) throw new Error("Formato inesperado");
      return data;
    },
    ...GITHUB_REFRESH_OPTIONS,
  });
}
