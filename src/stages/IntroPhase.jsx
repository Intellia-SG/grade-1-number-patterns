import React from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PipMascot } from '../components/PatternVisuals.jsx';
import { STAGES, getHighestUnlockedStage, isStageUnlocked } from '../utils/progression.js';
import { playClick } from '../audio.js';

const NODE_STYLES = {
  wonder: 'border-purple-400 bg-purple-950/90 text-purple-200 shadow-[0_0_16px_rgba(192,132,252,0.65)]',
  story: 'border-amber-400 bg-amber-950/90 text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.65)]',
  explore: 'border-cyan-400 bg-cyan-950/90 text-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.6)]',
  learn: 'border-pink-400 bg-pink-950/90 text-pink-200 shadow-[0_0_16px_rgba(244,114,182,0.6)]',
  practice: 'border-emerald-400 bg-emerald-950/90 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.65)]',
  challenge: 'border-orange-400 bg-orange-950/90 text-orange-200 shadow-[0_0_16px_rgba(251,146,60,0.65)]',
  celebration: 'border-indigo-400 bg-indigo-950/90 text-indigo-200 shadow-[0_0_16px_rgba(129,140,248,0.65)]'
};

export function IntroPhase({
  completed,
  completedCount,
  hasStarted,
  muted,
  onToggleMute,
  onBegin,
  onSelectStage,
  onLockedClick,
  onRequestReset
}) {
  const nextStageKey = getHighestUnlockedStage(completed);
  const nextStage = STAGES.find(s => s.key === nextStageKey) || STAGES[0];

  const topRowStages = STAGES.slice(0, 4);    // Wonder -> Story -> Explore -> Learn
  const bottomRowStages = STAGES.slice(4, 7); // Practice -> Challenge -> Celebrate

  const renderJourneyNode = (stage) => {
    const isDone = Boolean(completed[stage.key]);
    const unlocked = isStageUnlocked(stage.key, completed);
    const activeStyle = isDone
      ? 'border-emerald-400 bg-emerald-950/90 text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.7)]'
      : unlocked
      ? NODE_STYLES[stage.key] || NODE_STYLES.wonder
      : 'border-white/20 bg-[#12082a]/80 text-slate-400 opacity-50';

    return (
      <button
        key={stage.key}
        type="button"
        aria-disabled={!unlocked}
        title={unlocked ? `Open ${stage.label}` : `Locked! Complete previous stage first`}
        onClick={() => {
          if (unlocked) {
            playClick();
            onSelectStage(stage.key);
          } else {
            onLockedClick(stage);
          }
        }}
        className={`group flex flex-col items-center text-center transition-transform duration-200 ${
          unlocked ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'
        }`}
      >
        <div
          className={`relative w-[clamp(2.5rem,4.7vh,3.25rem)] h-[clamp(2.5rem,4.7vh,3.25rem)] rounded-full border-2 flex items-center justify-center text-[clamp(1.1rem,2.2vh,1.45rem)] mb-1 transition-all ${activeStyle}`}
        >
          <span>{unlocked ? stage.icon : '🔒'}</span>
          {isDone && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 text-[#0a0a2e] text-[10px] font-black flex items-center justify-center shadow">
              ✓
            </span>
          )}
        </div>
        <p className="font-display font-700 text-white text-[clamp(0.85rem,1.7vh,1.1rem)] leading-tight m-0">
          {stage.label}
        </p>
        <p className="text-slate-300 text-[clamp(0.68rem,1.3vh,0.85rem)] font-extrabold leading-tight m-0">
          {isDone ? 'Completed' : unlocked ? stage.desc : 'Locked'}
        </p>
      </button>
    );
  };

  return (
    <div className="w-full min-h-screen md:h-screen flex flex-col items-center justify-center p-3 sm:p-4 relative overflow-y-auto md:overflow-hidden select-none z-10">
      <BgSymbols />

      {/* Top-Right Audio Toggle Pill (Reference Pattern) */}
      <button
        type="button"
        onClick={onToggleMute}
        title={muted ? 'Enable Voice & Sound' : 'Mute Voice & Sound'}
        aria-label={muted ? 'Enable Voice & Sound' : 'Mute Voice & Sound'}
        className={`fixed top-4 right-4 z-30 w-11 h-11 rounded-full border flex items-center justify-center shadow-lg backdrop-blur-md cursor-pointer transition-all duration-200 hover:scale-110 ${
          muted
            ? 'bg-rose-950/90 border-rose-400/50 text-rose-300'
            : 'bg-[#18103c]/90 border-amber-400/55 text-[#ffd54f]'
        }`}
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      {/* Main Centered Intro Content matching Reference Screenshot Layout */}
      <div className="relative w-full max-w-5xl md:max-h-[96vh] overflow-y-auto custom-scroll flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between py-1">
        {/* Top Curriculum Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-[clamp(0.85rem,1.7vh,1.1rem)] font-900 px-6 py-1 rounded-full shadow-lg mb-1.5 tracking-wide shrink-0">
          ✨ MOE Curriculum · Grade 1
        </div>

        {/* 2-Line Hero Title: White + Glowing Gold */}
        <h1 className="font-display font-700 text-[clamp(2.1rem,5.4vh,4.1rem)] text-white text-center leading-[1.12] tracking-tight mb-2 shrink-0 m-0">
          Finding the Rule in{' '}
          <span className="text-[#facc15] block drop-shadow-[0_0_28px_rgba(250,204,21,0.7)]">
            Number Patterns
          </span>
        </h1>

        {/* Mascot Avatar & White Speech Pill */}
        <div className="flex items-center justify-center gap-3.5 mb-2 shrink-0">
          <div className="w-[clamp(2.8rem,5vh,3.6rem)] h-[clamp(2.8rem,5vh,3.6rem)] rounded-full bg-[#facc15] p-0.5 shadow-[0_0_22px_rgba(250,204,21,0.8)] flex items-center justify-center shrink-0 overflow-hidden">
            <PipMascot mood="happy" size={44} />
          </div>
          <div className="bg-white rounded-full px-6 py-2 text-[#0c031d] font-display font-700 text-[clamp(0.95rem,1.9vh,1.25rem)] shadow-lg">
            Ready for a pattern adventure? 🎉
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-slate-100 text-[clamp(0.92rem,1.95vh,1.22rem)] max-w-3xl text-center leading-snug mb-2.5 font-extrabold drop-shadow-sm shrink-0 m-0">
          Join Kai, Mei, and Pip on <span className="text-[#ffd54f]">The Magical Number Pattern Adventure</span> — spot rules using colourful objects, fruits, shapes, toys, and numbers!
        </p>

        {/* YOUR LEARNING JOURNEY Flow Card (2-Row Circular Node Pipeline) */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-2xl p-[clamp(0.65rem,1.7vh,1.35rem)] shadow-2xl backdrop-blur-md flex flex-col items-center mb-2.5 shrink-0">
          <div className="w-full flex items-center justify-center gap-3 mb-2.5 relative">
            <p className="text-[#facc15] text-[clamp(0.8rem,1.55vh,1rem)] font-display font-700 tracking-wider uppercase m-0">
              YOUR LEARNING JOURNEY
            </p>
            <span className="bg-purple-900/80 border border-purple-300/35 text-purple-100 font-display text-[11px] sm:text-xs px-2.5 py-0.5 rounded-full">
              {completedCount} / 7 Done
            </span>
          </div>

          {/* Top Row: Wonder -> Story -> Explore -> Learn */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-[clamp(0.6rem,2.2vw,2rem)] w-full mb-2">
            {topRowStages.map((stage, idx) => (
              <React.Fragment key={stage.key}>
                {idx > 0 && (
                  <span className="hidden sm:inline text-amber-400 font-black text-[clamp(1rem,1.9vh,1.25rem)] mb-4">
                    →
                  </span>
                )}
                {renderJourneyNode(stage)}
              </React.Fragment>
            ))}
          </div>

          {/* Bottom Row: Practice -> Challenge -> Celebrate */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-[clamp(0.8rem,3vw,2.75rem)] w-full">
            {bottomRowStages.map((stage, idx) => (
              <React.Fragment key={stage.key}>
                {idx > 0 && (
                  <span className="hidden sm:inline text-amber-400 font-black text-[clamp(1rem,1.9vh,1.25rem)] mb-4">
                    →
                  </span>
                )}
                {renderJourneyNode(stage)}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Begin / Continue Button Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-2.5 shrink-0">
          <button
            onClick={() => {
              playClick();
              onBegin();
            }}
            className="btn-gold text-[clamp(1.1rem,2.4vh,1.5rem)] py-[clamp(0.6rem,1.5vh,0.95rem)] px-[clamp(2rem,5vw,4rem)] shadow-[0_0_35px_rgba(250,204,21,0.8)] hover:scale-105 transition cursor-pointer"
          >
            {hasStarted && completedCount > 0
              ? `🚀 Continue: ${nextStage.label}!`
              : '🚀 Begin Your Journey!'}
          </button>

          {hasStarted && completedCount > 0 && (
            <button
              onClick={() => {
                playClick();
                onRequestReset();
              }}
              className="btn-secondary text-xs sm:text-sm py-2.5 px-5"
            >
              <RotateCcw size={15} />
              <span>Start Fresh</span>
            </button>
          )}
        </div>

        {/* 3 Bottom Feature Cards matching Reference Screenshot */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-3xl shrink-0">
          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-[clamp(0.45rem,1.2vh,0.85rem)] flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-[clamp(1.9rem,3.4vh,2.4rem)] h-[clamp(1.9rem,3.4vh,2.4rem)] rounded-lg bg-blue-500/30 text-blue-300 flex items-center justify-center text-[clamp(0.95rem,1.9vh,1.25rem)] mb-0.5 font-bold">
              🔢
            </div>
            <span className="font-display font-700 text-white text-[clamp(0.8rem,1.6vh,1.08rem)]">
              Pattern Rules
            </span>
            <span className="text-slate-200 text-[clamp(0.68rem,1.3vh,0.88rem)] font-extrabold">
              +1, +2, -1 &amp; repeat
            </span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-[clamp(0.45rem,1.2vh,0.85rem)] flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-[clamp(1.9rem,3.4vh,2.4rem)] h-[clamp(1.9rem,3.4vh,2.4rem)] rounded-lg bg-rose-500/30 text-rose-300 flex items-center justify-center text-[clamp(0.95rem,1.9vh,1.25rem)] mb-0.5 font-bold">
              🍓
            </div>
            <span className="font-display font-700 text-white text-[clamp(0.8rem,1.6vh,1.08rem)]">
              Explore Labs
            </span>
            <span className="text-slate-200 text-[clamp(0.68rem,1.3vh,0.88rem)] font-extrabold">
              Fruits, toys &amp; shapes
            </span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-[clamp(0.45rem,1.2vh,0.85rem)] flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-[clamp(1.9rem,3.4vh,2.4rem)] h-[clamp(1.9rem,3.4vh,2.4rem)] rounded-lg bg-amber-500/30 text-amber-300 flex items-center justify-center text-[clamp(0.95rem,1.9vh,1.25rem)] mb-0.5 font-bold">
              🏆
            </div>
            <span className="font-display font-700 text-white text-[clamp(0.8rem,1.6vh,1.08rem)]">
              7 Stages &amp; XP
            </span>
            <span className="text-slate-200 text-[clamp(0.68rem,1.3vh,0.88rem)] font-extrabold">
              Stars &amp; badges
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
