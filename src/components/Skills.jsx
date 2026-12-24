import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Code2, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const iconMap = {
  Code2,
  Database,
  BarChart3,
  BrainCircuit,
  Wrench,
};

const accentStyles = {
  blue: {
    iconBg: 'bg-electric-500/15 text-electric-400 border-electric-400/25',
    hoverBorder: 'hover:border-electric-400/40',
    chipHover: 'hover:border-electric-400/45 hover:text-white',
  },
  violet: {
    iconBg: 'bg-violetglow-500/15 text-violetglow-400 border-violetglow-400/25',
    hoverBorder: 'hover:border-violetglow-400/40',
    chipHover: 'hover:border-violetglow-400/45 hover:text-white',
  },
  sky: {
    iconBg: 'bg-sky-500/15 text-sky-400 border-sky-400/25',
    hoverBorder: 'hover:border-sky-400/40',
    chipHover: 'hover:border-sky-400/45 hover:text-white',
  },
  indigo: {
    iconBg: 'bg-indigo-500/15 text-indigo-400 border-indigo-400/25',
    hoverBorder: 'hover:border-indigo-400/40',
    chipHover: 'hover:border-indigo-400/45 hover:text-white',
  },
  slate: {
    iconBg: 'bg-slate-500/15 text-slate-300 border-slate-400/25',
    hoverBorder: 'hover:border-slate-300/40',
    chipHover: 'hover:border-slate-300/45 hover:text-white',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-electric-400" />
              Technical Skills
            </span>
            <h2 className="section-title">
              Core toolkit for <span className="gradient-text">end-to-end analytics</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400">
            Focused exclusively on technologies and statistical concepts backed by hands-on training and project work.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            const style = accentStyles[category.accent] || accentStyles.blue;
            const isWide = idx === SKILL_CATEGORIES.length - 1;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`glass group flex flex-col rounded-2xl p-6 shadow-card transition-all duration-250 hover:-translate-y-1 ${style.hoverBorder} ${
                  isWide ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-250 group-hover:scale-105 ${style.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-lg border border-slate-400/15 bg-navy-850/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-150 ${style.chipHover}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
