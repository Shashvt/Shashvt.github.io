import React, { useEffect, useState } from 'react';
import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { fetchGitHubData, GitHubProfile, GitHubRepo } from '../../services/github';

export const GitHubActivity: React.FC = () => {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchGitHubData(PROFILE.githubUsername)
      .then((data) => {
        if (!active) return;
        setProfile(data.profile);
        setRepos(data.repos.filter((r) => !r.fork).slice(0, 6));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to load live GitHub data right now.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative bg-gradient-to-b from-[#4a0d18] to-[#3a0a14] py-16 md:py-24 px-5 md:px-10 text-white"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
              Open Source & Repositories
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-6xl uppercase tracking-tight">
              Built In Public.
            </h2>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f1decb] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#3a0a14] transition hover:bg-white"
          >
            <Github className="h-4 w-4" /> View all repositories
          </a>
        </div>

        {profile && (
          <div className="mt-8 inline-flex items-center gap-6 rounded-2xl border border-white/15 bg-white/[0.06] px-7 py-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-white/60">Public Repositories</p>
              <p className="font-display text-3xl text-[#f1decb]">{profile.public_repos}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 animate-pulse rounded-2xl border border-white/10 bg-white/5"
              />
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm text-white/80">
            <p>{error}</p>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#f0d6c6] underline underline-offset-4"
            >
              Visit github.com/{PROFILE.githubUsername} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-5 transition hover:-translate-y-1 hover:border-[#f0d6c6]/50 hover:bg-white/[0.09]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-white group-hover:text-[#f1decb] transition-colors">
                      {repo.name}
                    </h3>
                    <ExternalLink className="h-4 w-4 shrink-0 text-white/40 group-hover:text-[#f1decb]" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/70">
                    {repo.description || 'Repository hosted on GitHub.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs text-white/60">
                  <span className="font-medium text-[#f0d6c6]">
                    {repo.language || 'Code'}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
