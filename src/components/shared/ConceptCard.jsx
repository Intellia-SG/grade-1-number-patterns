import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { PipMascot } from '../PatternVisuals.jsx';

/**
 * Reusable ConceptCard matching Grade 8 Design System:
 * Displays core concept explanation, worked example box, mascot tip, and optional interactive body.
 */
export function ConceptCard({
  title,
  badge,
  paragraphs = [],
  example,
  tip,
  visual,
  children
}) {
  return (
    <div className="bg-[#12082b]/95 border border-cyan-400/30 rounded-2xl p-4 sm:p-5 flex flex-col gap-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
        <div className="flex items-center gap-2.5">
          <BookOpen size={20} color="#ffd54f" className="shrink-0" />
          <h3 className="font-display text-xl sm:text-2xl text-[#ffd54f] m-0 leading-tight">
            {title}
          </h3>
        </div>
        {badge && (
          <span className="bg-amber-400/20 border border-amber-400/50 text-amber-300 font-display text-xs sm:text-sm px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>

      {paragraphs.map((p, idx) => (
        <p key={idx} className="text-slate-100 text-sm sm:text-base font-extrabold leading-relaxed m-0 text-left">
          {p}
        </p>
      ))}

      {visual && (
        <div className="bg-[#1b0f3f] border border-cyan-400/30 rounded-2xl p-3.5 flex flex-col items-center gap-2">
          {visual}
        </div>
      )}

      {example && (
        <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-2xl p-3 text-left">
          <div className="flex items-center gap-1.5 font-extrabold text-[#00e5ff] text-xs sm:text-sm mb-1">
            <Sparkles size={14} />
            <span>Worked Example: {example.problem}</span>
          </div>
          <ul className="m-0 pl-5 text-slate-200 text-xs sm:text-sm font-bold space-y-1">
            {example.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {tip && (
        <div className="flex items-center gap-2.5 bg-[#1a0f3b] border border-purple-400/30 rounded-2xl px-3.5 py-2">
          <PipMascot mood="happy" size={34} />
          <span className="text-xs sm:text-sm font-bold text-cyan-200 text-left">{tip}</span>
        </div>
      )}

      {children}
    </div>
  );
}
