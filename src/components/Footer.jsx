import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-400/15 bg-navy-950/60 py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.name}{' '}
            <span className="font-normal text-slate-500">· {PROFILE.role}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-navy-900 text-slate-400 transition hover:border-electric-400/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-navy-900 text-slate-400 transition hover:border-electric-400/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-navy-900 text-slate-400 transition hover:border-electric-400/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-400/20 bg-navy-900 px-3 text-xs font-medium text-slate-300 transition hover:border-electric-400/50 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
