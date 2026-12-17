/* =========================================================================
   COMPLETE AUDIO MAP (238 CLIPS: Stages, Explore, Learn, 100 Practice Qs +
   100 Practice Hints, Challenge Puzzles + Hints, Celebration)
   All spoken strings use Grade 1 natural pronunciation ("plus", "minus", "blank").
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

// Explore Guidance per category (explore_objects .. explore_numbers)
for (const cat of EXPLORE_CATEGORIES) {
  STATIC_ENTRIES[`explore_${cat.id}`] = {
    text: cleanPronunciation(`${cat.desc} Tap the missing answer for ${cat.label}!`),
    style: 'encouragement',
    file: `/assets/audio/explore_${cat.id}.mp3`
  };
}

// Learn Lessons (learn_forward .. learn_missing)
for (const lesson of LEARN_LESSONS) {
  STATIC_ENTRIES[`learn_${lesson.id}`] = {
    text: cleanPronunciation(`${lesson.explanation} ${lesson.checkQuestion}`),
    style: 'emphasis',
    file: `/assets/audio/learn_${lesson.id}.mp3`
  };
}

// Challenge Puzzles + Hints (challenge_p0 .. challenge_p5)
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
