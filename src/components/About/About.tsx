import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Briefcase } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#f1decb] py-16 md:py-24 px-5 md:px-10 text-[#0d0f0e]"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Intro column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#821f2d]">
              About Me
            </p>
            <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.95] tracking-tight text-[#4a0d18]">
              Behind
              <br />
              The Code.
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-black/80">
              {PROFILE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Achievements */}
            <div className="pt-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4a0d18]">
                <Award className="h-4 w-4 text-[#821f2d]" /> Verified Achievements
              </h3>
              <ul className="mt-3 space-y-2.5">
                {PROFILE.achievements.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[#4a0d18]/15 bg-white/70 p-4 text-sm font-medium text-black/85 shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education & Experience timeline */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4a0d18] mb-5">
                <GraduationCap className="h-4 w-4 text-[#821f2d]" /> Education
              </h3>
              <div className="space-y-4">
                {PROFILE.education.map((edu, idx) => (
                  <motion.div
                    key={edu.institution}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-2xl border border-[#4a0d18]/15 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-lg font-bold text-[#4a0d18]">
                        {edu.institution}
                      </h4>
                      <span className="rounded-full bg-[#4a0d18]/10 px-3 py-1 text-xs font-semibold text-[#4a0d18]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-black/80">
                      {edu.degree}
                    </p>
                    {edu.detail && (
                      <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#821f2d]">
                        {edu.detail}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4a0d18] mb-5">
                <Briefcase className="h-4 w-4 text-[#821f2d]" /> Virtual Experience
              </h3>
              {PROFILE.experience.map((exp) => (
                <div
                  key={exp.role}
                  className="rounded-2xl border border-[#4a0d18]/15 bg-[#4a0d18] p-6 text-[#f1decb] shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white">{exp.org}</h4>
                      <p className="text-sm font-medium text-[#f0d6c6]">{exp.role}</p>
                    </div>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                      {exp.type}
                    </span>
                  </div>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[#f1decb]/90">
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
