import { useState, useEffect } from "react";

/**
 * Generic hook for fetching and validating JSON data
 * @param path - JSON file path to fetch
 * @param validator - Optional validation/filter function
 */
export function useDataFetch<T>(
  path: string | undefined,
  validator?: (data: unknown[]) => T[]
): { data: T[]; loading: boolean; error: string | null } {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(path, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((raw: unknown) => {
        if (!Array.isArray(raw)) throw new Error("Expected array");
        const validated = validator ? validator(raw) : (raw as T[]);
        setData(validated);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [path]);

  return { data, loading, error };
}
