import React from 'react';
import { Home, Volume2, VolumeX, Lock, Check, RotateCcw } from 'lucide-react';
import { STAGES, getCompletedCount, getPreviousStageLabel, isStageUnlocked } from '../utils/progression.js';
import { playClick } from '../audio.js';

export function BgSymbols() {
  const symbols = [
    { text: '+1', top: '11%', left: '7%', size: '44px' },
    { text: '2, 4, 6', top: '22%', left: '84%', size: '30px' },
    { text: '+2', top: '70%', left: '10%', size: '42px' },
    { text: '-1', top: '80%', left: '80%', size: '44px' },
    { text: '★ ● ★', top: '44%', left: '90%', size: '24px' },
    { text: '1, 2, 3', top: '16%', left: '46%', size: '28px' },
    { text: '5, 10', top: '63%', left: '54%', size: '28px' },
    { text: '?', top: '86%', left: '38%', size: '40px' }
  ];

  return (
    <div className="floating-bg-container">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.1}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

export function TopNav({
  phase,
  completed = {},
  muted,
  xp = 0,
  onToggleMute,
  onHome,
  onRequestReset,
  onGoPhase,
  onLockedClick,
  slideInfo
}) {
  const completedCount = getCompletedCount(completed);
  const progressPercent = Math.round((completedCount / STAGES.length) * 100);

  return (
    <header className="w-full relative px-3 sm:px-5 pt-2.5 pb-1.5 flex flex-col items-center z-50 shrink-0">
      <div className="w-full flex flex-wrap md:flex-nowrap items-center justify-between gap-2 pointer-events-none">
        {/* Left: Home & XP */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => {
              playClick();
              onHome();
            }}
            title="Return to Welcome Screen"
            className="bg-[#121038]/90 hover:bg-[#231e5a] border border-white/25 text-white font-body font-extrabold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5 cursor-pointer transition-all duration-200 hover:scale-105"
          >
            <Home size={16} />
            <span className="hidden sm:inline">Home</span>
          </button>

          <div className="bg-[#121038]/90 border border-[#ffd54f]/40 text-[#ffd54f] font-display text-xs sm:text-sm px-3 py-2 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5">
            <span>⚡</span>
            <span>{xp} XP</span>
          </div>
        </div>

        {/* Center: 7-Stage Sequential Capsule Progress Bar */}
        <nav
          aria-label="Lesson stages"
          className="pointer-events-auto order-3 md:order-2 w-full md:w-auto overflow-x-auto custom-scroll bg-[#120e34]/95 border border-white/15 rounded-full px-2.5 py-1.5 shadow-2xl backdrop-blur-md flex items-center justify-start md:justify-center gap-1 sm:gap-1.5"
        >
          {STAGES.map((stage, idx) => {
            const isActive = phase === stage.key;
            const isDone = Boolean(completed[stage.key]);
            const unlocked = isStageUnlocked(stage.key, completed);
            const prevLabel = getPreviousStageLabel(stage.key);

            return (
              <React.Fragment key={stage.key}>
                {idx > 0 && (
                  <span
                    className={`w-2 sm:w-3 h-[2px] shrink-0 rounded-full transition-colors ${
                      isDone || unlocked ? 'bg-[#4caf50]' : 'bg-white/20'
                    }`}
                  />
                )}

                <button
                  type="button"
                  aria-disabled={!unlocked}
                  title={
                    unlocked
                      ? `${stage.num} ${stage.label}${isDone ? ' (Completed)' : ''}`
                      : `Locked! Complete ${prevLabel} first`
                  }
                  onClick={() => {
                    if (!unlocked) {
                      if (onLockedClick) onLockedClick(stage);
                      return;
                    }
                    playClick();
                    onGoPhase(stage.key);
                  }}
                  className={`px-2 sm:px-2.5 py-1 rounded-full font-display text-xs flex items-center gap-1.5 transition-all duration-200 shrink-0 ${
                    isActive
                      ? 'bg-[#00e5ff]/20 text-white border-2 border-[#00e5ff] shadow-[0_0_16px_rgba(0,229,255,0.45)] scale-105 cursor-pointer'
                      : isDone
                      ? 'bg-[#4caf50]/20 text-[#81c784] border border-[#4caf50]/50 hover:border-[#81c784] cursor-pointer'
                      : unlocked
                      ? 'bg-white/5 text-white hover:bg-white/15 border border-white/20 cursor-pointer'
                      : 'bg-transparent text-slate-400/60 border border-white/5 opacity-55 cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#00e5ff] text-[#0a0a2e]'
                        : isDone
                        ? 'bg-[#4caf50] text-white'
                        : unlocked
                        ? 'bg-white/20 text-white'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {isDone ? <Check size={12} strokeWidth={3} /> : unlocked ? stage.num : <Lock size={11} />}
                  </span>

                  <span className="text-sm leading-none">{stage.icon}</span>
                  <span className="hidden lg:inline tracking-tight">{stage.label}</span>
                  <span className="inline lg:hidden text-[11px] tracking-tight sm:inline">
                    {isActive ? stage.label : ''}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right: Audio Toggle & Reset */}
        <div className="flex items-center gap-2 pointer-events-auto order-2 md:order-3">
          <button
            onClick={onToggleMute}
            title={muted ? 'Enable Voice & Sound' : 'Mute Voice & Sound'}
            aria-label={muted ? 'Enable Voice & Sound' : 'Mute Voice & Sound'}
            className={`px-3 py-2 rounded-full font-body font-extrabold text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-200 cursor-pointer border ${
              muted
                ? 'bg-rose-950/85 border-rose-400/50 text-rose-200'
                : 'bg-[#121038]/90 border-[#ffd54f]/50 text-[#ffd54f]'
            }`}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>

          <button
            onClick={() => {
              playClick();
              onRequestReset();
            }}
            title="Reset All Progress"
            className="px-3 py-2 rounded-full bg-[#121038]/90 hover:bg-rose-950/80 border border-white/20 hover:border-rose-400/50 text-slate-200 hover:text-rose-200 font-body font-extrabold text-xs sm:text-sm flex items-center gap-1 shadow-lg transition cursor-pointer"
          >
            <RotateCcw size={15} />
            <span className="hidden xl:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* 7-Stage Overall Progress Tracker Bar */}
      <div className="pointer-events-auto mt-1.5 w-full max-w-2xl flex items-center gap-2.5 bg-[#120e34]/85 border border-white/15 rounded-full px-3.5 py-1 backdrop-blur-md shadow-md">
        <span className="font-display text-[11px] sm:text-xs text-[#ffd54f] shrink-0">
          Progress: {completedCount} / {STAGES.length} Stages
        </span>
        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00e5ff] via-[#ffd54f] to-[#00e676] rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        {slideInfo && (
          <span className="font-display text-[11px] sm:text-xs text-[#00e5ff] shrink-0 border-l border-white/20 pl-2.5">
            Slide {slideInfo.current}/{slideInfo.total}
          </span>
        )}
      </div>
    </header>
  );
}
