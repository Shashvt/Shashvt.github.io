export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

const CACHE_KEY = 'shashvt_gh_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedData {
  timestamp: number;
  profile: GitHubProfile;
  repos: GitHubRepo[];
}

export async function fetchGitHubData(username: string): Promise<{
  profile: GitHubProfile;
  repos: GitHubRepo[];
}> {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed: CachedData = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
        return { profile: parsed.profile, repos: parsed.repos };
      }
    }
  } catch {
    // Ignore storage errors
  }

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { Accept: 'application/vnd.github+json' },
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?sort=updated&per_page=9&type=owner`,
      {
        headers: { Accept: 'application/vnd.github+json' },
      }
    ),
  ]);

  if (!profileRes.ok || !reposRes.ok) {
    throw new Error('GitHub API request failed');
  }

  const profile: GitHubProfile = await profileRes.json();
  const repos: GitHubRepo[] = await reposRes.json();

  try {
    const payload: CachedData = {
      timestamp: Date.now(),
      profile,
      repos,
    };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }

  return { profile, repos };
}
