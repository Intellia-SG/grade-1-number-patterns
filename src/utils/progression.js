/* =========================================================================
   SEQUENTIAL STAGE-BASED UNLOCKING & PERSISTENT STORAGE ENGINE
   7 Stages: Wonder -> Story -> Explore -> Learn -> Practice -> Challenge -> Celebration
   ========================================================================= */

export const STORAGE_KEY = 'g1_number_patterns_adventure_v2';

export const STAGES = [
  { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍', color: 'wonder', desc: 'Spot the mystery' },
  { num: '02', key: 'story', label: 'Story', icon: '📖', color: 'story', desc: 'Kai & Pip tale' },
  { num: '03', key: 'explore', label: 'Explore', icon: '🧩', color: 'explore', desc: 'Objects & numbers' },
  { num: '04', key: 'learn', label: 'Learn', icon: '🎓', color: 'learn', desc: 'Learn the rules' },
  { num: '05', key: 'practice', label: 'Practice', icon: '🎮', color: 'practice', desc: '10 Game Worlds' },
  { num: '06', key: 'challenge', label: 'Challenge', icon: '⚡', color: 'challenge', desc: 'Brain puzzles' },
  { num: '07', key: 'celebration', label: 'Celebrate', icon: '🏆', color: 'celebration', desc: 'Rewards & stars' }
];

export const STAGE_ORDER = STAGES.map(s => s.key);

export const INITIAL_COMPLETED = {
  wonder: false,
  story: false,
  explore: false,
  learn: false,
  practice: false,
  challenge: false,
  celebration: false
};

export function createDefaultProgress() {
  return {
    started: false,
    currentPhase: 'intro',
    completed: { ...INITIAL_COMPLETED },
    details: {
      wonderAnswered: false,
      storyMaxSlide: 0,
      exploreDone: [],
      learnDone: [],
      worldResults: Array(10).fill(null),
      challengeDone: []
    },
    xp: 0,
    stars: 0,
    bestStreak: 0
  };
}

export function isStageUnlocked(stageKey, completed) {
  const idx = STAGE_ORDER.indexOf(stageKey);
  if (idx === -1) return false;
  if (idx === 0) return true;
  const prevKey = STAGE_ORDER[idx - 1];
  return Boolean(completed[prevKey]);
}

export function getHighestUnlockedStage(completed) {
  let highest = STAGE_ORDER[0];
  for (let i = 1; i < STAGE_ORDER.length; i++) {
    if (completed[STAGE_ORDER[i - 1]]) {
      highest = STAGE_ORDER[i];
    } else {
      break;
    }
  }
  return highest;
}

export function getCompletedCount(completed) {
  return STAGE_ORDER.filter(k => Boolean(completed[k])).length;
}

export function getPreviousStageLabel(stageKey) {
  const idx = STAGE_ORDER.indexOf(stageKey);
  if (idx <= 0) return '';
  return STAGES[idx - 1].label;
}

export function loadProgress() {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    const defaults = createDefaultProgress();
    const completed = { ...INITIAL_COMPLETED, ...(parsed.completed || {}) };

    for (let i = 1; i < STAGE_ORDER.length; i++) {
      if (!completed[STAGE_ORDER[i - 1]]) {
        completed[STAGE_ORDER[i]] = false;
      }
    }

    const rawWorlds = parsed.details?.worldResults;
    const worldResults =
      Array.isArray(rawWorlds) && rawWorlds.length === 10
        ? rawWorlds
        : Array(10).fill(null);

    const details = {
      ...defaults.details,
      ...(parsed.details || {}),
      exploreDone: Array.isArray(parsed.details?.exploreDone) ? parsed.details.exploreDone : [],
      learnDone: Array.isArray(parsed.details?.learnDone) ? parsed.details.learnDone : [],
      worldResults,
      challengeDone: Array.isArray(parsed.details?.challengeDone) ? parsed.details.challengeDone : []
    };

    const requestedPhase = parsed.currentPhase || 'intro';
    const validPhase =
      requestedPhase === 'intro' || isStageUnlocked(requestedPhase, completed)
        ? requestedPhase
        : getHighestUnlockedStage(completed);

    return {
      started: Boolean(parsed.started),
      currentPhase: validPhase,
      completed,
      details,
      xp: Number(parsed.xp) || 0,
      stars: Number(parsed.stars) || 0,
      bestStreak: Number(parsed.bestStreak) || 0
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function clearSavedProgress() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export function readStageFromUrl() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const queryStage = (params.get('stage') || '').trim().toLowerCase();
  const candidate = hash || queryStage;
  if (!candidate) return null;
  if (candidate === 'intro' || STAGE_ORDER.includes(candidate)) {
    return candidate;
  }
  return '__invalid__';
}

export function writeStageToUrl(stageKey) {
  if (typeof window === 'undefined') return;
  const targetHash = stageKey === 'intro' ? '#/intro' : `#/${stageKey}`;
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, '', `${window.location.pathname}${targetHash}`);
  }
}
