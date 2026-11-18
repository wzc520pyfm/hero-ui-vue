export const VUE_REPO = "wzc520pyfm/hero-ui-vue";
export const VUE_REPO_URL = `https://github.com/${VUE_REPO}`;

const CACHE_KEY = `github-stars-${VUE_REPO}`;
const DAY = 86_400_000;

export function formatStars(count: number): string {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count.toLocaleString();
}

export function readCachedStars(now = Date.now()): number | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { timestamp?: number; count?: number };
    if (typeof parsed.count !== "number" || typeof parsed.timestamp !== "number") return null;
    if (now - parsed.timestamp > DAY) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return parsed.count;
  } catch {
    return null;
  }
}

export function writeCachedStars(count: number, now = Date.now()) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ count, timestamp: now }));
  } catch {
    /* ignore */
  }
}

/**
 * Public star count for this Vue repository. A private repository returns 404,
 * and the pill then shows the GitHub mark without an invented number.
 */
export async function fetchVueStars(): Promise<number | null> {
  const cached = readCachedStars();
  if (cached != null) return cached;
  const response = await fetch(`https://api.github.com/repos/${VUE_REPO}`);
  if (!response.ok) return null;
  const data = (await response.json()) as { stargazers_count?: number };
  if (typeof data.stargazers_count !== "number") return null;
  writeCachedStars(data.stargazers_count);
  return data.stargazers_count;
}
