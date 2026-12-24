import React from 'react';
import { Activity, Database, Layers, ShieldAlert, Gamepad2, Lock } from 'lucide-react';
import { ProjectItem } from '../../data/projects';

interface ProjectPreviewScreenProps {
  project: ProjectItem;
}

export const ProjectPreviewScreen: React.FC<ProjectPreviewScreenProps> = ({ project }) => {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${project.accentGradient} p-5 sm:p-8 flex flex-col justify-between text-white`}
    >
      {/* Top chrome bar */}
      <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 uppercase tracking-wider">{project.id}.app</span>
        </div>
        <span>{project.year}</span>
      </div>

      {/* Center visual specific to project type */}
      {project.previewType === 'telemetry' && (
        <div className="my-auto grid grid-cols-12 gap-3 sm:gap-4 pt-4">
          <div className="col-span-12 sm:col-span-8 rounded-lg border border-white/10 bg-black/35 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#f0d6c6]">
                <Database className="h-3.5 w-3.5" /> pg_stat_statements Attribution
              </span>
              <span className="text-[10px] uppercase tracking-wider text-white/50">
                conceptual view
              </span>
            </div>
            <div className="space-y-2.5">
              {['tenant_alpha', 'tenant_beta', 'tenant_gamma', 'unattributed'].map((t, i) => (
                <div key={t} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-white/75">
                    <span>{t}</span>
                    <span>{i === 0 ? 'noisy-neighbour alert' : 'within baseline'}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        i === 0 ? 'bg-rose-500 w-4/5' : i === 1 ? 'bg-[#f0d6c6] w-2/5' : i === 2 ? 'bg-emerald-400 w-1/4' : 'bg-white/40 w-1/6'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-4 rounded-lg border border-white/10 bg-black/35 p-4 flex flex-col justify-between">
            <Activity className="h-5 w-5 text-[#f0d6c6]" />
            <div>
              <p className="font-display text-2xl tracking-wide text-white">MULTI-TENANT</p>
              <p className="mt-1 text-[11px] text-white/65">
                Query frequency, latency, block I/O & workload benchmarking.
              </p>
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'platform' && (
        <div className="my-auto grid grid-cols-3 gap-3 pt-4">
          {[
            { icon: Layers, title: 'React 18 UI', desc: 'Notes, textbooks & classrooms' },
            { icon: Lock, title: 'Go + Gin API', desc: 'RBAC & Bcrypt auth' },
            { icon: Database, title: 'S3 + Postgres', desc: '15-min presigned PUT URLs' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-lg border border-white/10 bg-black/35 p-3 sm:p-4 flex flex-col justify-between gap-4"
            >
              <Icon className="h-5 w-5 text-[#f0d6c6]" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">{title}</p>
                <p className="mt-1 text-[10px] sm:text-[11px] text-white/65">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {project.previewType === 'ml' && (
        <div className="my-auto grid grid-cols-12 gap-4 pt-4 items-center">
          <div className="col-span-12 sm:col-span-7 rounded-lg border border-white/10 bg-black/35 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-[#f0d6c6] mb-3">
              <ShieldAlert className="h-4 w-4" /> Fraud Classification Pipeline
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              {['Preprocess', 'Handle Imbalance', 'Train Models', 'Evaluate'].map((step, i) => (
                <span
                  key={step}
                  className="rounded border border-white/15 bg-white/5 px-2.5 py-1.5 text-white/85"
                >
                  0{i + 1}. {step}
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-5 text-left sm:text-right">
            <p className="font-display text-3xl sm:text-4xl text-white/95 tracking-wide">
              ANOMALY
              <br />
              DETECTION
            </p>
            <p className="mt-1 text-[11px] text-white/60">
              Imbalance-aware supervised learning
            </p>
          </div>
        </div>
      )}

      {project.previewType === 'game' && (
        <div className="my-auto flex flex-col items-center justify-center gap-3 py-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
            <Gamepad2 className="h-7 w-7" />
          </div>
          <p className="font-display text-3xl sm:text-4xl tracking-wider text-white">
            FLAPPY BIRD
          </p>
          <p className="max-w-xs text-xs text-white/70">
            Interactive arcade loop featuring gravity physics, collision detection, and instant state resets.
          </p>
        </div>
      )}

      {/* Bottom tech tags */}
      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#f1decb]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
