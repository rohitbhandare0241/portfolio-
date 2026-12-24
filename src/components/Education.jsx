import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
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
            Education
          </span>
          <h2 className="section-title">
            Academic <span className="gradient-text">foundation</span>
          </h2>
        </motion.div>

        <div className="relative mt-10 space-y-5 pl-6 sm:pl-8 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-px before:bg-gradient-to-b before:from-electric-400/70 before:via-violetglow-400/40 before:to-slate-700/20 sm:before:left-[11px]">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-8 sm:h-6 sm:w-6 ${
                  item.highlight
                    ? 'border-electric-400 bg-obsidian shadow-glow'
                    : 'border-slate-500/50 bg-navy-900'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.highlight ? 'bg-electric-400' : 'bg-slate-500'
                  }`}
                />
              </span>

              <div
                className={`glass rounded-2xl p-6 shadow-card transition duration-250 hover:border-electric-400/35 ${
                  item.highlight ? 'border-electric-400/30' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {item.highlight && (
                        <GraduationCap className="h-5 w-5 text-electric-400" />
                      )}
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                        {item.degree}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-medium text-sky-300">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 bg-navy-850 px-3 py-1 font-mono text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-electric-400" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-violetglow-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
