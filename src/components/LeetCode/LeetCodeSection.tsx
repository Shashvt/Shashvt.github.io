import React, { useEffect, useState } from 'react';
import { Code2, ExternalLink, Linkedin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking?: number;
}

export const LeetCodeSection: React.FC = () => {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`https://leetcode-stats-api.herokuapp.com/${encodeURIComponent(PROFILE.leetcodeUsername)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('unavailable'))))
      .then((data) => {
        if (!active) return;
        if (data && data.status === 'success' && typeof data.totalSolved === 'number') {
          setStats({
            totalSolved: data.totalSolved,
            easySolved: data.easySolved,
            mediumSolved: data.mediumSolved,
            hardSolved: data.hardSolved,
            ranking: data.ranking,
          });
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="coding"
      className="relative bg-[#3a0a14] py-20 px-5 md:px-10 text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Problem Solving / LeetCode card */}
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-8">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1decb] text-[#3a0a14]">
              <Code2 className="h-5 w-5" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
              Algorithmic Practice
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl uppercase tracking-tight">
              Solving One Problem At A Time.
            </h2>

            {loading ? (
              <div className="mt-4 h-16 animate-pulse rounded-xl bg-white/10" />
            ) : stats ? (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-white/60">Total</p>
                  <p className="font-display text-2xl text-[#f1decb]">{stats.totalSolved}</p>
                </div>
                <div className="rounded-xl bg-emerald-500/15 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-emerald-300">Easy</p>
                  <p className="font-display text-2xl text-emerald-200">{stats.easySolved}</p>
                </div>
                <div className="rounded-xl bg-amber-500/15 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-amber-300">Medium</p>
                  <p className="font-display text-2xl text-amber-200">{stats.mediumSolved}</p>
                </div>
                <div className="rounded-xl bg-rose-500/15 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-rose-300">Hard</p>
                  <p className="font-display text-2xl text-rose-200">{stats.hardSolved}</p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Verified on resume: solved <strong className="text-[#f1decb]">400+ CodeChef problems</strong> covering SQL and Data Structures and Algorithms. Live LeetCode statistics are currently unavailable—view my profile directly below.
              </p>
            )}
          </div>

          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#f1decb]/40 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f1decb] transition hover:bg-[#f1decb] hover:text-[#3a0a14]"
          >
            Visit LeetCode <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* LinkedIn card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#f1decb]/20 bg-[#f1decb] p-8 text-[#0d0f0e]">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4a0d18] text-[#f1decb]">
              <Linkedin className="h-5 w-5" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#821f2d]">
              Professional Network
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#4a0d18]">
              Let&apos;s Connect Professionally.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-black/80">
              Connect on LinkedIn to discuss software engineering opportunities, full-stack collaboration, or database systems work.
            </p>
          </div>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#4a0d18] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f1decb] transition hover:bg-[#6b0d21]"
          >
            Connect on LinkedIn <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
