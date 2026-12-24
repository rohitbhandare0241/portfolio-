import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(`${field} copied to clipboard.`);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      onNotify(`Could not copy ${field} automatically.`);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Live Formspree integration when endpoint is supplied in src/data/portfolioData.js
    if (PROFILE.formspreeEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        onNotify('Message sent successfully! Thank you for reaching out.');
      } catch {
        onNotify('Could not send via form endpoint. Please email directly.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Fallback: open a pre-filled email draft using the user's mail client
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Rohit,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    onNotify('Opening your email app with a pre-filled message to Rohit.');
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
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
            Get In Touch
          </span>
          <h2 className="section-title">
            Let’s connect on <span className="gradient-text">data opportunities</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to Data Analyst, Business Intelligence Analyst, and entry-level Data Science roles, internships, and collaborative analytics projects.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            {/* Email Card */}
            <div className="glass flex items-center justify-between gap-3 rounded-2xl p-5 transition hover:border-electric-400/35">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric-400/25 bg-electric-500/15 text-electric-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-electric-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'Email')}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-850 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
              >
                {copiedField === 'Email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass flex items-center justify-between gap-3 rounded-2xl p-5 transition hover:border-electric-400/35">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violetglow-400/25 bg-violetglow-500/15 text-violetglow-400">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="block text-sm font-medium text-white hover:text-violetglow-400"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'Phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-850 text-slate-300 transition hover:border-violetglow-400/50 hover:text-white"
              >
                {copiedField === 'Phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Location
                </p>
                <p className="text-sm font-medium text-white">
                  {PROFILE.workLocationNote}
                </p>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 rounded-xl p-4 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-electric-400/45 hover:text-white"
              >
                <Linkedin className="h-5 w-5 text-electric-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 rounded-xl p-4 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-violetglow-400/45 hover:text-white"
              >
                <Github className="h-5 w-5 text-violetglow-400" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass rounded-2xl p-6 sm:p-8 shadow-card"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-400/20 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-500/25"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-400/20 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-500/25"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Data Analyst Opportunity / Project Inquiry"
                className="w-full rounded-xl border border-slate-400/20 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-500/25"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder="Share a quick note about the role, team, or project..."
                className="w-full resize-none rounded-xl border border-slate-400/20 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-electric-400 focus:outline-none focus:ring-2 focus:ring-electric-500/25"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 to-violetglow-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <Check className="h-4 w-4" />
                  {PROFILE.formspreeEndpoint ? 'Message received!' : 'Email draft prepared!'}
                </span>
              )}
            </div>

            {!PROFILE.formspreeEndpoint && (
              <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                Submits via your email client right now. To enable silent direct delivery, add a Formspree endpoint in{' '}
                <code className="rounded bg-navy-850 px-1.5 py-0.5 font-mono text-slate-300">
                  src/data/portfolioData.js
                </code>
                .
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
