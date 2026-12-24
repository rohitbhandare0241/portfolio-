import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  BarChart3,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient subtle dot grid & glow orbs */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_25%,transparent_80%)]" />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-electric-500/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute bottom-0 right-1/6 h-[340px] w-[340px] rounded-full bg-violetglow-500/20 blur-[120px]"
      />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.25fr_0.95fr] lg:gap-16">
        {/* Left Copy */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]"
          >
            Hi, I’m{' '}
            <span className="gradient-text">
              {PROFILE.firstName} {PROFILE.lastName}
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-lg font-medium text-slate-200 sm:text-2xl"
          >
            <span>{PROFILE.role}</span>
            <span className="text-electric-400" aria-hidden="true">
              |
            </span>
            <span className="text-slate-300">{PROFILE.secondaryRole}</span>
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[1.05rem]"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-electric-400" />
              {PROFILE.location}
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="font-mono text-xs text-slate-300">
              B.Sc. IT · Shivaji University, Kolhapur
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 to-violetglow-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Rohit_Bhandare_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-navy-900/75 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-400/60 hover:bg-navy-800 hover:text-white"
            >
              <Download className="h-4 w-4 text-electric-400" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="mt-7 flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-900/60 text-slate-300 transition hover:-translate-y-0.5 hover:border-electric-400/50 hover:text-white"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-900/60 text-slate-300 transition hover:-translate-y-0.5 hover:border-electric-400/50 hover:text-white"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-900/60 text-slate-300 transition hover:-translate-y-0.5 hover:border-electric-400/50 hover:text-white"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <span className="ml-2 font-mono text-xs text-slate-500">
              {PROFILE.email}
            </span>
          </motion.div>
        </motion.div>

        {/* Right Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-[360px] lg:max-w-[400px]"
        >
          {/* Decorative offset border frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-electric-500/25 via-transparent to-violetglow-500/25 blur-xl"
          />

          <div className="relative rounded-[1.75rem] bg-gradient-to-br from-electric-400/40 via-slate-400/15 to-violetglow-400/40 p-[1.5px] shadow-card">
            <div className="relative overflow-hidden rounded-[1.7rem] bg-navy-950">
              <div className="aspect-[4/4.6] w-full overflow-hidden bg-slate-200">
                <img
                  src={PROFILE.profileImage}
                  alt="Rohit Bhandare — Data Analyst and Aspiring Data Scientist"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* Subtle bottom gradient overlay for polish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl border border-slate-300/15 bg-obsidian/75 px-3.5 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-electric-400">
                    Python · SQL · Power BI
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-electric-500/15 px-2.5 py-1 text-[11px] font-medium text-electric-300">
                  <BarChart3 className="h-3.5 w-3.5" />
                  <span>Analytics</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating subtle badge (desktop) */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex glass-strong absolute -left-8 top-10 items-center gap-2.5 rounded-xl px-3.5 py-2.5 shadow-card"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violetglow-500/20 text-violetglow-400">
              <Database className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-white">MySQL &amp; DAX</p>
              <p className="font-mono text-[10px] text-slate-400">KPIs &amp; Star Schema</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
