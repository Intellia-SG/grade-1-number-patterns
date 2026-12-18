/* =========================================================================
   COMPLETE AUDIO MAP (274 CLIPS: Stages, Explore + Feedback, Learn + Feedback,
   100 Practice Questions + 100 Hints, Challenge Puzzles/Hints/Feedback, Locks)
   Voice: ElevenLabs Alice (Xb7hH8MSUJpSbSDYk0k2, eleven_multilingual_v2)
   ========================================================================= */
import { EXPLORE_CATEGORIES, LEARN_LESSONS, STORY_SLIDES, CHALLENGE_PUZZLES } from './data/patternData.js';
import { WORLD_QUESTIONS } from './data/practiceWorldsData.js';

function cleanPronunciation(text) {
  return String(text)
    .replace(/\+/g, 'plus ')
    .replace(/ - /g, ' minus ')
    .replace(/\B-(\d)/g, 'minus $1')
    .replace(/\?/g, 'blank')
    .replace(/—/g, ', ');
}

const STATIC_ENTRIES = {
  wonder_1: {
    text: 'Kai and Mei found glowing stepping stones in their school garden: 2, 4, 6, 8! What number comes next, and what is the secret jump rule?',
    style: 'question',
    file: '/assets/audio/wonder_1.mp3'
  },
  wonder_solved: {
    text: 'Awesome! The frog adds plus 2 each hop: 2, 4, 6, 8, 10! Tap Unlock and Read Story to continue!',
    style: 'celebration',
    file: '/assets/audio/wonder_solved.mp3'
  },
  wonder_wrong: {
    text: 'Look closely! 2 to 4 adds 2. What is 8 plus 2?',
    style: 'thinking',
    file: '/assets/audio/wonder_wrong.mp3'
  },
  explore_intro: {
    text: 'Welcome to the Explore Patterns Lab! Tap each box on the left: Colourful Objects, Fruits, Shapes, Toys, and Number Sequences. Solve each pattern to unlock the Learn stage!',
    style: 'encouragement',
    file: '/assets/audio/explore_intro.mp3'
  },
  learn_intro: {
    text: 'Welcome to the Learn Stage! Let us discover all six number pattern rules step by step.',
    style: 'statement',
    file: '/assets/audio/learn_intro.mp3'
  },
  practice_worlds_intro: {
    text: 'Welcome to the Practice Arcade! Complete World 1 with at least 4 out of 10 correct to unlock World 2. Finish all 10 worlds to unlock the Challenge stage!',
    style: 'encouragement',
    file: '/assets/audio/practice_worlds_intro.mp3'
  },
  challenge_intro: {
    text: 'Welcome to the Pattern Detective Challenge! Solve all six brain puzzles carefully. Tap Need a Hint anytime for help!',
    style: 'question',
    file: '/assets/audio/challenge_intro.mp3'
  },
  celebration_1: {
    text: 'Amazing job, Pattern Detective! You completed all seven stages of The Magical Number Pattern Adventure!',
    style: 'celebration',
    file: '/assets/audio/celebration_1.mp3'
  },
  // Locked Stage Notices (so clicking a locked stage speaks in Alice's voice!)
  locked_story: {
    text: 'Story is locked! Complete Wonder first to unlock Story!',
    style: 'encouragement',
    file: '/assets/audio/locked_story.mp3'
  },
  locked_explore: {
    text: 'Explore is locked! Complete Story first to unlock Explore!',
    style: 'encouragement',
    file: '/assets/audio/locked_explore.mp3'
  },
  locked_learn: {
    text: 'Learn is locked! Complete Explore first to unlock Learn!',
    style: 'encouragement',
    file: '/assets/audio/locked_learn.mp3'
  },
  locked_practice: {
    text: 'Practice is locked! Complete Learn first to unlock Practice!',
    style: 'encouragement',
    file: '/assets/audio/locked_practice.mp3'
  },
  locked_challenge: {
    text: 'Challenge is locked! Complete Practice first to unlock Challenge!',
    style: 'encouragement',
    file: '/assets/audio/locked_challenge.mp3'
  },
  locked_celebration: {
    text: 'Celebrate is locked! Complete Challenge first to unlock Celebrate!',
    style: 'encouragement',
    file: '/assets/audio/locked_celebration.mp3'
  }
};

// Story Slides (story_1 .. story_8)
for (const slide of STORY_SLIDES) {
  STATIC_ENTRIES[slide.audioKey] = {
    text: cleanPronunciation(slide.body),
    style: slide.id === 8 ? 'celebration' : slide.id === 3 || slide.id === 6 ? 'emphasis' : 'statement',
    file: `/assets/audio/${slide.audioKey}.mp3`
  };
}

// Explore Guidance + Success + Hint per category (15 clips)
for (const cat of EXPLORE_CATEGORIES) {
  STATIC_ENTRIES[`explore_${cat.id}`] = {
    text: cleanPronunciation(`${cat.desc} Tap the missing answer for ${cat.label}!`),
    style: 'encouragement',
    file: `/assets/audio/explore_${cat.id}.mp3`
  };
  STATIC_ENTRIES[`explore_${cat.id}_ok`] = {
    text: cleanPronunciation(`Great job! ${cat.ruleText}!`),
    style: 'celebration',
    file: `/assets/audio/explore_${cat.id}_ok.mp3`
  };
  STATIC_ENTRIES[`explore_${cat.id}_hint`] = {
    text: cleanPronunciation(cat.hint),
    style: 'thinking',
    file: `/assets/audio/explore_${cat.id}_hint.mp3`
  };
}

// Learn Lessons + Success + Wrong per lesson (18 clips)
for (const lesson of LEARN_LESSONS) {
  STATIC_ENTRIES[`learn_${lesson.id}`] = {
    text: cleanPronunciation(`${lesson.explanation} ${lesson.checkQuestion}`),
    style: 'emphasis',
    file: `/assets/audio/learn_${lesson.id}.mp3`
  };
  STATIC_ENTRIES[`learn_${lesson.id}_ok`] = {
    text: cleanPronunciation(`Great job! ${lesson.tip}`),
    style: 'celebration',
    file: `/assets/audio/learn_${lesson.id}_ok.mp3`
  };
  STATIC_ENTRIES[`learn_${lesson.id}_wrong`] = {
    text: cleanPronunciation(`Try again! ${lesson.tip}`),
    style: 'thinking',
    file: `/assets/audio/learn_${lesson.id}_wrong.mp3`
  };
}

// Challenge Puzzles + Hints + Success (18 clips)
for (const puzzle of CHALLENGE_PUZZLES) {
  const seqSpoken = puzzle.sequence.map(x => (x === '?' ? 'blank' : String(x))).join(', ');
  STATIC_ENTRIES[`challenge_p${puzzle.id}`] = {
    text: cleanPronunciation(`${puzzle.prompt} The numbers are: ${seqSpoken}.`),
    style: 'question',
    file: `/assets/audio/challenge_p${puzzle.id}.mp3`
  };
  STATIC_ENTRIES[`challenge_p${puzzle.id}_hint`] = {
    text: cleanPronunciation(`Hint: ${puzzle.hint}`),
    style: 'thinking',
    file: `/assets/audio/challenge_p${puzzle.id}_hint.mp3`
  };
  STATIC_ENTRIES[`challenge_p${puzzle.id}_ok`] = {
    text: cleanPronunciation(`Brilliant! ${puzzle.explanation}`),
    style: 'celebration',
    file: `/assets/audio/challenge_p${puzzle.id}_ok.mp3`
  };
}

// Practice 10 Worlds × 10 Questions + 100 Hints (200 clips)
for (const worldList of WORLD_QUESTIONS) {
  for (const item of worldList) {
    STATIC_ENTRIES[item.audioKey] = {
      text: item.spokenPrompt,
      style: item.type === 'rule' ? 'question' : 'statement',
      file: `/assets/audio/practice/${item.id}.mp3`
    };
    STATIC_ENTRIES[item.hintAudioKey] = {
      text: item.spokenHint,
      style: 'thinking',
      file: `/assets/audio/hints/${item.id}_hint.mp3`
    };
  }
}

export const AUDIO_MAP = STATIC_ENTRIES;
