import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PipMascot } from '../PatternVisuals.jsx';

/**
 * Reusable FeedbackOverlay modal matching Grade 8 Reference Design System.
 */
export function FeedbackOverlay({ feedback, onContinue, onRetry }) {
  useEffect(() => {
    if (feedback?.isCorrect) {
      try {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.6 }
        });
      } catch {}
    }
  }, [feedback]);

  if (!feedback) return null;

  const { isCorrect, xpEarned, title, explanation, bonusNote } = feedback;

  return (
    <div className="feedback-overlay-backdrop" role="dialog" aria-modal="true">
      <div className={`feedback-modal-card ${isCorrect ? 'correct' : 'incorrect'}`}>
        <PipMascot mood={isCorrect ? 'happy' : 'think'} size={74} />

        <h3 className="font-display text-2xl sm:text-3xl text-white m-0">
          {title || (isCorrect ? 'Pattern Cracked! 🎉' : 'Look Closer! 🔍')}
        </h3>

        {isCorrect && xpEarned > 0 && (
          <div className="feedback-xp-burst">
            <span>+{xpEarned} XP Earned! ⚡</span>
          </div>
        )}

        {bonusNote && (
          <p className="text-[#ffd54f] font-extrabold text-sm m-0">{bonusNote}</p>
        )}

        {explanation && (
          <p className="text-slate-100 font-bold text-sm sm:text-base leading-relaxed m-0">
            {explanation}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
          {!isCorrect && onRetry && (
            <button className="btn-gold px-6 py-2.5 text-sm sm:text-base" onClick={onRetry}>
              <RotateCcw size={16} />
              <span>Try Again</span>
            </button>
          )}
          {onContinue && (
            <button
              className={isCorrect ? 'btn-primary px-7 py-2.5 text-sm sm:text-base' : 'btn-secondary px-6 py-2.5 text-sm sm:text-base'}
              onClick={onContinue}
            >
              <span>Continue</span>
              <ArrowRight size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
