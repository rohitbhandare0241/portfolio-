import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[90] flex w-[min(92vw,440px)] -translate-x-1/2 items-center gap-2.5 rounded-xl border border-electric-400/35 bg-navy-900/95 px-4 py-3 text-xs font-medium text-slate-100 shadow-2xl backdrop-blur-xl sm:text-sm"
        >
          <Info className="h-4 w-4 shrink-0 text-electric-400" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
