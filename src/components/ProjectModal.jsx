import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, CheckCircle2, ExternalLink, Github, LineChart, Target, Wrench, X } from 'lucide-react';
import ManufacturingChart from './ManufacturingChart';

export default function ProjectModal({ project, onClose, onNotify }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const PlaceholderIcon = project?.placeholderIcon === 'Activity' ? Activity : LineChart;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-400/20 bg-navy-950 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-400/15 bg-navy-900/90 px-6 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric-400">
                  {project.statusLabel} · Case Study
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-800 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-6">
              {/* Visual */}
              <div className="overflow-hidden rounded-xl border border-slate-400/15 bg-obsidian">
                {project.visualType === 'image' && project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="max-h-[380px] w-full object-contain bg-obsidian"
                  />
                ) : project.visualType === 'manufacturing-chart' ? (
                  <ManufacturingChart />
                ) : (
                  <div className="dot-grid flex flex-col items-center justify-center py-14 px-6 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-400/30 bg-electric-500/10 text-electric-400">
                      <PlaceholderIcon className="h-7 w-7" />
                    </span>
                    <p className="mt-3 font-display text-base font-semibold text-white">
                      {project.placeholderTitle}
                    </p>
                    <p className="mt-1 max-w-md text-xs text-slate-400">
                      {project.placeholderSubtitle}
                    </p>
                  </div>
                )}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-400/15 bg-navy-900/75 p-3.5 text-center"
                  >
                    <p className="font-display text-lg font-bold text-white sm:text-xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem Statement */}
              <div>
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-electric-400">
                  <Target className="h-4 w-4" />
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.problemStatement}
                </p>
              </div>

              {/* Approach */}
              <div>
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-violetglow-400">
                  <Wrench className="h-4 w-4" />
                  Approach &amp; Methodology
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
                  {project.approach.map((step, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violetglow-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Findings */}
              <div>
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Key Findings
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
                  {project.keyFindings.map((finding, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Tools &amp; Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-400/20 bg-navy-850 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 bg-navy-900/90 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-electric-500 to-violetglow-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onNotify('GitHub repository link not yet added for this project.')
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-navy-800 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-electric-400/50 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Link Pending</span>
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-electric-400/35 bg-electric-500/10 px-4 py-2 text-xs font-semibold text-electric-300 transition hover:bg-electric-500/20 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onNotify('Live demo link not yet added — add liveUrl in portfolioData.js.')
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-navy-850 px-4 py-2 text-xs font-medium text-slate-400 transition hover:text-slate-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Link Pending</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-3.5 py-2 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
