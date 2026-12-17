import React, { useState, useEffect, useCallback } from 'react';
import { playSFX, setMuted, stopNarration } from './audio.js';
import { speakTryAgain } from './narration.js';
import { TopNav } from './components/TopNav.jsx';
import { BadgeToast } from './components/shared/BadgeToast.jsx';
import { Modal } from './components/shared/Modal.jsx';
import { StatusBanner } from './components/shared/StatusBanner.jsx';
import { IntroPhase } from './stages/IntroPhase.jsx';
import { WonderPhase } from './stages/WonderPhase.jsx';
import { StoryPhase } from './stages/StoryPhase.jsx';
import { ExplorePhase } from './stages/ExplorePhase.jsx';
import { LearnPhase } from './stages/LearnPhase.jsx';
import { PracticePhase } from './stages/PracticePhase.jsx';
import { ChallengePhase } from './stages/ChallengePhase.jsx';
import { CelebrationPhase } from './stages/CelebrationPhase.jsx';
import {
  STAGES,
  clearSavedProgress,
  createDefaultProgress,
  getCompletedCount,
  getHighestUnlockedStage,
  getPreviousStageLabel,
  isStageUnlocked,
  loadProgress,
  readStageFromUrl,
  saveProgress,
  writeStageToUrl
} from './utils/progression.js';

export function App() {
  const [progress, setProgress] = useState(() => {
    const saved = loadProgress();
    const urlStage = readStageFromUrl();

    if (urlStage && urlStage !== '__invalid__') {
      if (urlStage === 'intro') {
        return { ...saved, currentPhase: 'intro' };
      }
      if (isStageUnlocked(urlStage, saved.completed)) {
        return { ...saved, started: true, currentPhase: urlStage };
      }
      return {
        ...saved,
        started: true,
        currentPhase: getHighestUnlockedStage(saved.completed)
      };
    }

    if (saved.started && saved.currentPhase !== 'intro') {
      return saved;
    }
    return saved;
  });

  const [muted, setMutedState] = useState(false);
  const [storySlideInfo, setStorySlideInfo] = useState(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [unlockToast, setUnlockToast] = useState(null);
  const [lockNotice, setLockNotice] = useState(() => {
    const urlStage = readStageFromUrl();
    if (urlStage && urlStage !== 'intro' && urlStage !== '__invalid__') {
      const saved = loadProgress();
      if (!isStageUnlocked(urlStage, saved.completed)) {
        const meta = STAGES.find(s => s.key === urlStage);
        const prev = getPreviousStageLabel(urlStage);
        return `${meta?.label || 'That stage'} is locked! Complete ${prev} first.`;
      }
    }
    return null;
  });

  useEffect(() => {
    saveProgress(progress);
    writeStageToUrl(progress.currentPhase);
  }, [progress]);

  useEffect(() => {
    if (!lockNotice) return;
    const t = setTimeout(() => setLockNotice(null), 3200);
    return () => clearTimeout(t);
  }, [lockNotice]);

  useEffect(() => {
    if (!unlockToast) return;
    const t = setTimeout(() => setUnlockToast(null), 3600);
    return () => clearTimeout(t);
  }, [unlockToast]);

  useEffect(() => {
    const handleHashChange = () => {
      const requested = readStageFromUrl();
      if (!requested) return;

      if (requested === '__invalid__') {
        writeStageToUrl(progress.currentPhase);
        return;
      }

      if (requested === 'intro') {
        stopNarration();
        setStorySlideInfo(null);
        setProgress(prev => ({ ...prev, currentPhase: 'intro' }));
        return;
      }

      if (!isStageUnlocked(requested, progress.completed)) {
        const stageMeta = STAGES.find(s => s.key === requested);
        const prevLabel = getPreviousStageLabel(requested);
        const fallbackStage = progress.currentPhase === 'intro'
          ? getHighestUnlockedStage(progress.completed)
          : progress.currentPhase;
        setLockNotice(`${stageMeta?.label || 'Stage'} is locked! Complete ${prevLabel} first.`);
        playSFX('wrong');
        speakTryAgain(`Complete ${prevLabel} first to unlock ${stageMeta?.label}!`, muted);
        writeStageToUrl(fallbackStage);
        return;
      }

      stopNarration();
      if (requested !== 'story') setStorySlideInfo(null);
      setProgress(prev => ({ ...prev, started: true, currentPhase: requested }));
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, [progress.completed, progress.currentPhase, muted]);

  const toggleMute = () => {
    setMutedState(m => {
      const next = !m;
      setMuted(next);
      return next;
    });
  };

  const showLockedFeedback = useCallback(
    (stageObj) => {
      const prevLabel = getPreviousStageLabel(stageObj.key);
      playSFX('wrong');
      setLockNotice(`${stageObj.label} is locked! Complete ${prevLabel} first.`);
      speakTryAgain(`Complete ${prevLabel} first to unlock ${stageObj.label}!`, muted);
    },
    [muted]
  );

  const goPhase = useCallback(
    (targetKey) => {
      stopNarration();
      if (targetKey === 'intro') {
        setStorySlideInfo(null);
        setProgress(prev => ({ ...prev, currentPhase: 'intro' }));
        return;
      }

      if (!isStageUnlocked(targetKey, progress.completed)) {
        const stageObj = STAGES.find(s => s.key === targetKey);
        if (stageObj) showLockedFeedback(stageObj);
        return;
      }

      if (targetKey !== 'story') setStorySlideInfo(null);
      setProgress(prev => ({
        ...prev,
        started: true,
        currentPhase: targetKey
      }));
    },
    [progress.completed, showLockedFeedback]
  );

  const updateDetails = useCallback((updater) => {
    setProgress(prev => {
      const nextDetails = typeof updater === 'function' ? updater(prev.details) : { ...prev.details, ...updater };
      return { ...prev, details: nextDetails };
    });
  }, []);

  const addXp = useCallback((amount) => {
    setProgress(prev => ({
      ...prev,
      xp: prev.xp + amount
    }));
  }, []);

  const recordStreak = useCallback((streak) => {
    setProgress(prev => ({
      ...prev,
      bestStreak: Math.max(prev.bestStreak, streak)
    }));
  }, []);

  const earnStar = useCallback((count = 1) => {
    setProgress(prev => ({
      ...prev,
      stars: prev.stars + count
    }));
  }, []);

  const completeStage = useCallback((stageKey, nextStageKey) => {
    stopNarration();
    if (stageKey === 'story') setStorySlideInfo(null);

    const nextMeta = STAGES.find(s => s.key === nextStageKey);
    if (nextMeta) {
      playSFX('badge');
      setUnlockToast({
        icon: nextMeta.icon,
        tag: `STAGE ${nextMeta.num} UNLOCKED!`,
        title: nextMeta.label
      });
    }

    setProgress(prev => {
      const nextCompleted = {
        ...prev.completed,
        [stageKey]: true
      };
      const targetPhase =
        nextStageKey && isStageUnlocked(nextStageKey, nextCompleted)
          ? nextStageKey
          : prev.currentPhase;

      return {
        ...prev,
        started: true,
        completed: nextCompleted,
        currentPhase: targetPhase
      };
    });
  }, []);

  const handleBeginOrContinue = () => {
    stopNarration();
    const target = getHighestUnlockedStage(progress.completed);
    setProgress(prev => ({
      ...prev,
      started: true,
      currentPhase: target
    }));
  };

  const confirmResetProgress = () => {
    stopNarration();
    setResetModalOpen(false);
    setStorySlideInfo(null);
    setUnlockToast(null);
    clearSavedProgress();
    const fresh = createDefaultProgress();
    setProgress(fresh);
    writeStageToUrl('intro');
  };

  const phase = progress.currentPhase;
  const completedCount = getCompletedCount(progress.completed);
  const worldStarsTotal = (progress.details.worldResults || []).reduce((a, b) => a + (b || 0), 0);

  return (
    <div className="app-container w-screen min-h-screen md:h-screen">
      {phase !== 'intro' && (
        <TopNav
          phase={phase}
          completed={progress.completed}
          muted={muted}
          xp={progress.xp}
          onToggleMute={toggleMute}
          onHome={() => goPhase('intro')}
          onRequestReset={() => {
            stopNarration();
            setResetModalOpen(true);
          }}
          onGoPhase={goPhase}
          onLockedClick={showLockedFeedback}
          slideInfo={phase === 'story' ? storySlideInfo : null}
        />
      )}

      {lockNotice && (
        <div className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] animate-pop-in">
          <StatusBanner variant="locked" className="shadow-[0_0_28px_rgba(255,193,7,0.45)] backdrop-blur-md">
            {lockNotice}
          </StatusBanner>
        </div>
      )}

      <main className="flex-1 min-h-0 flex flex-col relative overflow-y-auto md:overflow-hidden">
        {phase === 'intro' && (
          <IntroPhase
            completed={progress.completed}
            completedCount={completedCount}
            hasStarted={progress.started || completedCount > 0}
            muted={muted}
            onToggleMute={toggleMute}
            onBegin={handleBeginOrContinue}
            onSelectStage={goPhase}
            onLockedClick={showLockedFeedback}
            onRequestReset={() => setResetModalOpen(true)}
          />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            muted={muted}
            isCompleted={progress.completed.wonder}
            wonderAnswered={progress.details.wonderAnswered}
            onAnswered={() => {
              updateDetails({ wonderAnswered: true });
              addXp(20);
            }}
            onComplete={() => completeStage('wonder', 'story')}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            muted={muted}
            maxSlideReached={progress.details.storyMaxSlide}
            wonderSolved={progress.details.wonderAnswered}
            isCompleted={progress.completed.story}
            onSlideProgress={(idx, total) => {
              setStorySlideInfo({ current: idx + 1, total });
              updateDetails(d => ({
                ...d,
                storyMaxSlide: Math.max(d.storyMaxSlide || 0, idx)
              }));
            }}
            onComplete={() => {
              addXp(30);
              completeStage('story', 'explore');
            }}
          />
        )}

        {phase === 'explore' && (
          <ExplorePhase
            muted={muted}
            exploredIds={progress.details.exploreDone}
            isCompleted={progress.completed.explore}
            onCategoryComplete={(catId) => {
              updateDetails(d => {
                if (d.exploreDone.includes(catId)) return d;
                return { ...d, exploreDone: [...d.exploreDone, catId] };
              });
              addXp(15);
            }}
            onComplete={() => completeStage('explore', 'learn')}
          />
        )}

        {phase === 'learn' && (
          <LearnPhase
            muted={muted}
            learnedIds={progress.details.learnDone}
            isCompleted={progress.completed.learn}
            onLessonComplete={(lessonId) => {
              updateDetails(d => {
                if (d.learnDone.includes(lessonId)) return d;
                return { ...d, learnDone: [...d.learnDone, lessonId] };
              });
              addXp(15);
            }}
            onComplete={() => completeStage('learn', 'practice')}
          />
        )}

        {phase === 'practice' && (
          <PracticePhase
            muted={muted}
            worldResults={progress.details.worldResults}
            isCompleted={progress.completed.practice}
            addXp={addXp}
            onRecordStreak={recordStreak}
            onFinishWorld={(worldIdx, starsEarned) => {
              if (starsEarned != null) {
                updateDetails(d => {
                  const nextWorlds = [...(d.worldResults || Array(10).fill(null))];
                  nextWorlds[worldIdx] = Math.max(nextWorlds[worldIdx] || 0, starsEarned);
                  return { ...d, worldResults: nextWorlds };
                });
              }
            }}
            onComplete={() => completeStage('practice', 'challenge')}
          />
        )}

        {phase === 'challenge' && (
          <ChallengePhase
            muted={muted}
            solvedIds={progress.details.challengeDone}
            isCompleted={progress.completed.challenge}
            addXp={addXp}
            onRecordStreak={recordStreak}
            onEarnStar={earnStar}
            onPuzzleSolved={(puzzleId) => {
              updateDetails(d => {
                if (d.challengeDone.includes(puzzleId)) return d;
                return { ...d, challengeDone: [...d.challengeDone, puzzleId] };
              });
            }}
            onComplete={() => {
              stopNarration();
              playSFX('badge');
              setUnlockToast({
                icon: '🏆',
                tag: 'ALL 7 STAGES COMPLETE!',
                title: 'Celebration Unlocked!'
              });
              setProgress(prev => ({
                ...prev,
                completed: {
                  ...prev.completed,
                  challenge: true,
                  celebration: true
                },
                currentPhase: 'celebration'
              }));
            }}
          />
        )}

        {phase === 'celebration' && (
          <CelebrationPhase
            muted={muted}
            xp={progress.xp}
            stars={worldStarsTotal + progress.stars}
            bestStreak={progress.bestStreak}
            completed={progress.completed}
            onReviewStage={goPhase}
            onRestart={confirmResetProgress}
          />
        )}
      </main>

      <BadgeToast toast={unlockToast} />

      <Modal
        open={resetModalOpen}
        title="Start Adventure Fresh?"
        message="This will clear your saved progress, stars, and XP so you can restart from Stage 1 (Wonder). Do you want to continue?"
        confirmLabel="Yes, Start Fresh"
        cancelLabel="Keep Progress"
        onConfirm={confirmResetProgress}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
