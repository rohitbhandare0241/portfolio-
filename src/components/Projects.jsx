import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowUpRight, ExternalLink, Eye, Github, LineChart } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import ManufacturingChart from './ManufacturingChart';

const placeholderIcons = {
  LineChart,
  Activity,
};

export default function Projects({ onSelectProject, onNotify }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeFilter));

  const handleMissingLink = (e, label) => {
    e.stopPropagation();
    onNotify(`${label} link has not been added yet — update src/data/portfolioData.js when ready.`);
  };

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-electric-400" />
              Featured Projects
            </span>
            <h2 className="section-title">
              Analytics case studies &amp; <span className="gradient-text">dashboards</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Click any project card to inspect the full problem statement, methodology, tools, and verified findings.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-electric-500 to-violetglow-500 text-white shadow-glow'
                      : 'border border-slate-400/15 bg-navy-900/70 text-slate-400 hover:border-slate-300/30 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const PlaceholderIcon = placeholderIcons[project.placeholderIcon] || LineChart;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className="glass group flex cursor-pointer flex-col overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-400/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
                >
                  {/* Visual Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-400/15 bg-navy-950">
                    {project.visualType === 'image' && project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : project.visualType === 'manufacturing-chart' ? (
                      <ManufacturingChart compact />
                    ) : (
                      <div className="dot-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-950 to-[#12102b] p-6 text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric-400/25 bg-electric-500/10 text-electric-400">
                          <PlaceholderIcon className="h-6 w-6" />
                        </span>
                        <p className="mt-3 font-display text-sm font-semibold text-slate-200">
                          {project.placeholderTitle}
                        </p>
                        <p className="mt-1 max-w-[230px] text-[11px] leading-relaxed text-slate-500">
                          {project.placeholderSubtitle}
                        </p>
                      </div>
                    )}

                    {/* Status Badge */}
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-md ${
                        project.featured
                          ? 'border border-emerald-400/35 bg-obsidian/80 text-emerald-300'
                          : 'border border-slate-300/20 bg-obsidian/80 text-slate-300'
                      }`}
                    >
                      {project.statusLabel}
                    </span>

                    {/* Hover cue */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/45 opacity-0 transition-opacity duration-250 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-obsidian/85 px-3.5 py-1.5 text-xs font-semibold text-white">
                        <Eye className="h-3.5 w-3.5 text-electric-400" />
                        View Case Study
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-sky-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.shortDescription}
                    </p>

                    {/* Key Metrics Mini Row */}
                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-400/10 bg-navy-950/70 p-2.5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <p className="font-display text-xs font-semibold text-white sm:text-[13px]">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-wider text-slate-500">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 5).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-slate-400/15 bg-navy-800/75 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-400/10 pt-4">
                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-navy-850 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-electric-400/50 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => handleMissingLink(e, `${project.title} GitHub`)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-navy-850/60 px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:border-slate-300/35 hover:text-slate-200"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </button>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-electric-400/30 bg-electric-500/10 px-2.5 py-1.5 text-xs font-medium text-electric-300 transition hover:bg-electric-500/20 hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live</span>
                          </a>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-electric-400 transition-transform group-hover:translate-x-0.5">
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
