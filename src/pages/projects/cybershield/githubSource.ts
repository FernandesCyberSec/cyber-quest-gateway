/** Read public upstream files without retaining a browser HTTP-cache copy. */
export const GITHUB_REFRESH_OPTIONS = {
  staleTime: 0,
  gcTime: 5 * 60 * 1000,
  refetchOnMount: "always" as const,
  refetchOnWindowFocus: "always" as const,
  refetchInterval: 60 * 1000,
  retry: 1,
};

export async function fetchGithubText(url: string, signal?: AbortSignal): Promise<string> {
  const response = await fetch(url, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  return response.text();
}

export function parseProjectVersion(readme: string): string {
  const heading = readme.split(/\r?\n/).find(line => /^#\s/.test(line));
  const version = heading?.match(/CyberShield DFIR\s+(v\d+\.\d+(?:\.\d+)?(?:-[\w.-]+)?)/)?.[1];
  if (!version) throw new Error("Versão não identificada no README do GitHub");
  return version;
}
