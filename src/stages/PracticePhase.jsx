import React, { useState, useEffect } from 'react';
import { Volume2, ArrowRight, RotateCcw, Lock, ArrowLeft, Lightbulb } from 'lucide-react';
import { BgSymbols } from '../components/TopNav.jsx';
import { NumberHopDiagram } from '../components/PatternVisuals.jsx';
import { NumberPadInput } from '../components/shared/NumberPadInput.jsx';
import { HintOverlay } from '../components/shared/HintOverlay.jsx';
import { FeedbackOverlay } from '../components/shared/FeedbackOverlay.jsx';
import { PRACTICE_WORLDS, WORLD_QUESTIONS } from '../data/practiceWorldsData.js';
import { playClick, playSFX, stopNarration } from '../audio.js';
import { playStageNarration } from '../narration.js';

export function PracticePhase({
  muted,
  worldResults = Array(10).fill(null),
  isCompleted,
  addXp,
  onRecordStreak,
  onFinishWorld,
  onComplete
}) {
  const [activeWorld, setActiveWorld] = useState(null);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  if (activeWorld !== null) {
    return (
      <PracticeQuiz
        worldIndex={activeWorld}
        muted={muted}
        addXp={addXp}
        onRecordStreak={onRecordStreak}
        onFinish={(starsEarned) => {
          stopNarration();
          if (starsEarned != null) {
            onFinishWorld(activeWorld, starsEarned);
          }
          setActiveWorld(null);
        }}
      />
    );
  }

  return (
    <PracticeWorldSelect
      muted={muted}
      worldResults={worldResults}
      isCompleted={isCompleted}
      onPlay={(idx) => {
        stopNarration();
        playClick();
        setActiveWorld(idx);
      }}
      onGoChallenge={() => {
        stopNarration();
        playClick();
        onComplete();
      }}
    />
  );
}

function PracticeWorldSelect({ muted, worldResults, isCompleted, onPlay, onGoChallenge }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted =
    isCompleted || (worldResults.length === 10 && worldResults.every(r => r != null && r > 0));

  useEffect(() => {
    playStageNarration('practice_worlds_intro', muted);
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl md:h-full md:max-h-[820px] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 px-5 overflow-hidden">
        <div className="phase-band phase-band--practice mb-1.5 shrink-0" />

        <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl">🎮</span>
            <div className="text-left">
              <h2 className="font-display text-xl sm:text-3xl text-[#81c784] m-0">
                Stage 5 · 10 Pattern Game Worlds
              </h2>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-200">
                100 Unique Questions · Get 4/10 Correct to Unlock Next World
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => playStageNarration('practice_worlds_intro', muted)}
              className="bg-emerald-900/70 hover:bg-emerald-800 border border-emerald-400/40 text-white font-display text-xs px-3 py-2 rounded-full flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 size={14} />
              <span>Guide</span>
            </button>

            <div className="bg-[#120e34]/95 border border-emerald-400/40 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
              <span className="text-[#ffd54f] text-base">⭐</span>
              <span className="font-display text-white text-sm sm:text-base">
                {totalStars} / 30
              </span>
            </div>

            <button
              onClick={onGoChallenge}
              disabled={!allWorldsCompleted}
              className="btn-gold text-xs sm:text-sm px-5 py-2"
            >
              {!allWorldsCompleted && <Lock size={14} />}
              <span>
                {allWorldsCompleted ? 'Unlock Stage 6: Challenge ⚡ →' : 'Clear All 10 Worlds'}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 w-full flex-1 min-h-0 overflow-y-auto custom-scroll p-1">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <button
                key={w.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onPlay(idx)}
                className={`p-3 sm:p-4 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[140px] sm:min-h-[155px] ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/55 hover:border-[#00e5ff] hover:scale-[1.03] cursor-pointer shadow-xl'
                    : 'bg-[#100724]/45 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{idx + 1}</span>
                  <span className="text-[#81c784] font-mono">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-5xl my-1">{isUnlocked ? w.icon : '🔒'}</span>

                <div>
                  <div className="font-display text-white text-sm sm:text-base leading-tight">
                    {w.name}
                  </div>
                  <div className="text-[11px] font-bold text-cyan-200/80 mt-0.5">
                    {w.ruleTheme}
                  </div>
                </div>

                <div className="mt-1">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-[#ffd54f] text-sm sm:text-base tracking-widest font-black">
                        {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-[#00e676] text-xs font-display">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[11px] font-extrabold">Need 4/10 in W{idx}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PracticeQuiz({ worldIndex, muted, addXp, onRecordStreak, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const questions = WORLD_QUESTIONS[worldIndex];
  const [qIndex, setQIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [padInput, setPadInput] = useState('');
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [forceHint, setForceHint] = useState(false);
  const [feedbackModal, setFeedbackModal] = useState(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);

  const qData = questions[qIndex];

  // Reset question UI state ONLY when advancing question, changing world, or retrying
  useEffect(() => {
    setPickedOption(null);
    setPadInput('');
    setAttemptCount(0);
    setForceHint(false);
    setFeedbackModal(null);
    setSolvedCurrent(false);
  }, [qIndex, worldIndex, runId]);

  // Separate effect for narration so toggling Mute/Unmute never wipes user's current answer!
  useEffect(() => {
    if (lives > 0 && !solvedCurrent && qData) {
      playStageNarration(qData.audioKey, muted);
    }
    return () => stopNarration();
  }, [qIndex, worldIndex, runId, muted]);

  const restartQuiz = () => {
    stopNarration();
    playClick();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setRunId(r => r + 1);
  };

  const evaluateAnswer = (submitted) => {
    if (solvedCurrent || lives <= 0 || feedbackModal) return;
    stopNarration();

    const isRight = String(submitted).trim() === String(qData.answer).trim();

    if (isRight) {
      playSFX('correct');
      const nextCorrect = correctCount + 1;
      const nextStreak = streak + 1;
      setCorrectCount(nextCorrect);
      setStreak(nextStreak);
      onRecordStreak(nextStreak);
      const earned = attemptCount === 0 ? 15 : 10;
      addXp(earned);
      setSolvedCurrent(true);
      setFeedbackModal({
        isCorrect: true,
        xpEarned: earned,
        title: 'Spot On! 🎉',
        explanation: qData.explanation,
        pendingCorrect: nextCorrect
      });
    } else {
      playSFX('wrong');
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      setAttemptCount(c => c + 1);
      setForceHint(true);
      if (nextLives > 0) {
        playStageNarration(qData.hintAudioKey, muted);
      }
    }
  };

  const handleContinueAfterCorrect = () => {
    stopNarration();
    playClick();
    const finalCorrect = feedbackModal?.pendingCorrect ?? correctCount;
    setFeedbackModal(null);

    if (qIndex < questions.length - 1) {
      setQIndex(i => i + 1);
    } else {
      let stars = 0;
      if (finalCorrect >= 8) stars = 3;
      else if (finalCorrect >= 6) stars = 2;
      else if (finalCorrect >= 4) stars = 1;
      onFinish(stars);
    }
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / questions.length) * 100);
  const showVisualDots =
    worldIndex <= 3 &&
    qData.sequence.every(v => v === '?' || (typeof v === 'number' && v > 0 && v <= 10));
  const dotKind = worldIndex === 0 ? 'balloon' : worldIndex === 1 ? 'car' : worldIndex === 2 ? 'strawberry' : 'star';

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <FeedbackOverlay
        feedback={feedbackModal}
        onContinue={handleContinueAfterCorrect}
      />

      <div className="w-full max-w-4xl md:h-full md:max-h-[820px] flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-hidden">
        <div className="w-full flex items-center justify-between mb-2 shrink-0">
          <button
            onClick={() => {
              stopNarration();
              playClick();
              onFinish(null);
            }}
            className="btn-secondary text-xs sm:text-sm px-4 py-1.5"
          >
            <ArrowLeft size={15} />
            <span>All 10 Worlds</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                const next = !forceHint;
                setForceHint(next);
                if (next) {
                  playStageNarration(qData.hintAudioKey, muted);
                } else {
                  stopNarration();
                }
              }}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-300/40 text-purple-100 font-display text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb size={14} />
              <span>{forceHint ? 'Hide Hint' : 'Hint (🔊)'}</span>
            </button>

            <button
              type="button"
              onClick={() => playStageNarration(qData.audioKey, muted)}
              className="bg-cyan-900/75 hover:bg-cyan-800 border border-cyan-400/45 text-white font-display text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 size={14} />
              <span>Hear Q</span>
            </button>
          </div>
        </div>

        <div className="w-full flex-1 min-h-0 bg-[#181448]/95 border border-white/15 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center gap-2.5 overflow-y-auto custom-scroll">
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display text-sm sm:text-lg px-6 py-1 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.65)] flex items-center gap-2 shrink-0">
            <span>{world.icon}</span>
            <span>World {worldIndex + 1}: {world.name}</span>
          </div>

          <div className="w-full flex items-center justify-between px-2 sm:px-8 shrink-0">
            <div className="bg-[#0e0a2e] border border-purple-400/30 rounded-full px-4 py-1 flex items-center gap-1.5">
              <span>⭐</span>
              <span className="font-display text-white text-sm">{correctCount} / 10</span>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3].map(h => (
                <span key={h} className="text-xl sm:text-2xl">
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            <div className="bg-[#0e0a2e] border border-purple-400/30 rounded-full px-4 py-1 flex items-center gap-1.5">
              <span>🔥</span>
              <span className="font-display text-[#ffd54f] text-sm">{streak}x</span>
            </div>
          </div>

          <div className="w-full shrink-0">
            <div className="flex justify-between text-xs font-display text-slate-300 mb-1">
              <span>Question {qIndex + 1} of 10 (Q#{qData.qNumber})</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-purple-950/80 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-[#00e5ff] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {isGameOver ? (
            <div className="w-full py-6 flex flex-col items-center justify-center gap-4 fade-in-up">
              <span className="text-6xl">🥺</span>
              <h3 className="font-display text-rose-400 text-2xl sm:text-3xl m-0">Out of Hearts!</h3>
              <p className="text-slate-200 font-bold text-sm sm:text-base max-w-md m-0">
                Pip says: &quot;No worries! You got {correctCount}/10. Try again and get at least 4/10 to unlock the next world!&quot;
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button onClick={restartQuiz} className="btn-gold text-sm sm:text-base px-6 py-2.5">
                  <RotateCcw size={16} />
                  <span>Retry World</span>
                </button>
                <button
                  onClick={() => {
                    stopNarration();
                    onFinish(0);
                  }}
                  className="btn-secondary text-sm sm:text-base px-6 py-2.5"
                >
                  <span>Back to Worlds</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-3">
              <div className="w-full bg-[#0e0a2a] border border-purple-400/30 rounded-3xl p-3.5 sm:p-5 flex flex-col items-center gap-2.5 relative">
                <div className="bg-gradient-to-r from-[#ffd54f] to-[#ff9800] text-[#0a0a2e] font-display text-xs px-4 py-1 rounded-full uppercase tracking-wider">
                  ✦ {qData.type === 'rule' ? 'SPOT THE RULE' : qData.type === 'match' ? 'MATCH PATTERN' : qData.type === 'missing' ? 'MISSING NUMBER' : 'NEXT NUMBER'}
                </div>

                <p className="font-display text-white text-lg sm:text-xl max-w-2xl text-center leading-snug m-0">
                  {qData.prompt}
                </p>

                <NumberHopDiagram
                  sequence={qData.sequence}
                  ruleLabel={solvedCurrent || qData.ruleLabel !== '?' ? qData.ruleLabel : '?'}
                  highlightRule={solvedCurrent}
                  showDots={showVisualDots}
                  dotKind={dotKind}
                />
              </div>

              {qData.inputMode === 'pad' ? (
                <NumberPadInput
                  value={padInput}
                  onChange={setPadInput}
                  onSubmit={() => evaluateAnswer(padInput)}
                  disabled={solvedCurrent}
                  maxLength={3}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-2xl">
                  {qData.options.map((opt, idx) => {
                    const isPicked = pickedOption === opt;
                    const isRight = opt === qData.answer;
                    return (
                      <button
                        key={idx}
                        disabled={solvedCurrent}
                        onClick={() => {
                          playClick();
                          setPickedOption(opt);
                          evaluateAnswer(opt);
                        }}
                        className={`py-3 px-5 rounded-2xl font-display text-lg sm:text-xl border-2 transition cursor-pointer ${
                          isPicked && isRight
                            ? 'bg-[#00e676] text-[#0a0a2e] border-white scale-[1.02]'
                            : isPicked && !isRight
                            ? 'bg-[#ef5350] text-white border-rose-200 animate-shake'
                            : 'bg-[#1c1042] text-white border-purple-400/35 hover:border-[#00e5ff] hover:scale-[1.01]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              <HintOverlay
                attemptCount={attemptCount}
                forceShow={forceHint}
                hint1={qData.hint}
                hint2={`Look at the pattern rule: ${qData.ruleLabel === '?' ? 'count the jump between neighbours!' : qData.ruleLabel}`}
                explanation={qData.explanation}
              />

              {solvedCurrent && !feedbackModal && (
                <button onClick={handleContinueAfterCorrect} className="btn-gold text-sm sm:text-base px-6 py-2">
                  <span>{qIndex < 9 ? 'Next Question' : 'Finish World'}</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
