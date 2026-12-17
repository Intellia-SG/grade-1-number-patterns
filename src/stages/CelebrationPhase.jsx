import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PipMascot, SingaporeStudentBadge } from '../components/PatternVisuals.jsx';
import { STAGES, getCompletedCount } from '../utils/progression.js';
import { playClick, stopNarration } from '../audio.js';
import { playStageNarration } from '../narration.js';

export function CelebrationPhase({
  muted,
  xp,
  stars,
  bestStreak,
  completed,
  onReviewStage,
  onRestart
}) {
  const completedCount = getCompletedCount(completed);

  useEffect(() => {
    playStageNarration('celebration_1', muted);
    try {
      confetti({ particleCount: 120, spread: 85, origin: { y: 0.55 } });
      const timer = setTimeout(() => {
        confetti({ particleCount: 90, spread: 100, origin: { y: 0.45 } });
      }, 650);
      return () => {
        clearTimeout(timer);
        stopNarration();
      };
    } catch {}
    return () => stopNarration();
  }, [muted]);

  const badges = [
    { icon: '🔍', title: 'Mystery Solver', sub: 'Wonder Complete' },
    { icon: '📖', title: 'Story Explorer', sub: '8 Slides Read' },
    { icon: '🍓', title: 'Pattern Explorer', sub: '5 Labs Tested' },
    { icon: '🎓', title: 'Rule Master', sub: '6 Rules Learned' },
    { icon: '🎮', title: 'Arcade Star', sub: '4 Games Cleared' },
    { icon: '⚡', title: 'Brain Champion', sub: '6 Puzzles Solved' }
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl md:h-full md:max-h-[820px] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto gap-3 overflow-y-auto custom-scroll">
        <div className="phase-band phase-band--celebration mb-0 shrink-0" />

        <div className="flex items-center justify-center gap-3 shrink-0">
          <SingaporeStudentBadge character="kai" size={56} />
          <div className="text-4xl sm:text-5xl animate-bounce">🏆</div>
          <PipMascot mood="happy" size={60} />
          <div className="text-4xl sm:text-5xl animate-bounce">🎉</div>
          <SingaporeStudentBadge character="mei" size={56} />
        </div>

        <div className="grade-badge-pill">
          <span>🇸🇬 Grade 1 Mathematics Mastered · {completedCount} / 7 Stages Complete!</span>
        </div>

        <h1 className="hero-main-title text-2xl sm:text-4xl">
          Congratulations, Pattern Detective!
        </h1>

        <p className="text-slate-200 text-sm sm:text-base max-w-2xl font-extrabold leading-relaxed m-0">
          You helped Kai, Mei, and Pip discover how number patterns work—counting forward, counting backward, +1, +2, repeating rules, and solving missing numbers!
        </p>

        <div className="grid grid-cols-3 gap-3 w-full max-w-2xl shrink-0">
          <div className="bg-[#120e34]/95 border border-white/15 rounded-2xl p-3 sm:p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-0.5">⚡</span>
            <span className="font-display text-2xl sm:text-3xl text-[#ffd54f]">{xp}</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-200">Total XP</span>
          </div>

          <div className="bg-[#120e34]/95 border border-white/15 rounded-2xl p-3 sm:p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-0.5">⭐</span>
            <span className="font-display text-2xl sm:text-3xl text-[#ffd54f]">{stars} / 36</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-200">Stars Earned</span>
          </div>

          <div className="bg-[#120e34]/95 border border-white/15 rounded-2xl p-3 sm:p-4 flex flex-col items-center">
            <span className="text-2xl sm:text-3xl mb-0.5">🔥</span>
            <span className="font-display text-2xl sm:text-3xl text-[#ffd54f]">{bestStreak}</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-200">Best Streak</span>
          </div>
        </div>

        <div className="w-full max-w-3xl">
          <p className="font-display text-xs sm:text-sm text-[#ffd54f] uppercase tracking-wider mb-2">
            🏅 Your Adventure Badges
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {badges.map(b => (
              <div
                key={b.title}
                className="bg-[#190c3b] border border-[#ffd54f]/40 rounded-2xl p-2.5 flex flex-col items-center text-center shadow-md"
              >
                <span className="text-2xl mb-1">{b.icon}</span>
                <span className="font-display text-xs text-white leading-tight">{b.title}</span>
                <span className="text-[10px] text-[#81c784] font-bold mt-0.5">{b.sub}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-3xl">
          <p className="font-display text-xs sm:text-sm text-[#00e5ff] uppercase tracking-wider mb-2">
            All 7 Stages Completed (Tap any stage to replay!)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {STAGES.map(s => (
              <button
                key={s.key}
                onClick={() => {
                  playClick();
                  onReviewStage(s.key);
                }}
                className="bg-[#4caf50]/20 hover:bg-[#4caf50]/30 border border-[#81c784]/60 rounded-xl p-2 flex flex-col items-center cursor-pointer transition hover:scale-105"
              >
                <span className="text-lg">{s.icon}</span>
                <span className="font-display text-xs text-white">{s.label}</span>
                <span className="text-[10px] text-[#81c784] font-black flex items-center gap-0.5">
                  <CheckCircle2 size={11} /> Done
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            onClick={() => {
              playClick();
              try {
                confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
              } catch {}
            }}
            className="btn-secondary text-sm sm:text-base px-6 py-2.5"
          >
            <Sparkles size={16} />
            <span>Toss Confetti Again!</span>
          </button>
          <button
            onClick={() => {
              playClick();
              onRestart();
            }}
            className="btn-gold text-sm sm:text-base px-8 py-3"
          >
            <RotateCcw size={16} />
            <span>Play Adventure Again</span>
          </button>
        </div>
      </div>
    </div>
  );
}
