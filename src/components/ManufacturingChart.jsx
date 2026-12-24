import React from 'react';
import { MANUFACTURING_CHART_DATA } from '../data/portfolioData';

/**
 * Clean dark-mode analytical preview rendered strictly from the verified
 * Manufacturing_Insights_Report.docx figures (June–August 2025).
 */
export default function ManufacturingChart({ compact = false }) {
  const { machines, openShare } = MANUFACTURING_CHART_DATA;
  const maxHours = 75;

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0a1226] via-[#0d1630] to-[#111532] text-slate-200 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric-400">
            MySQL Report Visual · Jun–Aug 2025
          </p>
          <p className={`mt-0.5 font-display font-semibold text-white ${compact ? 'text-xs' : 'text-sm'}`}>
            Top Machines by Downtime Hours
          </p>
        </div>
        <span className="shrink-0 rounded-md border border-violetglow-400/30 bg-violetglow-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-violetglow-300">
          {openShare}% Open
        </span>
      </div>

      {/* Horizontal bars */}
      <div className={`my-2 space-y-1.5 ${compact ? '' : 'space-y-2.5 my-4'}`}>
        {machines.map((m) => {
          const widthPct = Math.round((m.hours / maxHours) * 100);
          return (
            <div key={m.id} className="grid grid-cols-[44px_1fr_42px] items-center gap-2">
              <span className="font-mono text-[10px] text-slate-400">{m.id}</span>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className={`h-full rounded-full ${
                    m.highlight
                      ? 'bg-gradient-to-r from-electric-500 to-violetglow-400'
                      : 'bg-sky-500/65'
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              <span className="text-right font-mono text-[10px] font-medium text-slate-200">
                {m.hours.toFixed(1)}h
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer legend */}
      <div className="flex items-center justify-between border-t border-slate-400/10 pt-2 font-mono text-[9.5px] text-slate-400">
        <span>10 machines · 1,390 shifts · 964 events</span>
        <span className="text-slate-300">Avail 90.5% · Qual 97.2%</span>
      </div>
    </div>
  );
}
