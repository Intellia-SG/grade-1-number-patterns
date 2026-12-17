/* =========================================================================
   GRADE 1 PRACTICE WORLDS: 10 WORLDS × 10 UNIQUE QUESTIONS = 100 QUESTIONS
   Each question has its own unique spokenPrompt, spokenHint, and MP3 key!
   ========================================================================= */

export const PRACTICE_WORLDS = [
  { id: 0, name: 'Lily Pad Pond', icon: '🐸', range: 'Q1–10', ruleTheme: '+1 Forward', difficulty: 1 },
  { id: 1, name: 'Rocket Launchpad', icon: '🚀', range: 'Q11–20', ruleTheme: '-1 Backward', difficulty: 1 },
  { id: 2, name: 'Bunny Hop Meadow', icon: '🐰', range: 'Q21–30', ruleTheme: '+2 Even & Odd', difficulty: 2 },
  { id: 3, name: 'Caterpillar Trail', icon: '🐛', range: 'Q31–40', ruleTheme: '-2 Countdown', difficulty: 2 },
  { id: 4, name: 'Hawker Bowl Lane', icon: '🍧', range: 'Q41–50', ruleTheme: 'Repeating Rules', difficulty: 2 },
  { id: 5, name: 'High-Five Island', icon: '🖐️', range: 'Q51–60', ruleTheme: '+5 & -5 Jumps', difficulty: 3 },
  { id: 6, name: 'Ten-Frame Tower', icon: '🧱', range: 'Q61–70', ruleTheme: '+10 & -10 Jumps', difficulty: 3 },
  { id: 7, name: 'Detective Rule Cave', icon: '🔍', range: 'Q71–80', ruleTheme: 'Spot the Rule', difficulty: 3 },
  { id: 8, name: 'Train Car Yard', icon: '🚂', range: 'Q81–90', ruleTheme: 'Missing Middle', difficulty: 4 },
  { id: 9, name: 'Pattern Crown Citadel', icon: '👑', range: 'Q91–100', ruleTheme: 'Match & Master', difficulty: 4 }
];

function speakSeq(seq) {
  return seq.map(item => (item === '?' ? 'blank' : String(item))).join(', ');
}

function speakRule(rule) {
  if (rule.startsWith('+')) return `plus ${rule.slice(1)}`;
  if (rule.startsWith('-')) return `minus ${rule.slice(1)}`;
  return rule;
}

function buildOptions(answer, distractors) {
  const unique = [String(answer)];
  for (const d of distractors) {
    const s = String(d);
    if (!unique.includes(s)) unique.push(s);
    if (unique.length === 4) break;
  }
  // Deterministic rotation based on answer text so options vary naturally across questions
  const shift = String(answer).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % unique.length;
  return [...unique.slice(shift), ...unique.slice(0, shift)];
}

/**
 * Helper to create a structured Grade 1 question with proper pronunciation strings.
 */
function q(worldIdx, qIdx, cfg) {
  const wNum = worldIdx + 1;
  const qNum = qIdx + 1;
  const globalNum = worldIdx * 10 + qNum;
  const key = `w${wNum}_q${qNum}`;
  const seqText = speakSeq(cfg.seq);
  const spokenRule = speakRule(cfg.ruleLabel);

  const spokenPrompt =
    cfg.spokenPrompt ||
    `Question ${globalNum}. ${cfg.prompt} ${seqText}.`;

  const spokenHint =
    cfg.spokenHint ||
    `Hint: ${cfg.hint.replace(/\+/g, 'plus ').replace(/-/g, 'minus ').replace(/\?/g, 'blank')}`;

  return {
    id: key,
    worldIndex: worldIdx,
    qNumber: globalNum,
    type: cfg.type, // 'next' | 'missing' | 'rule' | 'match'
    inputMode: cfg.inputMode || 'mcq',
    prompt: cfg.prompt,
    spokenPrompt,
    sequence: cfg.seq,
    ruleLabel: cfg.ruleLabel,
    options: cfg.options || buildOptions(cfg.answer, cfg.distractors || []),
    answer: String(cfg.answer),
    hint: cfg.hint,
    spokenHint,
    explanation: cfg.explanation || `Using ${cfg.ruleLabel} (${spokenRule}), the answer is ${cfg.answer}!`,
    audioKey: `practice_${key}`,
    hintAudioKey: `practice_${key}_hint`
  };
}

export const WORLD_QUESTIONS = [
  // ================= WORLD 1: LILY PAD POND (+1 Forward, Q1-Q10) =================
  [
    q(0, 0, {
      type: 'next', prompt: 'Froggy hops forward by 1! Which number comes next?',
      seq: [1, 2, 3, '?'], ruleLabel: '+1', answer: '4', distractors: ['5', '2', '6'],
      hint: 'Count forward by plus 1 after 3.'
    }),
    q(0, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill in the missing stepping stone:',
      seq: [2, 3, '?', 5], ruleLabel: '+1', answer: '4',
      hint: 'Add plus 1 to 3 to find the number before 5.'
    }),
    q(0, 2, {
      type: 'next', prompt: 'Kai counts his steps: what number comes next?',
      seq: [4, 5, 6, '?'], ruleLabel: '+1', answer: '7', distractors: ['8', '5', '9'],
      hint: 'Add plus 1 to 6.'
    }),
    q(0, 3, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing lily pad number:',
      seq: [5, '?', 7, 8], ruleLabel: '+1', answer: '6',
      hint: 'What number comes right after 5 when counting forward by 1?'
    }),
    q(0, 4, {
      type: 'next', prompt: 'Continue the +1 pond pattern:',
      seq: [7, 8, 9, '?'], ruleLabel: '+1', answer: '10', distractors: ['11', '8', '12'],
      hint: 'Count 1 more than 9.'
    }),
    q(0, 5, {
      type: 'missing', prompt: 'Pick the missing number in the row:',
      seq: [8, 9, '?', 11], ruleLabel: '+1', answer: '10', distractors: ['12', '7', '9'],
      hint: '9 plus 1 equals what number?'
    }),
    q(0, 6, {
      type: 'next', prompt: 'Mei counts glowing shells! What comes next?',
      seq: [10, 11, 12, '?'], ruleLabel: '+1', answer: '13', distractors: ['14', '11', '15'],
      hint: 'Add plus 1 to 12.'
    }),
    q(0, 7, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the blank stone:',
      seq: [11, 12, '?', 14], ruleLabel: '+1', answer: '13',
      hint: 'Count 1 step forward from 12.'
    }),
    q(0, 8, {
      type: 'rule', prompt: 'What is the secret rule for this pond pattern?',
      seq: [6, 7, 8, 9], ruleLabel: '+1', answer: '+1', distractors: ['+2', '-1', '-2'],
      hint: 'Check 6 to 7: did the number go up by 1 or 2?',
      spokenHint: 'Hint: Check 6 to 7. Did the number go up by 1 or 2?'
    }),
    q(0, 9, {
      type: 'next', prompt: 'Final Lily Pad! Which number comes next?',
      seq: [12, 13, 14, '?'], ruleLabel: '+1', answer: '15', distractors: ['16', '13', '17'],
      hint: '14 plus 1 gives the next number.'
    })
  ],

  // ================= WORLD 2: ROCKET LAUNCHPAD (-1 Backward, Q11-Q20) =================
  [
    q(1, 0, {
      type: 'next', prompt: 'Rocket countdown! What number comes next?',
      seq: [5, 4, 3, '?'], ruleLabel: '-1', answer: '2', distractors: ['1', '4', '0'],
      hint: 'Count backward by minus 1 from 3.'
    }),
    q(1, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing countdown number:',
      seq: [7, 6, '?', 4], ruleLabel: '-1', answer: '5',
      hint: 'Take away 1 from 6.'
    }),
    q(1, 2, {
      type: 'next', prompt: 'Count back by 1! Which number is next?',
      seq: [9, 8, 7, '?'], ruleLabel: '-1', answer: '6', distractors: ['5', '8', '4'],
      hint: 'What is 7 minus 1?'
    }),
    q(1, 3, {
      type: 'missing', prompt: 'Find the missing number in the timer:',
      seq: [10, '?', 8, 7], ruleLabel: '-1', answer: '9', distractors: ['11', '6', '8'],
      hint: 'Count down 1 step from 10.'
    }),
    q(1, 4, {
      type: 'next', prompt: 'Spaceship steps down by 1. What comes next?',
      seq: [12, 11, 10, '?'], ruleLabel: '-1', answer: '9', distractors: ['8', '11', '7'],
      hint: '10 minus 1 equals what number?'
    }),
    q(1, 5, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing blast-off number:',
      seq: [13, 12, '?', 10], ruleLabel: '-1', answer: '11',
      hint: 'Subtract 1 from 12.'
    }),
    q(1, 6, {
      type: 'next', prompt: 'Count back by 1 from 15:',
      seq: [15, 14, 13, '?'], ruleLabel: '-1', answer: '12', distractors: ['11', '14', '10'],
      hint: 'Take 1 away from 13.'
    }),
    q(1, 7, {
      type: 'rule', prompt: 'What is the rule for this rocket timer?',
      seq: [8, 7, 6, 5], ruleLabel: '-1', answer: '-1', distractors: ['+1', '-2', '+2'],
      hint: 'The numbers get smaller by 1 each step.',
      spokenHint: 'Hint: The numbers get smaller by 1 each step.'
    }),
    q(1, 8, {
      type: 'missing', prompt: 'Which number belongs in the blank?',
      seq: [14, '?', 12, 11], ruleLabel: '-1', answer: '13', distractors: ['15', '10', '12'],
      hint: '14 minus 1 equals what number?'
    }),
    q(1, 9, {
      type: 'next', prompt: 'Last launch check! What number comes next?',
      seq: [4, 3, 2, '?'], ruleLabel: '-1', answer: '1', distractors: ['0', '3', '5'],
      hint: 'Count back 1 from 2.'
    })
  ],

  // ================= WORLD 3: BUNNY HOP MEADOW (+2 Even & Odd, Q21-Q30) =================
  [
    q(2, 0, {
      type: 'next', prompt: 'Bunny hops by +2! Which stone is next?',
      seq: [2, 4, 6, '?'], ruleLabel: '+2', answer: '8', distractors: ['7', '10', '9'],
      hint: 'Add plus 2 to 6.'
    }),
    q(2, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing +2 bunny stone:',
      seq: [4, 6, '?', 10], ruleLabel: '+2', answer: '8',
      hint: 'Count 2 forward from 6.'
    }),
    q(2, 2, {
      type: 'next', prompt: 'Odd number hops! Add 2 to find the next stone:',
      seq: [1, 3, 5, '?'], ruleLabel: '+2', answer: '7', distractors: ['6', '8', '9'],
      hint: '5 plus 2 equals what?'
    }),
    q(2, 3, {
      type: 'missing', prompt: 'Which number completes the +2 hop?',
      seq: [3, '?', 7, 9], ruleLabel: '+2', answer: '5', distractors: ['4', '6', '8'],
      hint: 'Add plus 2 to 3.'
    }),
    q(2, 4, {
      type: 'next', prompt: 'Keep hopping by +2!',
      seq: [8, 10, 12, '?'], ruleLabel: '+2', answer: '14', distractors: ['13', '15', '16'],
      hint: '12 plus 2 gives the next stone.'
    }),
    q(2, 5, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill in the missing odd hop:',
      seq: [5, 7, '?', 11], ruleLabel: '+2', answer: '9',
      hint: '7 plus 2 equals what number?'
    }),
    q(2, 6, {
      type: 'next', prompt: 'Bunny reaches higher numbers! What comes next?',
      seq: [10, 12, 14, '?'], ruleLabel: '+2', answer: '16', distractors: ['15', '18', '17'],
      hint: 'Add plus 2 to 14.'
    }),
    q(2, 7, {
      type: 'rule', prompt: 'Find the bunny’s jump rule:',
      seq: [7, 9, 11, 13], ruleLabel: '+2', answer: '+2', distractors: ['+1', '+3', '-2'],
      hint: 'Count from 7 to 9: how many steps up?',
      spokenHint: 'Hint: Count from 7 to 9. How many steps up?'
    }),
    q(2, 8, {
      type: 'missing', prompt: 'Find the missing stone in the meadow:',
      seq: [12, '?', 16, 18], ruleLabel: '+2', answer: '14', distractors: ['13', '15', '17'],
      hint: '12 plus 2 equals what?'
    }),
    q(2, 9, {
      type: 'next', prompt: 'Final meadow jump! What number comes next?',
      seq: [14, 16, 18, '?'], ruleLabel: '+2', answer: '20', distractors: ['19', '22', '17'],
      hint: 'Add plus 2 to 18.'
    })
  ],

  // ================= WORLD 4: CATERPILLAR TRAIL (-2 Countdown, Q31-Q40) =================
  [
    q(3, 0, {
      type: 'next', prompt: 'Caterpillar steps back by 2! What comes next?',
      seq: [10, 8, 6, '?'], ruleLabel: '-2', answer: '4', distractors: ['5', '2', '3'],
      hint: 'Subtract 2 from 6.'
    }),
    q(3, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing leaf number:',
      seq: [12, 10, '?', 6], ruleLabel: '-2', answer: '8',
      hint: '10 minus 2 equals what number?'
    }),
    q(3, 2, {
      type: 'next', prompt: 'Count back by 2 from 14:',
      seq: [14, 12, 10, '?'], ruleLabel: '-2', answer: '8', distractors: ['9', '6', '7'],
      hint: 'Take away 2 from 10.'
    }),
    q(3, 3, {
      type: 'missing', prompt: 'Odd numbers going down by 2! Find the blank:',
      seq: [11, 9, '?', 5], ruleLabel: '-2', answer: '7', distractors: ['8', '6', '4'],
      hint: '9 minus 2 gives the middle leaf.'
    }),
    q(3, 4, {
      type: 'next', prompt: 'What leaf comes after 12 when counting back by 2?',
      seq: [16, 14, 12, '?'], ruleLabel: '-2', answer: '10', distractors: ['11', '8', '9'],
      hint: 'Subtract 2 from 12.'
    }),
    q(3, 5, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing leaf number:',
      seq: [18, '?', 14, 12], ruleLabel: '-2', answer: '16',
      hint: '18 minus 2 equals what number?'
    }),
    q(3, 6, {
      type: 'next', prompt: 'Count back by 2 from 20:',
      seq: [20, 18, 16, '?'], ruleLabel: '-2', answer: '14', distractors: ['15', '12', '13'],
      hint: 'What is 16 minus 2?'
    }),
    q(3, 7, {
      type: 'rule', prompt: 'What is the caterpillar’s secret rule?',
      seq: [15, 13, 11, 9], ruleLabel: '-2', answer: '-2', distractors: ['+2', '-1', '-5'],
      hint: 'From 15 to 13, the numbers go down by 2.',
      spokenHint: 'Hint: From 15 to 13, the numbers go down by 2.'
    }),
    q(3, 8, {
      type: 'missing', prompt: 'Find the missing odd leaf:',
      seq: [13, '?', 9, 7], ruleLabel: '-2', answer: '11', distractors: ['12', '10', '8'],
      hint: '13 minus 2 equals what?'
    }),
    q(3, 9, {
      type: 'next', prompt: 'Last leaf! Which number comes next?',
      seq: [8, 6, 4, '?'], ruleLabel: '-2', answer: '2', distractors: ['3', '0', '1'],
      hint: 'Subtract 2 from 4.'
    })
  ],

  // ================= WORLD 5: HAWKER BOWL LANE (Repeating Rules, Q41-Q50) =================
  [
    q(4, 0, {
      type: 'next', prompt: 'Repeating bowls! Which number comes next?',
      seq: [1, 2, 1, 2, '?'], ruleLabel: 'Repeat', answer: '1', distractors: ['2', '3', '0'],
      hint: 'Say the beat: 1, 2, 1, 2...'
    }),
    q(4, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing number in the repeat:',
      seq: [3, 5, 3, '?', 3], ruleLabel: 'Repeat', answer: '5',
      hint: 'The pair 3, 5 repeats over and over!'
    }),
    q(4, 2, {
      type: 'next', prompt: 'Look at the repeating beat: what comes next?',
      seq: [2, 4, 2, 4, 2, '?'], ruleLabel: 'Repeat', answer: '4', distractors: ['2', '6', '1'],
      hint: 'After 2 always comes 4 in this repeating beat!'
    }),
    q(4, 3, {
      type: 'missing', prompt: 'Which number goes in the blank bowl?',
      seq: [1, 2, 3, 1, '?', 3], ruleLabel: 'Repeat', answer: '2', distractors: ['1', '3', '4'],
      hint: 'The three-number group is 1, 2, 3!'
    }),
    q(4, 4, {
      type: 'next', prompt: 'Continue the hawker lantern code:',
      seq: [4, 7, 4, 7, '?'], ruleLabel: 'Repeat', answer: '4', distractors: ['7', '5', '8'],
      hint: '4, 7 repeats! What comes right after 7?'
    }),
    q(4, 5, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing repeating number:',
      seq: [6, 1, 6, 1, '?', 1], ruleLabel: 'Repeat', answer: '6',
      hint: 'The repeating pair is 6, 1.'
    }),
    q(4, 6, {
      type: 'next', prompt: 'Follow the 3-step repeating beat:',
      seq: [2, 3, 4, 2, 3, '?'], ruleLabel: 'Repeat', answer: '4', distractors: ['2', '5', '1'],
      hint: 'Say it out loud: 2, 3, 4 — 2, 3, ...'
    }),
    q(4, 7, {
      type: 'rule', prompt: 'What kind of rule is shown here?',
      seq: [5, 8, 5, 8, 5], ruleLabel: 'Repeat', answer: 'Repeat 5, 8', distractors: ['+3', '-3', '+2'],
      hint: 'Notice the numbers do not keep growing—they alternate!',
      spokenHint: 'Hint: Notice the numbers do not keep growing. They repeat 5, 8!'
    }),
    q(4, 8, {
      type: 'missing', prompt: 'Find the missing number in this repeat:',
      seq: [9, 2, '?', 2, 9, 2], ruleLabel: 'Repeat', answer: '9', distractors: ['2', '5', '7'],
      hint: 'Look at the first pair: 9, 2!'
    }),
    q(4, 9, {
      type: 'next', prompt: 'Final bowl code! What comes next?',
      seq: [1, 1, 2, 1, 1, '?'], ruleLabel: 'Repeat', answer: '2', distractors: ['1', '3', '0'],
      hint: 'The group is 1, 1, 2 repeating!'
    })
  ],

  // ================= WORLD 6: HIGH-FIVE ISLAND (+5 & -5 Jumps, Q51-Q60) =================
  [
    q(5, 0, {
      type: 'next', prompt: 'High-five skip count by +5! What comes next?',
      seq: [5, 10, 15, '?'], ruleLabel: '+5', answer: '20', distractors: ['16', '25', '18'],
      hint: 'Add plus 5 to 15.'
    }),
    q(5, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill in the missing +5 island stone:',
      seq: [10, 15, '?', 25], ruleLabel: '+5', answer: '20',
      hint: '15 plus 5 equals what number?'
    }),
    q(5, 2, {
      type: 'next', prompt: 'Count up by +5s! Which number is next?',
      seq: [15, 20, 25, '?'], ruleLabel: '+5', answer: '30', distractors: ['26', '35', '28'],
      hint: 'Add plus 5 to 25.'
    }),
    q(5, 3, {
      type: 'missing', prompt: 'Find the missing number in the +5 jump:',
      seq: [20, '?', 30, 35], ruleLabel: '+5', answer: '25', distractors: ['22', '24', '28'],
      hint: '20 plus 5 gives the middle stone.'
    }),
    q(5, 4, {
      type: 'next', prompt: 'Keep jumping by +5!',
      seq: [25, 30, 35, '?'], ruleLabel: '+5', answer: '40', distractors: ['36', '45', '38'],
      hint: 'Add plus 5 to 35.'
    }),
    q(5, 5, {
      type: 'next', prompt: 'Count backward by -5! What comes next?',
      seq: [25, 20, 15, '?'], ruleLabel: '-5', answer: '10', distractors: ['5', '14', '12'],
      hint: 'Subtract 5 from 15.'
    }),
    q(5, 6, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing -5 stone:',
      seq: [30, '?', 20, 15], ruleLabel: '-5', answer: '25',
      hint: 'Take away 5 from 30.'
    }),
    q(5, 7, {
      type: 'rule', prompt: 'What is the island jump rule?',
      seq: [30, 35, 40, 45], ruleLabel: '+5', answer: '+5', distractors: ['+10', '+2', '-5'],
      hint: '30 to 35 adds 5!',
      spokenHint: 'Hint: 30 to 35 adds 5.'
    }),
    q(5, 8, {
      type: 'missing', prompt: 'Find the missing number when jumping by +5:',
      seq: [35, 40, '?', 50], ruleLabel: '+5', answer: '45', distractors: ['42', '46', '48'],
      hint: '40 plus 5 equals what?'
    }),
    q(5, 9, {
      type: 'next', prompt: 'Count down by -5 to reach the beach!',
      seq: [20, 15, 10, '?'], ruleLabel: '-5', answer: '5', distractors: ['0', '8', '12'],
      hint: '10 minus 5 equals what?'
    })
  ],

  // ================= WORLD 7: TEN-FRAME TOWER (+10 & -10 Jumps, Q61-Q70) =================
  [
    q(6, 0, {
      type: 'next', prompt: 'Build with ten-blocks (+10)! What comes next?',
      seq: [10, 20, 30, '?'], ruleLabel: '+10', answer: '40', distractors: ['31', '50', '35'],
      hint: 'Add 1 ten (plus 10) to 30.'
    }),
    q(6, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing ten-block number:',
      seq: [20, 30, '?', 50], ruleLabel: '+10', answer: '40',
      hint: '30 plus 10 equals what?'
    }),
    q(6, 2, {
      type: 'next', prompt: 'Keep climbing by +10!',
      seq: [40, 50, 60, '?'], ruleLabel: '+10', answer: '70', distractors: ['61', '80', '65'],
      hint: 'Add plus 10 to 60.'
    }),
    q(6, 3, {
      type: 'missing', prompt: 'Find the missing floor in the tower:',
      seq: [50, '?', 70, 80], ruleLabel: '+10', answer: '60', distractors: ['55', '65', '51'],
      hint: '50 plus 10 gives the next ten!'
    }),
    q(6, 4, {
      type: 'next', prompt: 'Climb all the way to 100!',
      seq: [70, 80, 90, '?'], ruleLabel: '+10', answer: '100', distractors: ['91', '95', '110'],
      hint: '90 plus 10 equals 100!'
    }),
    q(6, 5, {
      type: 'next', prompt: 'Slide down the tower by -10! What comes next?',
      seq: [50, 40, 30, '?'], ruleLabel: '-10', answer: '20', distractors: ['10', '29', '25'],
      hint: 'Subtract 10 from 30.'
    }),
    q(6, 6, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing floor going down by -10:',
      seq: [70, 60, '?', 40], ruleLabel: '-10', answer: '50',
      hint: '60 minus 10 equals what?'
    }),
    q(6, 7, {
      type: 'rule', prompt: 'What is the rule for these tower blocks?',
      seq: [80, 70, 60, 50], ruleLabel: '-10', answer: '-10', distractors: ['+10', '-5', '-1'],
      hint: 'Each floor drops by 10.',
      spokenHint: 'Hint: Each floor drops by 10.'
    }),
    q(6, 8, {
      type: 'missing', prompt: 'Ten-blocks starting from 15 (+10)! Find the blank:',
      seq: [15, 25, '?', 45], ruleLabel: '+10', answer: '35', distractors: ['30', '26', '40'],
      hint: '25 plus 10 equals 35!'
    }),
    q(6, 9, {
      type: 'next', prompt: 'Final tower step (+10)! What comes next?',
      seq: [12, 22, 32, '?'], ruleLabel: '+10', answer: '42', distractors: ['33', '52', '40'],
      hint: 'Add 10 to 32.'
    })
  ],

  // ================= WORLD 8: DETECTIVE RULE CAVE (Spot the Rule, Q71-Q80) =================
  [
    q(7, 0, {
      type: 'rule', prompt: 'Detective! What is the rule for 3, 4, 5, 6?',
      seq: [3, 4, 5, 6], ruleLabel: '?', answer: '+1', distractors: ['+2', '-1', '+5'],
      hint: 'From 3 to 4, it goes up by 1.'
    }),
    q(7, 1, {
      type: 'rule', prompt: 'Spot the secret rule: 6, 8, 10, 12',
      seq: [6, 8, 10, 12], ruleLabel: '?', answer: '+2', distractors: ['+1', '-2', '+5'],
      hint: 'From 6 to 8, it jumps up by 2!'
    }),
    q(7, 2, {
      type: 'rule', prompt: 'Look carefully: what is the rule for 11, 10, 9, 8?',
      seq: [11, 10, 9, 8], ruleLabel: '?', answer: '-1', distractors: ['+1', '-2', '-5'],
      hint: 'The numbers go down by 1 each step.'
    }),
    q(7, 3, {
      type: 'rule', prompt: 'What rule makes 16, 14, 12, 10?',
      seq: [16, 14, 12, 10], ruleLabel: '?', answer: '-2', distractors: ['+2', '-1', '-10'],
      hint: '16 minus 2 equals 14!'
    }),
    q(7, 4, {
      type: 'rule', prompt: 'Identify the rule: 5, 10, 15, 20',
      seq: [5, 10, 15, 20], ruleLabel: '?', answer: '+5', distractors: ['+2', '+10', '-5'],
      hint: 'Count the jump from 5 to 10.'
    }),
    q(7, 5, {
      type: 'rule', prompt: 'Identify the rule: 20, 30, 40, 50',
      seq: [20, 30, 40, 50], ruleLabel: '?', answer: '+10', distractors: ['+5', '-10', '+1'],
      hint: 'Each number increases by 1 ten.'
    }),
    q(7, 6, {
      type: 'rule', prompt: 'What rule do you see in 4, 9, 4, 9, 4?',
      seq: [4, 9, 4, 9, 4], ruleLabel: '?', answer: 'Repeat 4, 9', distractors: ['+5', '-5', '+2'],
      hint: 'The two numbers 4 and 9 take turns!'
    }),
    q(7, 7, {
      type: 'rule', prompt: 'Spot the +3 hop rule! What is the rule for 3, 6, 9, 12?',
      seq: [3, 6, 9, 12], ruleLabel: '?', answer: '+3', distractors: ['+2', '+1', '+5'],
      hint: 'Count up from 3 to 6: 4, 5, 6 — that is 3!'
    }),
    q(7, 8, {
      type: 'rule', prompt: 'Spot the rule going down: 20, 15, 10, 5',
      seq: [20, 15, 10, 5], ruleLabel: '?', answer: '-5', distractors: ['+5', '-2', '-10'],
      hint: '20 minus 5 equals 15.'
    }),
    q(7, 9, {
      type: 'rule', prompt: 'Last clue! What is the rule for 13, 15, 17, 19?',
      seq: [13, 15, 17, 19], ruleLabel: '?', answer: '+2', distractors: ['+1', '+3', '-2'],
      hint: '13 to 15 jumps by plus 2.'
    })
  ],

  // ================= WORLD 9: TRAIN CAR YARD (Missing Middle, Q81-Q90) =================
  [
    q(8, 0, {
      type: 'missing', inputMode: 'pad', prompt: 'Train car number missing! Fill the blank:',
      seq: [1, 3, '?', 7], ruleLabel: '+2', answer: '5',
      hint: 'Add plus 2 to 3.'
    }),
    q(8, 1, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing train car number:',
      seq: [14, '?', 16, 17], ruleLabel: '+1', answer: '15',
      hint: 'Add plus 1 to 14.'
    }),
    q(8, 2, {
      type: 'missing', prompt: 'Which number goes on the blank train car?',
      seq: [19, 18, '?', 16], ruleLabel: '-1', answer: '17', distractors: ['15', '20', '16'],
      hint: 'Count back 1 from 18.'
    }),
    q(8, 3, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing number in this -2 train:',
      seq: [20, '?', 16, 14], ruleLabel: '-2', answer: '18',
      hint: '20 minus 2 equals what?'
    }),
    q(8, 4, {
      type: 'missing', prompt: 'Find the missing car in the +5 train:',
      seq: [25, 30, '?', 40], ruleLabel: '+5', answer: '35', distractors: ['32', '31', '38'],
      hint: '30 plus 5 equals 35.'
    }),
    q(8, 5, {
      type: 'missing', inputMode: 'pad', prompt: 'Type the missing car in the +10 train:',
      seq: [60, '?', 80, 90], ruleLabel: '+10', answer: '70',
      hint: '60 plus 10 equals what?'
    }),
    q(8, 6, {
      type: 'missing', prompt: 'Fill the missing +3 car:',
      seq: [2, 5, '?', 11], ruleLabel: '+3', answer: '8', distractors: ['7', '9', '6'],
      hint: '5 plus 3 equals 8!'
    }),
    q(8, 7, {
      type: 'missing', inputMode: 'pad', prompt: 'Fill the missing repeating train car:',
      seq: [7, 2, 7, '?', 7], ruleLabel: 'Repeat', answer: '2',
      hint: '7 and 2 repeat!'
    }),
    q(8, 8, {
      type: 'missing', prompt: 'Find the missing car counting down by 2:',
      seq: [10, 8, '?', 4], ruleLabel: '-2', answer: '6', distractors: ['7', '5', '9'],
      hint: '8 minus 2 equals 6.'
    }),
    q(8, 9, {
      type: 'missing', inputMode: 'pad', prompt: 'Last train car! Fill the blank:',
      seq: [11, 13, '?', 17], ruleLabel: '+2', answer: '15',
      hint: '13 plus 2 equals what?'
    })
  ],

  // ================= WORLD 10: PATTERN CROWN CITADEL (Match & Master, Q91-Q100) =================
  [
    q(9, 0, {
      type: 'match', prompt: 'Which pattern matches the rule +2?',
      seq: [2, 4, 6, 8], ruleLabel: '+2', answer: '4, 6, 8, 10',
      distractors: ['1, 2, 3, 4', '10, 9, 8, 7', '5, 10, 15, 20'],
      hint: 'Look for numbers that go UP by 2 each step!'
    }),
    q(9, 1, {
      type: 'match', prompt: 'Which pattern matches the rule -1?',
      seq: [9, 8, 7, 6], ruleLabel: '-1', answer: '12, 11, 10, 9',
      distractors: ['2, 4, 6, 8', '5, 6, 7, 8', '10, 8, 6, 4'],
      hint: 'Look for numbers going DOWN by 1 each step!'
    }),
    q(9, 2, {
      type: 'match', prompt: 'Which pattern matches the rule +5?',
      seq: [5, 10, 15, 20], ruleLabel: '+5', answer: '10, 15, 20, 25',
      distractors: ['10, 20, 30, 40', '2, 4, 6, 8', '15, 14, 13, 12'],
      hint: 'Each number adds 5!'
    }),
    q(9, 3, {
      type: 'match', prompt: 'Which pattern matches the rule -2?',
      seq: [10, 8, 6, 4], ruleLabel: '-2', answer: '14, 12, 10, 8',
      distractors: ['14, 13, 12, 11', '8, 10, 12, 14', '20, 15, 10, 5'],
      hint: 'Look for numbers going DOWN by 2!'
    }),
    q(9, 4, {
      type: 'match', prompt: 'Which pattern matches the rule +10?',
      seq: [10, 20, 30, 40], ruleLabel: '+10', answer: '30, 40, 50, 60',
      distractors: ['30, 35, 40, 45', '30, 32, 34, 36', '60, 50, 40, 30'],
      hint: 'Look for numbers jumping UP by 10!'
    }),
    q(9, 5, {
      type: 'match', prompt: 'Which pattern is a repeating pattern?',
      seq: [1, 2, 1, 2], ruleLabel: 'Repeat', answer: '3, 6, 3, 6',
      distractors: ['3, 4, 5, 6', '6, 8, 10, 12', '10, 9, 8, 7'],
      hint: 'Find the pattern that repeats the same two numbers!'
    }),
    q(9, 6, {
      type: 'next', prompt: 'Grand Citadel! Which number comes next in +3?',
      seq: [4, 7, 10, '?'], ruleLabel: '+3', answer: '13', distractors: ['12', '14', '11'],
      hint: '10 plus 3 equals 13!'
    }),
    q(9, 7, {
      type: 'missing', inputMode: 'pad', prompt: 'Crack the royal gate code (-5):',
      seq: [45, 40, '?', 30], ruleLabel: '-5', answer: '35',
      hint: '40 minus 5 equals what?'
    }),
    q(9, 8, {
      type: 'rule', prompt: 'Identify the rule for the royal steps: 18, 16, 14, 12',
      seq: [18, 16, 14, 12], ruleLabel: '?', answer: '-2', distractors: ['+2', '-1', '-5'],
      hint: 'From 18 to 16 goes down by 2!'
    }),
    q(9, 9, {
      type: 'next', prompt: 'Question 100 Finale! Complete the crown pattern:',
      seq: [12, 14, 16, 18, '?'], ruleLabel: '+2', answer: '20', distractors: ['19', '22', '17'],
      hint: 'Add plus 2 to 18 to win the Pattern Crown!'
    })
  ]
];
