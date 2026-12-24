import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow">
            <span className="h-px w-6 bg-electric-400" />
            Experience &amp; Training
          </span>
          <h2 className="section-title">
            Hands-on analytics <span className="gradient-text">in practice</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {EXPERIENCE.map((item, idx) => {
            const isWork = item.type === 'Experience';
            const Icon = isWork ? Briefcase : GraduationCap;
            return (
              <motion.article
                key={item.organization}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass flex flex-col rounded-2xl p-6 sm:p-7 shadow-card transition duration-250 hover:border-electric-400/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isWork
                          ? 'border-electric-400/30 bg-electric-500/15 text-electric-400'
                          : 'border-violetglow-400/30 bg-violetglow-500/15 text-violetglow-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isWork
                            ? 'bg-electric-500/15 text-electric-300'
                            : 'bg-violetglow-500/15 text-violetglow-300'
                        }`}
                      >
                        {item.type}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">{item.organization}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-electric-400" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-violetglow-400" />
                    {item.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-400">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-400/15 bg-navy-800/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
