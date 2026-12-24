import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Check, Copy, ExternalLink, Maximize2, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications({ onNotify }) {
  const [lightboxCert, setLightboxCert] = useState(null);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCert]);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onNotify('Verification code copied to clipboard.');
      setTimeout(() => setCopiedCode(''), 2000);
    } catch {
      onNotify('Could not copy automatically — please select the code manually.');
    }
  };

  return (
    <section id="certifications" className="py-20 sm:py-24">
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
            Verified Credentials
          </span>
          <h2 className="section-title">
            Industry-recognized <span className="gradient-text">certifications</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Click either certificate to inspect it in full resolution or copy the verification code.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass group flex flex-col overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-electric-400/40"
            >
              {/* Certificate Image */}
              <button
                type="button"
                onClick={() => setLightboxCert(cert)}
                aria-label={`View full certificate for ${cert.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-400/15 bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-400"
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate awarded to Rohit Bhandare by ${cert.issuer}`}
                  loading="lazy"
                  className="h-full w-full object-contain bg-slate-50 p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300/30 bg-obsidian/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 backdrop-blur-md transition group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3 text-electric-400" />
                  <span>Preview</span>
                </div>
              </button>

              {/* Details */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    Verified
                  </span>
                  <span className="font-mono text-xs text-slate-400">{cert.date}</span>
                </div>

                <h3 className="mt-3 flex items-start gap-2 font-display text-xl font-semibold text-white">
                  <Award className="mt-1 h-5 w-5 shrink-0 text-electric-400" />
                  <span>{cert.title}</span>
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{cert.summary}</p>

                {/* Credential ID */}
                <div className="mt-4 space-y-2 rounded-xl border border-slate-400/15 bg-navy-950/75 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {cert.credentialLabel}
                      </p>
                      <p className="truncate font-mono text-xs text-slate-200">
                        {cert.credentialCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(cert.credentialCode)}
                      aria-label={`Copy ${cert.credentialLabel}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-850 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
                    >
                      {copiedCode === cert.credentialCode ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {cert.secondaryCode && (
                    <div className="flex items-center justify-between gap-2 border-t border-slate-400/10 pt-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {cert.secondaryCodeLabel}
                        </p>
                        <p className="truncate font-mono text-xs text-slate-200">
                          {cert.secondaryCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(cert.secondaryCode)}
                        aria-label={`Copy ${cert.secondaryCodeLabel}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-850 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
                      >
                        {copiedCode === cert.secondaryCode ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-auto flex items-center gap-3 pt-5">
                  <button
                    type="button"
                    onClick={() => setLightboxCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-electric-400/35 bg-electric-500/10 px-3.5 py-2 text-xs font-semibold text-electric-300 transition hover:bg-electric-500/20 hover:text-white"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    View Certificate
                  </button>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-navy-850 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-400/50 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Verify Online
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onNotify(
                          'Direct verification URL pending — copy the credential ID above or add verifyUrl in portfolioData.js.'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-navy-850/60 px-3.5 py-2 text-xs font-medium text-slate-400 transition hover:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Verify Link
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxCert.title} full certificate`}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-slate-400/20 bg-navy-950 p-3 sm:p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-1">
                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    {lightboxCert.title}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {lightboxCert.issuer} · {lightboxCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/20 bg-navy-800 text-slate-200 hover:border-electric-400 hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={lightboxCert.image}
                  alt={lightboxCert.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
