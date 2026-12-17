import React, { useState, useEffect, useRef } from 'react';
import { Volume2, CheckCircle2, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram, PictureClusterSVG, PipMascot } from '../components/PatternVisuals.jsx';
import { StatusBanner } from '../components/shared/StatusBanner.jsx';
import { EXPLORE_CATEGORIES } from '../data/patternData.js';
import { playClick, playSFX, stopNarration } from '../audio.js';
import { playStageNarration, speakSuccess, speakTryAgain } from '../narration.js';

const CATEGORY_PIC_META = {
  objects: {
    kind: 'balloon',
    counts: [1, 2, 3],
    optionCards: [
      { value: 3, kind: 'balloon', count: 3, label: '3 Balloons' },
      { value: 4, kind: 'balloon', count: 4, label: '4 Balloons' },
      { value: 5, kind: 'balloon', count: 5, label: '5 Balloons' }
    ]
  },
  fruits: {
    kind: 'strawberry',
    counts: [2, 4, 6],
    optionCards: [
      { value: 7, kind: 'strawberry', count: 7, label: '7 Berries' },
      { value: 8, kind: 'strawberry', count: 8, label: '8 Berries' },
      { value: 10, kind: 'strawberry', count: 10, label: '10 Berries' }
    ]
  },
  shapes: {
    kind: 'star',
    sequenceKinds: ['star', 'diamond', 'star', 'diamond', 'star'],
    optionCards: [
      { value: 1, kind: 'star', count: 1, label: '1 ★ Star' },
      { value: 2, kind: 'diamond', count: 1, label: '2 ◆ Diamond' },
      { value: 3, kind: 'circle', count: 1, label: '3 ● Circle' }
    ]
  },
  toys: {
    kind: 'car',
    counts: [7, 6, 5],
    optionCards: [
      { value: 3, kind: 'car', count: 3, label: '3 Toy Cars' },
      { value: 4, kind: 'car', count: 4, label: '4 Toy Cars' },
      { value: 6, kind: 'car', count: 6, label: '6 Toy Cars' }
    ]
  },
  numbers: {
    kind: 'block',
    counts: [5, 10, 15],
    optionCards: [
      { value: 16, kind: 'block', count: 4, label: '16' },
      { value: 20, kind: 'block', count: 5, label: '20' },
      { value: 25, kind: 'block', count: 6, label: '25' }
    ]
  }
};

export function ExplorePhase({ muted, exploredIds = [], isCompleted, onCategoryComplete, onComplete }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Interactive Simulation States
  const [previewStep, setPreviewStep] = useState(-1);
  const [customStart, setCustomStart] = useState(2);
  const [customStep, setCustomStep] = useState(2);
  const [simHopIndex, setSimHopIndex] = useState(-1);
  const simTimerRef = useRef(null);

  const cat = EXPLORE_CATEGORIES[activeIdx];
  const picMeta = CATEGORY_PIC_META[cat.id];
  const isCatDone = exploredIds.includes(cat.id);
  const allExplored = isCompleted || EXPLORE_CATEGORIES.every(c => exploredIds.includes(c.id));

  useEffect(() => {
    playStageNarration(`explore_${cat.id}`, muted);
    return () => {
      stopNarration();
      if (simTimerRef.current) clearInterval(simTimerRef.current);
    };
  }, [activeIdx, cat.id, muted]);

  useEffect(() => {
    setPickedOption(isCatDone ? cat.answer : null);
    setFeedback(isCatDone ? { ok: true, msg: `Explored! ${cat.ruleText}` } : null);
    setPreviewStep(-1);
    setSimHopIndex(-1);
    if (simTimerRef.current) clearInterval(simTimerRef.current);
  }, [activeIdx, isCatDone, cat.answer, cat.ruleText]);

  const handlePick = (val) => {
    playClick();
    stopNarration();
    setPickedOption(val);
    if (val === cat.answer) {
      playSFX('correct');
      setFeedback({ ok: true, msg: `Yes! ${cat.ruleText}!` });
      speakSuccess(`Great job! ${cat.ruleText}`, muted);
      onCategoryComplete(cat.id);
    } else {
      playSFX('wrong');
      setFeedback({ ok: false, msg: `Hint: ${cat.hint}` });
      speakTryAgain(cat.hint, muted);
    }
  };

  // Safe Grade 1 sandbox sequence (keeps all numbers >= 0)
  const effectiveStart =
    customStep < 0 && customStart + customStep * 4 < 0
      ? Math.abs(customStep) * 4 + 2
      : customStart;

  const sandboxSequence = [
    effectiveStart,
    effectiveStart + customStep,
    effectiveStart + customStep * 2,
    effectiveStart + customStep * 3,
    effectiveStart + customStep * 4
  ];

  const runBoxAnimation = (totalSteps, setter) => {
    if (simTimerRef.current) clearInterval(simTimerRef.current);
    playClick();
    let step = 0;
    setter(0);
    simTimerRef.current = setInterval(() => {
      step++;
      if (step >= totalSteps) {
        clearInterval(simTimerRef.current);
        setter(totalSteps - 1);
      } else {
        playClick();
        setter(step);
      }
    }, 520);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl md:h-full md:max-h-[840px] bg-[#181448]/95 border border-[#00e5ff]/40 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="phase-band phase-band--explore mb-1.5 shrink-0" />

        <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">🧩</span>
            <div className="text-left">
              <h2 className="font-display text-lg sm:text-2xl text-white leading-tight m-0">
                Stage 3 · Explore Patterns Lab
              </h2>
              <p className="text-xs sm:text-sm font-extrabold text-[#00e5ff] m-0">
                Complete all 5 pattern boxes ({exploredIds.length} / 5 done) to unlock Stage 4: Learn!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => playStageNarration(`explore_${cat.id}`, muted)}
            className="bg-cyan-900/70 hover:bg-cyan-800 border border-[#00e5ff]/45 text-white font-display text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
          >
            <Volume2 size={14} />
            <span>Listen</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full flex-1 min-h-0 overflow-y-auto md:overflow-hidden">
          {/* Left Sidebar: 5 Categories */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 min-h-0 overflow-y-auto custom-scroll pr-1">
            <div className="flex flex-col gap-2">
              {EXPLORE_CATEGORIES.map((c, idx) => {
                const done = exploredIds.includes(c.id);
                const active = idx === activeIdx;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      playClick();
                      setActiveIdx(idx);
                    }}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#00e5ff] bg-[#1e2852] text-white shadow-[0_0_18px_rgba(0,229,255,0.3)]'
                        : done
                        ? 'border-[#4caf50]/60 bg-[#4caf50]/15 text-emerald-100 hover:border-[#81c784]'
                        : 'border-purple-500/25 bg-[#13082b]/85 text-slate-200 hover:border-[#00e5ff]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl sm:text-2xl">{c.icon}</span>
                      <div>
                        <p className="font-display text-sm sm:text-base leading-tight m-0">{c.label}</p>
                        <p className="text-[11px] font-bold text-slate-300 m-0">
                          {done ? 'Completed!' : 'Tap to explore'}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0">
                      {done ? <CheckCircle2 size={16} color="#81c784" /> : active ? '👉' : '○'}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                stopNarration();
                playClick();
                onComplete();
              }}
              disabled={!allExplored}
              className="btn-gold text-sm sm:text-base py-2.5 px-4 w-full shrink-0"
            >
              <span>
                {allExplored
                  ? 'Unlock Stage 4: Learn 🎓 →'
                  : `🔒 Explore All 5 (${exploredIds.length}/5)`}
              </span>
            </button>
          </div>

          {/* Right Panel: Interactive Visual Simulation & Picture Selection */}
          <div className="md:col-span-8 bg-[#12082b]/95 border border-white/15 rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-2.5 min-h-0 overflow-y-auto custom-scroll">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2">
              <h3 className="font-display text-lg sm:text-2xl text-[#00e5ff] flex items-center gap-2 m-0">
                <span>{cat.icon}</span>
                <span>{cat.title}</span>
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runBoxAnimation(cat.items.length, setPreviewStep)}
                  className="bg-[#00e5ff]/20 hover:bg-[#00e5ff]/35 border border-[#00e5ff]/60 text-[#00e5ff] font-display text-xs px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer transition"
                >
                  <Play size={12} />
                  <span>Animate Pattern</span>
                </button>
                <span className="text-xs font-display bg-white/10 px-3 py-1 rounded-full text-slate-200">
                  Box {activeIdx + 1} / 5
                </span>
              </div>
            </div>

            <p className="text-slate-100 text-sm sm:text-base font-extrabold text-left m-0">
              {cat.desc}
            </p>

            {/* Crisp High-Quality SVG Picture Sequence Cards */}
            <div className={`grid gap-2.5 w-full ${cat.items.length > 4 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-2 sm:grid-cols-4'}`}>
              {cat.items.map((item, idx) => {
                const isMystery = item.label === '?';
                const revealed = isMystery && isCatDone;
                const isHighlighted = previewStep === idx;
                const itemKind =
                  cat.id === 'shapes'
                    ? isMystery && revealed
                      ? 'diamond'
                      : picMeta.sequenceKinds[idx] || 'star'
                    : picMeta.kind;

                const itemCount =
                  cat.id === 'numbers'
                    ? Math.min(8, Math.max(1, Math.round((revealed ? cat.answer : Number(item.label)) / 5)))
                    : isMystery
                    ? cat.answer
                    : Number(item.label) || 1;

                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-2.5 border-2 flex flex-col items-center justify-center gap-1 min-h-[96px] transition-all duration-300 ${
                      isHighlighted
                        ? 'border-[#00e5ff] bg-[#1b2e5e] scale-105 shadow-[0_0_18px_rgba(0,229,255,0.6)]'
                        : isMystery && !revealed
                        ? 'bg-amber-400/15 border-[#ffd54f] animate-pulse'
                        : revealed
                        ? 'bg-[#4caf50]/20 border-[#81c784] animate-pop-in'
                        : 'bg-[#1c1042] border-white/15'
                    }`}
                  >
                    {isMystery && !revealed ? (
                      <span className="text-3xl font-display text-[#ffd54f]">?</span>
                    ) : (
                      <PictureClusterSVG
                        kind={itemKind}
                        count={cat.id === 'shapes' ? 1 : itemCount}
                        size={cat.items.length > 4 ? 54 : 76}
                      />
                    )}
                    <span className="font-display text-sm sm:text-base text-[#ffd54f]">
                      {revealed ? cat.answer : item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Workable Frog Hopper Sandbox inside Box 5 (Number Sequences) */}
            {cat.id === 'numbers' && (
              <div className="bg-[#1b1040] border border-[#00e5ff]/35 rounded-2xl p-3 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-xs sm:text-sm text-[#00e5ff]">
                    🐸 Frog Hopper Simulation:
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-300">Start:</span>
                    {[2, 5, 10, 12].map(s => (
                      <button
                        key={s}
                        onClick={() => {
                          playClick();
                          setCustomStart(s);
                          setSimHopIndex(-1);
                        }}
                        className={`px-2 py-0.5 rounded-lg font-display text-xs cursor-pointer ${
                          customStart === s ? 'bg-[#ffd54f] text-[#0a0a2e]' : 'bg-white/10 text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-300 ml-1">Rule:</span>
                    {[1, 2, 5, -1, -2].map(step => (
                      <button
                        key={step}
                        onClick={() => {
                          playClick();
                          setCustomStep(step);
                          setSimHopIndex(-1);
                        }}
                        className={`px-2 py-0.5 rounded-lg font-display text-xs cursor-pointer ${
                          customStep === step ? 'bg-[#00e5ff] text-[#0a0a2e]' : 'bg-white/10 text-white'
                        }`}
                      >
                        {step > 0 ? `+${step}` : step}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => runBoxAnimation(sandboxSequence.length, setSimHopIndex)}
                      className="ml-1 bg-emerald-500 hover:bg-emerald-400 text-[#0a0a2e] font-display text-xs px-3 py-1 rounded-full cursor-pointer"
                    >
                      🐸 Hop!
                    </button>
                  </div>
                </div>
                <NumberHopDiagram
                  sequence={sandboxSequence}
                  ruleLabel={customStep > 0 ? `+${customStep}` : `${customStep}`}
                  activeHopIndex={simHopIndex}
                />
              </div>
            )}

            {/* Visual Picture Selection Grid */}
            <div className="bg-[#1a0f3b] border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <PipMascot mood={isCatDone ? 'happy' : 'think'} size={34} />
                <span className="font-display text-sm sm:text-base text-white">
                  Select the matching picture for {cat.label}:
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 w-full max-w-xl">
                {picMeta.optionCards.map(card => {
                  const selected = pickedOption === card.value;
                  const correct = card.value === cat.answer;
                  return (
                    <button
                      key={card.value}
                      onClick={() => handlePick(card.value)}
                      className={`py-2 px-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                        selected && correct
                          ? 'bg-[#00e676]/25 text-white border-[#00e676] scale-105 shadow-[0_0_16px_rgba(0,230,118,0.45)]'
                          : selected && !correct
                          ? 'bg-[#ef5350]/30 text-white border-[#ef5350] animate-shake'
                          : 'bg-[#261657] text-white border-purple-300/40 hover:border-[#00e5ff] hover:scale-[1.03]'
                      }`}
                    >
                      <PictureClusterSVG kind={card.kind} count={card.count} size={62} />
                      <span className="font-display text-xs sm:text-sm text-[#ffd54f]">{card.label}</span>
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <StatusBanner variant={feedback.ok ? 'success' : 'warning'}>
                  {feedback.msg}
                </StatusBanner>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 shrink-0">
              <button
                onClick={() => {
                  playClick();
                  setActiveIdx(i => Math.max(0, i - 1));
                }}
                disabled={activeIdx === 0}
                className="btn-secondary text-xs sm:text-sm px-4 py-2"
              >
                <ArrowLeft size={15} />
                <span>Previous Box</span>
              </button>

              {activeIdx < EXPLORE_CATEGORIES.length - 1 ? (
                <button
                  onClick={() => {
                    playClick();
                    setActiveIdx(i => i + 1);
                  }}
                  className="btn-gold text-xs sm:text-sm px-5 py-2"
                >
                  <span>Next Box</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    stopNarration();
                    playClick();
                    onComplete();
                  }}
                  disabled={!allExplored}
                  className="btn-gold text-xs sm:text-sm px-5 py-2"
                >
                  <span>{allExplored ? 'Go to Learn Stage 🎓' : 'Complete All 5 First'}</span>
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
