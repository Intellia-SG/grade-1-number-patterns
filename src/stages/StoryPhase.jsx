import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Image as ImageIcon, Box, Sparkles, Volume2, Play } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram, PipMascot, SingaporeStudentBadge } from '../components/PatternVisuals.jsx';
import { STORY_SLIDES } from '../data/patternData.js';
import { playClick, stopNarration } from '../audio.js';
import { playStageNarration } from '../narration.js';

export function StoryPhase({
  muted,
  maxSlideReached = 0,
  wonderSolved = false,
  isCompleted,
  onSlideProgress,
  onComplete
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [viewMode, setViewMode] = useState('image');
  const [imgFailed, setImgFailed] = useState({});
  const [activeHopIdx, setActiveHopIdx] = useState(-1);
  const hopTimerRef = useRef(null);

  const slide = STORY_SLIDES[slideIdx];
  const furthestSlide = Math.max(maxSlideReached, slideIdx);
  const allSlidesRead = isCompleted || furthestSlide >= STORY_SLIDES.length - 1;

  useEffect(() => {
    setActiveHopIdx(-1);
    if (hopTimerRef.current) clearInterval(hopTimerRef.current);
    if (onSlideProgress) {
      onSlideProgress(slideIdx, STORY_SLIDES.length);
    }
    playStageNarration(slide.audioKey, muted);
    return () => {
      stopNarration();
      if (hopTimerRef.current) clearInterval(hopTimerRef.current);
    };
  }, [slideIdx, muted]);

  const animatePatternModel = () => {
    if (hopTimerRef.current) clearInterval(hopTimerRef.current);
    playClick();
    let idx = 0;
    setActiveHopIdx(0);
    hopTimerRef.current = setInterval(() => {
      idx++;
      if (idx >= slide.visualSeq.length) {
        clearInterval(hopTimerRef.current);
        setActiveHopIdx(slide.visualSeq.length - 1);
      } else {
        playClick();
        setActiveHopIdx(idx);
      }
    }, 520);
  };

  const goNext = () => {
    stopNarration();
    playClick();
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onComplete();
    }
  };

  const goPrev = () => {
    stopNarration();
    playClick();
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-between p-2.5 sm:p-4 relative overflow-y-auto md:overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl flex-1 min-h-0 bg-[#181448]/95 border border-orange-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-7 items-center fade-in-up z-20 overflow-y-auto custom-scroll">
        {/* Left Column: Toggleable Story Art / Animated Pattern Model */}
        <div className="flex flex-col gap-2.5 min-h-0">
          <div className="bg-[#0e0b2c]/90 border border-white/15 rounded-2xl p-2.5 sm:p-3 flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#ffd54f] font-extrabold text-xs flex items-center gap-1">
                🇸🇬 {slide.sceneTag}
              </span>

              <div className="flex gap-1 bg-black/45 p-1 rounded-full border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setViewMode('image');
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                    viewMode === 'image' ? 'bg-[#4a2c8a] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <ImageIcon size={13} />
                  <span>Story Art</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setViewMode('interactive');
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                    viewMode === 'interactive' ? 'bg-[#4a2c8a] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Box size={13} />
                  <span>Pattern Model</span>
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/15 h-52 sm:h-64 md:h-[265px] w-full bg-[#0d0a2d] flex items-center justify-center">
              {viewMode === 'image' && !imgFailed[slide.id] ? (
                <img
                  src={slide.image}
                  alt={slide.title}
                  onError={() => setImgFailed(prev => ({ ...prev, [slide.id]: true }))}
                  className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 p-3 w-full">
                  <div className="flex items-center gap-3">
                    <SingaporeStudentBadge character="kai" size={50} />
                    <PipMascot mood="happy" size={56} />
                    <SingaporeStudentBadge character="mei" size={50} />
                  </div>
                  <NumberHopDiagram
                    sequence={slide.visualSeq}
                    ruleLabel={slide.visualRule}
                    highlightRule={true}
                    activeHopIndex={activeHopIdx}
                  />
                  <button
                    type="button"
                    onClick={animatePatternModel}
                    className="bg-[#00e5ff]/20 hover:bg-[#00e5ff]/35 border border-[#00e5ff] text-[#00e5ff] font-display text-xs px-4 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play size={13} />
                    <span>Animate Hops</span>
                  </button>
                </div>
              )}

              <div className="absolute bottom-2 right-2 bg-[#12072b]/85 border border-white/20 rounded-2xl p-1.5 backdrop-blur-md shadow-lg pointer-events-none">
                <PipMascot mood="happy" size={38} />
              </div>
            </div>
          </div>

          <div className="bg-[#100729]/90 border border-purple-400/30 rounded-2xl p-2">
            <NumberHopDiagram
              sequence={slide.visualSeq}
              ruleLabel={slide.visualRule}
              highlightRule={true}
              activeHopIndex={activeHopIdx}
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-start text-left justify-center gap-2.5 sm:gap-3">
          <div className="w-full flex items-center justify-between gap-2">
            <span className="bg-orange-500/20 border border-orange-400/50 text-orange-300 font-display text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              Stage 2 · Slide {slideIdx + 1} of {STORY_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => playStageNarration(slide.audioKey, muted)}
              className="bg-purple-800/70 hover:bg-purple-700 border border-purple-300/40 text-white font-display text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
            >
              <Volume2 size={14} />
              <span>Listen</span>
            </button>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl text-[#ffd54f] leading-tight m-0">
            {slide.title}
          </h2>

          <p className="text-slate-100 text-sm sm:text-lg leading-relaxed font-extrabold m-0">
            {slide.body}
          </p>

          <div className="w-full bg-amber-400/15 border border-amber-400/45 rounded-2xl px-4 py-2 text-[#ffd54f] font-display text-sm sm:text-base flex items-center gap-2 shadow-md">
            <Sparkles size={16} className="shrink-0" />
            <span>{slide.quote}</span>
          </div>

          {slideIdx === STORY_SLIDES.length - 1 && (
            <div className="w-full bg-emerald-500/15 border border-emerald-400/45 rounded-2xl px-4 py-2 text-left">
              <div className="text-[#00e676] font-extrabold text-xs mb-0.5">
                🔍 WONDER MYSTERY SOLVED
              </div>
              <p className="text-white text-xs sm:text-sm font-bold m-0">
                {wonderSolved
                  ? 'Just like you solved in Stage 1, 2, 4, 6, 8 jumps by +2 to reach 10!'
                  : 'The lily pads jumped by +2 each hop: 2, 4, 6, 8, 10!'}
              </p>
            </div>
          )}

          <div className="flex items-center gap-3 w-full">
            <SingaporeStudentBadge character={slideIdx % 2 === 0 ? 'kai' : 'mei'} size={48} />
            <div className="bg-white text-[#0a0a2e] rounded-2xl px-4 py-2 font-display text-sm sm:text-base shadow-xl flex-1 leading-snug">
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sequential Navigation Row */}
      <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 pt-2.5 z-20 shrink-0">
        <button
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="btn-secondary text-sm sm:text-base px-5 py-2"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {STORY_SLIDES.map((_, i) => {
            const canVisit = isCompleted || i <= furthestSlide;
            return (
              <button
                key={i}
                disabled={!canVisit}
                title={canVisit ? `Slide ${i + 1}` : 'Read earlier slides first'}
                onClick={() => {
                  if (canVisit) {
                    stopNarration();
                    playClick();
                    setSlideIdx(i);
                  }
                }}
                className={`rounded-full transition-all ${
                  i === slideIdx
                    ? 'w-5 h-5 bg-[#00e5ff] border-2 border-white shadow-[0_0_14px_rgba(0,229,255,0.85)] cursor-pointer'
                    : canVisit
                    ? 'w-3.5 h-3.5 bg-[#4caf50] hover:scale-110 cursor-pointer'
                    : 'w-3 h-3 bg-white/20 cursor-not-allowed'
                }`}
              />
            );
          })}
        </div>

        <button onClick={goNext} className="btn-gold text-sm sm:text-base px-6 py-2">
          <span>
            {slideIdx === STORY_SLIDES.length - 1
              ? allSlidesRead
                ? 'Unlock Explore Lab 🧩'
                : 'Finish Story'
              : 'Next Slide'}
          </span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
