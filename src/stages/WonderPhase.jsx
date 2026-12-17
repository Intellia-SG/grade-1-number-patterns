import React, { useEffect, useState } from 'react';
import { Volume2, ArrowRight, Lock } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram, PipMascot, SingaporeStudentBadge } from '../components/PatternVisuals.jsx';
import { StatusBanner } from '../components/shared/StatusBanner.jsx';
import { playClick, playSFX, stopNarration } from '../audio.js';
import { playStageNarration, speakPrompt } from '../narration.js';

export function WonderPhase({ muted, isCompleted, wonderAnswered, onAnswered, onComplete }) {
  const [selectedGuess, setSelectedGuess] = useState(wonderAnswered ? 10 : null);
  const [feedback, setFeedback] = useState(
    wonderAnswered
      ? { ok: true, msg: 'Yes! Each lily pad jumps by +2, so the secret stone is 10!' }
      : null
  );

  useEffect(() => {
    playStageNarration('wonder_1', muted);
    return () => stopNarration();
  }, [muted]);

  const handleGuess = (num) => {
    playClick();
    stopNarration();
    setSelectedGuess(num);
    if (num === 10) {
      playSFX('correct');
      setFeedback({
        ok: true,
        msg: 'Awesome! The frog adds +2 each hop: 2, 4, 6, 8, 10!'
      });
      playStageNarration('wonder_solved', muted);
      if (!wonderAnswered) onAnswered();
    } else {
      playSFX('wrong');
      setFeedback({
        ok: false,
        msg: 'Look closely at the hops: 2 to 4 is +2, 4 to 6 is +2, 6 to 8 is +2. What is 8 + 2?'
      });
      speakPrompt('Look closely! 2 to 4 adds 2. What is 8 plus 2?', muted);
    }
  };

  const canUnlockNext = isCompleted || wonderAnswered || selectedGuess === 10;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto gap-3">
        <div className="phase-band phase-band--wonder mb-0" />

        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl sm:text-3xl">🔍</span>
          <span className="text-[#00e5ff] font-display text-xs sm:text-sm tracking-wider uppercase">
            Stage 1 of 7 · Wonder Mystery
          </span>
        </div>

        <h2 className="text-main-heading text-white max-w-2xl">
          The Mystery of the Glowing Lily Pads!
        </h2>

        <div className="w-full bg-[#120e34]/95 border border-[#00e5ff]/30 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-xl">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <SingaporeStudentBadge character="kai" size={50} />
            <span className="text-3xl sm:text-4xl animate-hop">🐸</span>
            <SingaporeStudentBadge character="mei" size={50} />
            <button
              type="button"
              onClick={() =>
                speakPrompt(
                  'Kai and Mei found glowing stepping stones in their school garden: 2, 4, 6, 8! What number comes next, and what is the secret jump rule?',
                  muted
                )
              }
              className="bg-purple-800/70 hover:bg-purple-700 border border-purple-300/40 text-white font-display text-xs sm:text-sm px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
            >
              <Volume2 size={14} />
              <span>Read Aloud</span>
            </button>
          </div>

          <p className="text-body text-slate-100 max-w-xl">
            Kai and Mei found glowing stepping stones in their school garden:{' '}
            <span className="text-[#ffd54f] font-black">2, 4, 6, 8!</span>{' '}
            What number comes next, and what is the secret jump rule?
          </p>

          <NumberHopDiagram
            sequence={[2, 4, 6, 8, canUnlockNext ? 10 : '?']}
            ruleLabel={canUnlockNext ? '+2' : '?'}
            highlightRule={canUnlockNext}
            showDots={true}
            dotKind="star"
          />

          <div className="w-full bg-[#0e0a2a] border border-white/15 rounded-2xl p-3.5 flex flex-col items-center gap-2.5">
            <p className="font-display text-[#ffd54f] text-sm sm:text-base m-0">
              Tap the missing stone number to unlock Stage 2 (Story)!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[9, 10, 12].map(num => {
                const isSelected = selectedGuess === num;
                const isCorrect = num === 10;
                return (
                  <button
                    key={num}
                    onClick={() => handleGuess(num)}
                    className={`min-w-[84px] py-2.5 px-6 rounded-2xl font-display text-xl sm:text-2xl border-2 transition cursor-pointer ${
                      isSelected && isCorrect
                        ? 'bg-[#00e676] text-[#0a0a2e] border-white scale-105 shadow-[0_0_20px_rgba(0,230,118,0.65)]'
                        : isSelected && !isCorrect
                        ? 'bg-[#ef5350] text-white border-rose-200 animate-shake'
                        : 'bg-[#21124a] text-white border-purple-400/40 hover:border-[#00e5ff] hover:scale-105'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            {feedback && (
              <StatusBanner variant={feedback.ok ? 'success' : 'error'}>
                {feedback.msg}
              </StatusBanner>
            )}
          </div>
        </div>

        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2.5 bg-[#120e34]/85 border border-purple-500/30 rounded-full px-4 py-1.5">
            <PipMascot mood={canUnlockNext ? 'happy' : 'think'} size={38} />
            <p className="text-slate-200 text-xs sm:text-sm font-bold text-left m-0">
              {canUnlockNext
                ? 'Story Stage Unlocked! Let’s see Kai & Mei’s adventure!'
                : 'Solve the mystery stone above to unlock the Story!'}
            </p>
          </div>

          <button
            onClick={() => {
              playClick();
              onComplete();
            }}
            disabled={!canUnlockNext}
            className="btn-gold shrink-0"
          >
            {!canUnlockNext && <Lock size={16} />}
            <span>{canUnlockNext ? 'Unlock & Read Story 📖' : 'Solve Mystery First'}</span>
            {canUnlockNext && <ArrowRight size={17} />}
          </button>
        </div>
      </div>
    </div>
  );
}
