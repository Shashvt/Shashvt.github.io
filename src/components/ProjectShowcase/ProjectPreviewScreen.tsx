import React from 'react';
import { Activity, Database, Layers, ShieldAlert, Gamepad2, Lock } from 'lucide-react';
import { ProjectItem } from '../../data/projects';

interface ProjectPreviewScreenProps {
  project: ProjectItem;
}

export const ProjectPreviewScreen: React.FC<ProjectPreviewScreenProps> = ({ project }) => {
  return (
    <div
      className={`relative flex h-full min-h-[250px] sm:min-h-[290px] w-full flex-col justify-between bg-gradient-to-br ${project.accentGradient} p-3.5 sm:p-6 text-white`}
    >
      {/* Top chrome bar */}
      <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-1.5 uppercase tracking-wider">{project.id}.app</span>
        </div>
        <span>{project.year}</span>
      </div>

      {/* Center visual specific to project type */}
      {project.previewType === 'telemetry' && (
        <div className="my-auto grid grid-cols-12 gap-2.5 sm:gap-3 py-2.5">
          <div className="col-span-12 sm:col-span-8 rounded-lg border border-white/10 bg-black/35 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#f0d6c6]">
                <Database className="h-3 w-3" /> pg_stat_statements Attribution
              </span>
              <span className="hidden sm:inline text-[9px] uppercase tracking-wider text-white/50">
                conceptual view
              </span>
            </div>
            <div className="space-y-1.5">
              {['tenant_alpha', 'tenant_beta', 'tenant_gamma', 'unattributed'].map((t, i) => (
                <div key={t} className="space-y-0.5">
                  <div className="flex justify-between text-[10px] font-mono text-white/75">
                    <span>{t}</span>
                    <span className="text-[9px]">{i === 0 ? 'noisy-neighbour' : 'baseline'}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        i === 0
                          ? 'bg-rose-500 w-4/5'
                          : i === 1
                          ? 'bg-[#f0d6c6] w-2/5'
                          : i === 2
                          ? 'bg-emerald-400 w-1/4'
                          : 'bg-white/40 w-1/6'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-4 rounded-lg border border-white/10 bg-black/35 p-3 flex sm:flex-col items-center sm:items-start justify-between gap-2">
            <Activity className="h-4 w-4 text-[#f0d6c6] shrink-0" />
            <div>
              <p className="font-display text-lg sm:text-xl tracking-wide text-white leading-tight">
                MULTI-TENANT
              </p>
              <p className="mt-0.5 text-[10px] text-white/65 leading-snug">
                Query frequency, latency & block I/O.
              </p>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'platform' && (
        <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 py-3">
          {[
            { icon: Layers, title: 'React 18 UI', desc: 'Notes & classrooms' },
            { icon: Lock, title: 'Go + Gin API', desc: 'RBAC & Bcrypt auth' },
            { icon: Database, title: 'S3 + Postgres', desc: 'Presigned PUT URLs' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-lg border border-white/10 bg-black/35 p-2.5 sm:p-3.5 flex flex-col justify-between gap-2.5"
            >
              <Icon className="h-4 w-4 text-[#f0d6c6]" />
              <div>
                <p className="text-[11px] sm:text-xs font-bold text-white leading-tight">{title}</p>
                <p className="mt-0.5 text-[9px] sm:text-[10px] text-white/65 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {project.previewType === 'ml' && (
        <div className="my-auto grid grid-cols-12 gap-3 py-3 items-center">
          <div className="col-span-12 sm:col-span-7 rounded-lg border border-white/10 bg-black/35 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#f0d6c6] mb-2">
              <ShieldAlert className="h-3.5 w-3.5" /> Fraud Classification Pipeline
            </p>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
              {['Preprocess', 'Imbalance', 'Train', 'Evaluate'].map((step, i) => (
                <span
                  key={step}
                  className="rounded border border-white/15 bg-white/5 px-2 py-1 text-white/85"
                >
                  0{i + 1}. {step}
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-5 text-left sm:text-right">
            <p className="font-display text-2xl sm:text-3xl text-white/95 tracking-wide leading-none">
              ANOMALY
              <br />
              DETECTION
            </p>
            <p className="mt-1 text-[10px] text-white/60">
              Imbalance-aware supervised learning
            </p>
          </div>
        </div>
      )}

      {project.previewType === 'game' && (
        <div className="my-auto flex flex-col items-center justify-center gap-2 py-4 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <p className="font-display text-2xl sm:text-3xl tracking-wider text-white">
            FLAPPY BIRD
          </p>
          <p className="max-w-xs text-[11px] text-white/70 leading-snug">
            Interactive arcade loop featuring gravity physics, collision detection, and instant state resets.
          </p>
        </div>
      )}

      {/* Bottom tech tags */}
      <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-medium text-[#f1decb]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
