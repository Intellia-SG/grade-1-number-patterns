import React from 'react';
import { Lightbulb, Eye, BookOpen } from 'lucide-react';

/**
 * Progressive HintOverlay matching Grade 8 Reference:
 * Attempt 1 -> Hint 1 | Attempt 2 -> Visual Clue | Attempt 3 -> Worked Solution
 */
export function HintOverlay({ hint1, hint2, explanation, attemptCount = 0, forceShow = false }) {
  const level = forceShow ? Math.max(attemptCount, 1) : attemptCount;
  if (level <= 0) return null;

  return (
    <div className="flex flex-col gap-2 w-full max-w-xl animate-pop-in text-left">
      {level >= 1 && hint1 && (
        <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-400/15 border border-amber-400/40">
          <Lightbulb size={18} color="#ffd54f" className="shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-white font-bold">
            <strong className="text-[#ffd54f]">Hint 1: </strong>
            {hint1}
          </div>
        </div>
      )}

      {level >= 2 && hint2 && (
        <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/40">
          <Eye size={18} color="#00e5ff" className="shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-white font-bold">
            <strong className="text-[#00e5ff]">Visual Clue: </strong>
            {hint2}
          </div>
        </div>
      )}

      {level >= 3 && explanation && (
        <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/45">
          <BookOpen size={18} color="#81c784" className="shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-white font-bold">
            <strong className="text-[#81c784]">Worked Solution: </strong>
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
}
