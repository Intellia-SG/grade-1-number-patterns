import React, { useState, useEffect } from 'react';
import { Volume2, Lock, CheckCircle2, Unlock, ArrowLeft, ArrowRight } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram, PipMascot } from '../components/PatternVisuals.jsx';
import { ConceptCard } from '../components/shared/ConceptCard.jsx';
import { StatusBanner } from '../components/shared/StatusBanner.jsx';
import { LEARN_LESSONS } from '../data/patternData.js';
import { playClick, playSFX, stopNarration } from '../audio.js';
import { playStageNarration, speakSuccess, speakTryAgain } from '../narration.js';

export function LearnPhase({ muted, learnedIds = [], isCompleted, onLessonComplete, onComplete }) {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [selectedCheck, setSelectedCheck] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const lesson = LEARN_LESSONS[lessonIdx];
  const isLessonDone = learnedIds.includes(lesson.id);
  const allLearned = isCompleted || LEARN_LESSONS.every(l => learnedIds.includes(l.id));

  useEffect(() => {
    playStageNarration(`learn_${lesson.id}`, muted);
    return () => stopNarration();
  }, [lessonIdx, lesson.id, muted]);

  useEffect(() => {
    setSelectedCheck(isLessonDone ? lesson.checkAnswer : null);
    setFeedback(
      isLessonDone ? { ok: true, msg: `Rule mastered! ${lesson.tip}` } : null
    );
  }, [lessonIdx, isLessonDone, lesson.checkAnswer, lesson.tip]);

  const handleCheck = (opt) => {
    playClick();
    setSelectedCheck(opt);
    if (opt === lesson.checkAnswer) {
      playSFX('correct');
      setFeedback({ ok: true, msg: `Spot on! ${lesson.tip}` });
      speakSuccess(`Great job! ${lesson.tip}`, muted);
      onLessonComplete(lesson.id);
    } else {
      playSFX('wrong');
      setFeedback({ ok: false, msg: `Try again! Remember: ${lesson.tip}` });
      speakTryAgain(`Try again! ${lesson.tip}`, muted);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl md:h-full md:max-h-[820px] bg-[#181448]/95 border border-pink-400/40 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="phase-band phase-band--learn mb-2 shrink-0" />

        <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">🎓</span>
            <div className="text-left">
              <h2 className="font-display text-xl sm:text-2xl text-white leading-tight">
                Stage 4 · Learn Number Pattern Rules
              </h2>
              <p className="text-xs sm:text-sm font-extrabold text-pink-300">
                Complete all 6 mini-lessons ({learnedIds.length} / 6 done) to unlock Stage 5: Practice!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => playStageNarration(`learn_${lesson.id}`, muted)}
            className="bg-pink-900/70 hover:bg-pink-800 border border-pink-400/40 text-white font-display text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer transition"
          >
            <Volume2 size={14} />
            <span>Listen to Rule</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 w-full flex-1 min-h-0 overflow-y-auto md:overflow-hidden">
          {/* Left Column: 6 Sequential Mini-Lessons */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 min-h-0 overflow-y-auto custom-scroll pr-1">
            <div className="flex flex-col gap-2">
              {LEARN_LESSONS.map((item, idx) => {
                const done = learnedIds.includes(item.id);
                const unlocked = idx === 0 || learnedIds.includes(LEARN_LESSONS[idx - 1].id) || isCompleted;
                const active = idx === lessonIdx;

                return (
                  <button
                    key={item.id}
                    disabled={!unlocked}
                    onClick={() => {
                      if (unlocked) {
                        playClick();
                        setLessonIdx(idx);
                      }
                    }}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all ${
                      active
                        ? 'border-pink-400 bg-[#2a1548] text-white shadow-[0_0_18px_rgba(255,64,129,0.35)] cursor-pointer'
                        : done
                        ? 'border-[#4caf50]/60 bg-[#4caf50]/15 text-emerald-100 cursor-pointer hover:border-[#81c784]'
                        : unlocked
                        ? 'border-purple-400/30 bg-[#14092d] text-slate-100 cursor-pointer hover:border-pink-300/60'
                        : 'border-white/10 bg-[#0e0621]/50 text-slate-400 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{unlocked ? item.icon : '🔒'}</span>
                      <div>
                        <p className="font-display text-xs sm:text-sm leading-tight">{item.title}</p>
                        <p className="text-[10px] font-bold text-slate-300">{item.badge}</p>
                      </div>
                    </div>
                    <span className="shrink-0">
                      {done ? (
                        <CheckCircle2 size={16} color="#81c784" />
                      ) : unlocked ? (
                        <Unlock size={15} color="#00e5ff" />
                      ) : (
                        <Lock size={14} color="#94a3b8" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                playClick();
                onComplete();
              }}
              disabled={!allLearned}
              className="btn-gold text-sm sm:text-base py-3 px-4 w-full shrink-0"
            >
              <span>
                {allLearned
                  ? 'Unlock Stage 5: Practice 🎮 →'
                  : `🔒 Learn All 6 (${learnedIds.length}/6)`}
              </span>
            </button>
          </div>

          {/* Right Column: Standard ConceptCard + Quick Check */}
          <div className="md:col-span-8 flex flex-col justify-between gap-3 overflow-y-auto custom-scroll">
            <ConceptCard
              title={`${lesson.icon} ${lesson.title}`}
              badge={`Rule: ${lesson.rule}`}
              paragraphs={[lesson.explanation]}
              tip={lesson.tip}
              visual={
                <NumberHopDiagram
                  sequence={lesson.exampleSeq}
                  ruleLabel={lesson.rule}
                  highlightRule={true}
                />
              }
            >
              {/* Quick Check Box inside ConceptCard */}
              <div className="bg-[#1a0f3b] border border-amber-400/40 rounded-2xl p-3.5 flex flex-col items-center gap-2.5 mt-1">
                <div className="flex items-center gap-2">
                  <PipMascot mood={isLessonDone ? 'happy' : 'think'} size={36} />
                  <p className="font-display text-white text-sm sm:text-base text-left m-0">
                    {lesson.checkQuestion}
                  </p>
                </div>

                <NumberHopDiagram sequence={lesson.checkSeq} />

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {lesson.checkOptions.map(opt => {
                    const isPicked = selectedCheck === opt;
                    const isRight = opt === lesson.checkAnswer;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleCheck(opt)}
                        className={`min-w-[80px] py-2 px-5 rounded-xl font-display text-lg border-2 transition cursor-pointer ${
                          isPicked && isRight
                            ? 'bg-[#00e676] text-[#0a0a2e] border-white scale-105'
                            : isPicked && !isRight
                            ? 'bg-[#ef5350] text-white border-rose-200 animate-shake'
                            : 'bg-[#261657] text-white border-purple-300/40 hover:border-[#ffd54f] hover:scale-105'
                        }`}
                      >
                        {opt}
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
            </ConceptCard>

            <div className="flex items-center justify-between pt-1 shrink-0">
              <button
                onClick={() => {
                  playClick();
                  setLessonIdx(i => Math.max(0, i - 1));
                }}
                disabled={lessonIdx === 0}
                className="btn-secondary text-xs sm:text-sm px-4 py-2"
              >
                <ArrowLeft size={15} />
                <span>Previous Rule</span>
              </button>

              {lessonIdx < LEARN_LESSONS.length - 1 ? (
                <button
                  disabled={!isLessonDone && !isCompleted}
                  onClick={() => {
                    playClick();
                    setLessonIdx(i => i + 1);
                  }}
                  className="btn-gold text-xs sm:text-sm px-5 py-2"
                >
                  <span>{isLessonDone || isCompleted ? 'Next Rule' : 'Answer Quick Check First'}</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  disabled={!allLearned}
                  onClick={() => {
                    playClick();
                    onComplete();
                  }}
                  className="btn-gold text-xs sm:text-sm px-5 py-2"
                >
                  <span>{allLearned ? 'Unlock Practice Stage 🎮' : 'Finish All 6 Rules First'}</span>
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
