import React, { useState, useEffect } from 'react';
import { Lightbulb, Volume2, ArrowLeft, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram } from '../components/PatternVisuals.jsx';
import { HintOverlay } from '../components/shared/HintOverlay.jsx';
import { FeedbackOverlay } from '../components/shared/FeedbackOverlay.jsx';
import { CHALLENGE_PUZZLES } from '../data/patternData.js';
import { playClick, playSFX, stopNarration } from '../audio.js';
import { playStageNarration, speakSuccess, speakTryAgain } from '../narration.js';

export function ChallengePhase({
  muted,
  solvedIds = [],
  isCompleted,
  addXp,
  onRecordStreak,
  onEarnStar,
  onPuzzleSolved,
  onComplete
}) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [forceHint, setForceHint] = useState(false);
  const [feedbackModal, setFeedbackModal] = useState(null);
  const [streak, setStreak] = useState(0);

  const puzzle = CHALLENGE_PUZZLES[puzzleIdx];
  const isPuzzleDone = solvedIds.includes(puzzle.id);
  const allSolved = isCompleted || CHALLENGE_PUZZLES.every(p => solvedIds.includes(p.id));

  useEffect(() => {
    playStageNarration(`challenge_p${puzzle.id}`, muted);
    return () => stopNarration();
  }, [puzzleIdx, puzzle.id, muted]);

  useEffect(() => {
    setPickedOption(isPuzzleDone ? puzzle.answer : null);
    setAttemptCount(0);
    setForceHint(false);
    setFeedbackModal(null);
  }, [puzzleIdx, isPuzzleDone, puzzle.answer]);

  const handleOption = (opt) => {
    playClick();
    setPickedOption(opt);
    if (opt === puzzle.answer) {
      stopNarration();
      playSFX('correct');
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      onRecordStreak(nextStreak);
      const earned = attemptCount === 0 ? 25 : 15;
      if (!isPuzzleDone) {
        addXp(earned);
        onEarnStar(1);
        onPuzzleSolved(puzzle.id);
      }
      speakSuccess(`Brilliant! ${puzzle.explanation}`, muted);
      setFeedbackModal({
        isCorrect: true,
        xpEarned: isPuzzleDone ? 0 : earned,
        title: 'Challenge Cracked! ⚡',
        explanation: puzzle.explanation
      });
    } else {
      playSFX('wrong');
      setStreak(0);
      setAttemptCount(c => c + 1);
      playStageNarration(`challenge_p${puzzle.id}_hint`, muted);
    }
  };

  const handleNextOrFinish = () => {
    playClick();
    setFeedbackModal(null);
    if (puzzleIdx < CHALLENGE_PUZZLES.length - 1) {
      setPuzzleIdx(i => i + 1);
    } else if (allSolved) {
      onComplete();
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <FeedbackOverlay
        feedback={feedbackModal}
        onContinue={handleNextOrFinish}
      />

      <div className="w-full max-w-4xl md:h-full md:max-h-[820px] bg-[#181448]/95 border border-[#ffc107]/50 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto gap-3 overflow-y-auto custom-scroll">
        <div className="phase-band phase-band--challenge mb-0 shrink-0" />

        <div className="w-full flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">⚡</span>
            <div className="text-left">
              <h2 className="font-display text-xl sm:text-2xl text-white leading-tight">
                Stage 6 · Pattern Detective Challenge
              </h2>
              <p className="text-xs sm:text-sm font-extrabold text-[#ffd54f]">
                Solve all 6 brain puzzles ({solvedIds.length} / 6 solved) to unlock Celebration!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                const next = !forceHint;
                setForceHint(next);
                if (next) {
                  playStageNarration(`challenge_p${puzzle.id}_hint`, muted);
                } else {
                  stopNarration();
                }
              }}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-300/40 text-purple-100 font-display text-xs sm:text-sm px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
            >
              <Lightbulb size={15} />
              <span>{forceHint ? 'Hide Hint' : 'Need a Hint?'}</span>
            </button>
            <button
              type="button"
              onClick={() => playStageNarration(`challenge_p${puzzle.id}`, muted)}
              className="bg-amber-900/70 hover:bg-amber-800 border border-amber-400/40 text-white font-display text-xs sm:text-sm px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
            >
              <Volume2 size={14} />
              <span>Read</span>
            </button>
          </div>
        </div>

        {/* Sequential Puzzle Level Stepper */}
        <div className="w-full grid grid-cols-6 gap-2 shrink-0">
          {CHALLENGE_PUZZLES.map((p, idx) => {
            const done = solvedIds.includes(p.id);
            const unlocked = idx === 0 || solvedIds.includes(CHALLENGE_PUZZLES[idx - 1].id) || isCompleted;
            const active = idx === puzzleIdx;
            return (
              <button
                key={p.id}
                disabled={!unlocked}
                onClick={() => {
                  if (unlocked) {
                    playClick();
                    setPuzzleIdx(idx);
                  }
                }}
                className={`py-2 rounded-xl border-2 font-display text-xs sm:text-sm flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'bg-[#ffd54f] text-[#0a0a2e] border-white shadow-lg cursor-pointer'
                    : done
                    ? 'bg-[#4caf50]/20 text-[#81c784] border-[#81c784]/60 cursor-pointer'
                    : unlocked
                    ? 'bg-[#211147] text-white border-purple-400/35 cursor-pointer'
                    : 'bg-[#0e0621]/50 text-slate-500 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                {done ? (
                  <CheckCircle2 size={14} color="#81c784" />
                ) : unlocked ? (
                  <span>{p.emoji}</span>
                ) : (
                  <Lock size={13} />
                )}
                <span className="hidden sm:inline">L{idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Puzzle Card */}
        <div className="w-full bg-[#0e0626] border border-white/15 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-inner">
          <span className="bg-gradient-to-r from-[#ffd54f] to-[#ff7043] text-[#0a0a2e] font-display text-xs sm:text-sm px-4 py-1 rounded-full uppercase tracking-wider">
            {puzzle.emoji} {puzzle.level}
          </span>

          <p className="font-display text-lg sm:text-2xl text-white text-center max-w-2xl leading-snug">
            {puzzle.prompt}
          </p>

          <NumberHopDiagram
            sequence={puzzle.sequence}
            ruleLabel={isPuzzleDone || forceHint || attemptCount >= 2 ? puzzle.ruleLabel : '?'}
            highlightRule={isPuzzleDone}
          />

          <div className="grid grid-cols-2 gap-3 w-full max-w-xl">
            {puzzle.options.map(opt => {
              const isPicked = pickedOption === opt;
              const isRight = opt === puzzle.answer;
              return (
                <button
                  key={opt}
                  onClick={() => handleOption(opt)}
                  className={`py-3.5 px-5 rounded-2xl font-display text-xl sm:text-2xl border-2 transition cursor-pointer ${
                    isPicked && isRight
                      ? 'bg-[#00e676] text-[#0a0a2e] border-white scale-[1.03]'
                      : isPicked && !isRight
                      ? 'bg-[#ef5350] text-white border-rose-200 animate-shake'
                      : 'bg-[#1c1042] text-white border-purple-400/40 hover:border-[#00e5ff] hover:scale-[1.02]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <HintOverlay
            attemptCount={attemptCount}
            forceShow={forceHint}
            hint1={puzzle.hint}
            hint2={`Follow the ${puzzle.ruleLabel} rule across each arrow on the number cards!`}
            explanation={puzzle.explanation}
          />
        </div>

        {/* Bottom Navigation */}
        <div className="w-full flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={() => {
              playClick();
              setPuzzleIdx(i => Math.max(0, i - 1));
            }}
            disabled={puzzleIdx === 0}
            className="btn-secondary text-xs sm:text-base px-5 py-2.5"
          >
            <ArrowLeft size={16} />
            <span>Previous Puzzle</span>
          </button>

          {puzzleIdx < CHALLENGE_PUZZLES.length - 1 ? (
            <button
              onClick={() => {
                playClick();
                setPuzzleIdx(i => i + 1);
              }}
              disabled={!isPuzzleDone && !isCompleted}
              className="btn-gold text-xs sm:text-base px-6 py-2.5"
            >
              <span>{isPuzzleDone || isCompleted ? 'Next Puzzle' : 'Solve to Unlock Next'}</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={() => {
                playClick();
                onComplete();
              }}
              disabled={!allSolved}
              className="btn-gold text-sm sm:text-base px-7 py-3"
            >
              <span>{allSolved ? 'Unlock Stage 7: Celebration 🏆' : 'Solve All 6 First'}</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
