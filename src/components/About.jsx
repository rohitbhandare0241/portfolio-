import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Sparkles, Target } from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData';

const stepIcons = [Target, Layers, Compass, Sparkles];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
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
            About Me
          </span>
          <h2 className="section-title">
            Analytical thinking grounded in{' '}
            <span className="gradient-text">real business data</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="glass rounded-2xl p-6 sm:p-8 shadow-card"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-slate-400/15 pt-6">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Languages:
              </span>
              {PROFILE.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-md border border-slate-400/15 bg-navy-800/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Quick Profile Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {ABOUT.highlights.map((item) => (
              <div
                key={item.label}
                className="glass flex flex-col justify-center rounded-xl p-5 transition duration-200 hover:border-electric-400/35"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-electric-400">
                  {item.label}
                </span>
                <span className="mt-1.5 font-display text-base font-semibold text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 4-Step Problem Solving Approach */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.approach.map((item, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group glass rounded-xl p-5 transition-all duration-250 hover:-translate-y-1 hover:border-violetglow-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500/20 to-violetglow-500/20 text-electric-400 transition group-hover:text-violetglow-400">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-mono text-xs text-slate-500">{item.step}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
