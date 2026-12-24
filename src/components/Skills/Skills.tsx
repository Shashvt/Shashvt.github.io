import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../../data/skills';

export const Skills: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedId);

  return (
    <section
      id="skills"
      className="relative bg-[#4a0d18] py-16 md:py-24 px-5 md:px-10 text-white"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0d6c6]">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-6xl uppercase tracking-tight">
              My Tech Stack.
            </h2>
          </div>

          {/* Interactive category filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition ${
                selectedId === 'all'
                  ? 'bg-[#f1decb] text-[#3a0a14]'
                  : 'border border-white/25 bg-white/5 text-white/80 hover:bg-white/15'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition ${
                  selectedId === cat.id
                    ? 'bg-[#f1decb] text-[#3a0a14]'
                    : 'border border-white/25 bg-white/5 text-white/80 hover:bg-white/15'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-[#f0d6c6]/50 hover:bg-white/[0.09]"
            >
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#f0d6c6]">
                {cat.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/15 bg-[#3a0a14]/70 px-3 py-1.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#f1decb] hover:text-[#3a0a14]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
