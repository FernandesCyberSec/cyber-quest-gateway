import { useQuery } from "@tanstack/react-query";
import { fetchGithubText, GITHUB_REFRESH_OPTIONS, parseProjectVersion } from "./githubSource";

const README_URL = "https://raw.githubusercontent.com/FernandesCyberSec/cybershield-dfir/main/README.md";

export function useGithubVersion() {
  return useQuery({
    queryKey: ["cybershield-github-version"],
    queryFn: async ({ signal }) => parseProjectVersion(await fetchGithubText(README_URL, signal)),
    ...GITHUB_REFRESH_OPTIONS,
  });
}
