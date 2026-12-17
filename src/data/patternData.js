/* =========================================================================
   GRADE 1 MATHEMATICS: FINDING THE RULE IN NUMBER PATTERNS
   Data for Story, Explore, Learn, Practice & Challenge Stages
   ========================================================================= */

export const STORY_SLIDES = [
  {
    id: 1,
    title: 'Morning Walk in Singapore',
    audioKey: 'story_1',
    image: '/assets/images/slide1.jpg',
    sceneTag: 'HDB Void Deck & School Walk',
    body: 'Every morning on the way to primary school in Singapore, Kai and his friend Mei love spotting patterns! Stripes on awnings, tiles at the void deck, and numbers on lift buttons all follow a secret order.',
    quote: 'Patterns are things or numbers that follow a secret rule!',
    bubble: 'Kai: "Look, Mei! Even the floor tiles repeat red, gold, red, gold!"',
    visualSeq: [1, 2, 3, 4],
    visualRule: '+1'
  },
  {
    id: 2,
    title: 'Meet Pip at the MRT Station!',
    audioKey: 'story_2',
    image: '/assets/images/slide2.jpg',
    sceneTag: 'Singapore MRT Platform',
    body: 'Wait! Why do the MRT train door numbers go 1, 2, 3, 4, 5? Meet Pip the Pattern Owl! Pip says a number pattern is a line of numbers that follows the exact same rule every step!',
    quote: 'Every number pattern has ONE secret rule!',
    bubble: 'Pip: "Hoo-hoo! Let me show you how numbers jump in order!"',
    visualSeq: [1, 2, 3, 4, 5],
    visualRule: '+1'
  },
  {
    id: 3,
    title: 'Garden Steps & Hopping Frogs',
    audioKey: 'story_3',
    image: '/assets/images/slide3.jpg',
    sceneTag: 'School Eco-Garden',
    body: 'At the school garden stairs, Kai climbs one step at a time: 1, 2, 3, 4, 5! Each step adds 1 more. That rule is plus 1! When a frog hops over one stone each time: 2, 4, 6, 8 — that rule is plus 2!',
    quote: 'Rule: +1 adds 1 each step. Rule: +2 skips 1 and adds 2!',
    bubble: 'Mei: "Ribbit! Jump 2, 4, 6, 8 — counting by 2s is so fast!"',
    visualSeq: [2, 4, 6, 8],
    visualRule: '+2'
  },
  {
    id: 4,
    title: 'Counting Backwards!',
    audioKey: 'story_4',
    image: '/assets/images/slide4.jpg',
    sceneTag: 'Traffic Crossing & Rocket Park',
    body: 'When the pedestrian crossing timer counts down 5, 4, 3, 2, 1, the numbers get smaller by 1 each time! That rule is minus 1. Counting back by 2 goes 10, 8, 6, 4 — minus 2!',
    quote: 'When numbers get smaller, we subtract (-1 or -2)!',
    bubble: 'Kai: "5, 4, 3, 2, 1 — blast off! The numbers go down!"',
    visualSeq: [10, 8, 6, 4],
    visualRule: '-2'
  },
  {
    id: 5,
    title: 'Hawker Stall Repeating Bowls',
    audioKey: 'story_5',
    image: '/assets/images/slide5.jpg',
    sceneTag: 'Friendly Hawker Stall',
    body: 'At the hawker stall, Mei spots colourful bowls arranged in repeating turns: 1, 2, 1, 2, 1, 2! A repeating pattern says the same short group of numbers over and over again!',
    quote: 'Repeating Pattern: 1, 2, 1, 2, 1, 2 (repeat 1, 2)!',
    bubble: 'Mei: "Mango 1, Berry 2, Mango 1, Berry 2 — it repeats!"',
    visualSeq: [1, 2, 1, 2, 1],
    visualRule: 'Repeat'
  },
  {
    id: 6,
    title: 'The 3-Step Pattern Detective Trick',
    audioKey: 'story_6',
    image: '/assets/images/slide6.jpg',
    sceneTag: 'Pip’s Detective Board',
    body: 'Pip teaches Kai the three-step Pattern Detective trick! First, look at two neighbour numbers. Second, ask if they go up or down. Third, count how big each jump is!',
    quote: '1) Look at neighbours → 2) Up or Down? → 3) Count the jump!',
    bubble: 'Pip: "2 to 4 goes UP by 2! So the secret rule is +2!"',
    visualSeq: [2, 4, 6, 8],
    visualRule: '+2'
  },
  {
    id: 7,
    title: 'The Missing Hopscotch Number!',
    audioKey: 'story_7',
    image: '/assets/images/slide7.jpg',
    sceneTag: 'Playground Hopscotch',
    body: 'Uh-oh! A raindrop washed away one chalk number on the playground hopscotch: 3, 5, blank, 9! Using the plus 2 rule, Kai counts 5 plus 2 equals 7! The missing number is 7!',
    quote: 'Check both sides: 5 + 2 = 7, and 7 + 2 = 9!',
    bubble: 'Kai: "I cracked the mystery! The missing number is 7!"',
    visualSeq: [3, 5, 7, 9],
    visualRule: '+2'
  },
  {
    id: 8,
    title: 'Step Into the Explore Lab!',
    audioKey: 'story_8',
    image: '/assets/images/slide8.jpg',
    sceneTag: 'Magical Pattern Gateway',
    body: 'Hooray! Now you know how Kai and Mei spot number patterns everywhere! Step into the Explore Lab next to play with fruits, toys, shapes, and numbers!',
    quote: 'Ready to explore patterns with your own hands?',
    bubble: 'Pip: "Let’s unlock the Explore Lab and test 5 fun pattern boxes!"',
    visualSeq: [2, 4, 6, 8, 10],
    visualRule: '+2'
  }
];

export const EXPLORE_CATEGORIES = [
  {
    id: 'objects',
    label: 'Colourful Objects',
    icon: '🎈',
    accent: 'border-purple-400 bg-purple-950/50',
    title: 'Balloon & Lantern Patterns',
    desc: 'Watch how colourful objects line up in a repeating or growing rule! Tap the mystery slot to reveal what comes next.',
    items: [
      { label: '1', emoji: '🎈' },
      { label: '2', emoji: '🎈🎈' },
      { label: '3', emoji: '🎈🎈🎈' },
      { label: '?', emoji: '🎈🎈🎈🎈' }
    ],
    sequence: [1, 2, 3],
    answer: 4,
    options: [3, 4, 5],
    ruleText: 'Add 1 balloon each step (+1)',
    hint: 'Count the balloons: 1, then 2, then 3... next is 4!'
  },
  {
    id: 'fruits',
    label: 'Fruits',
    icon: '🍓',
    accent: 'border-rose-400 bg-rose-950/50',
    title: 'Yummy Fruit Basket Jumps (+2)',
    desc: 'Mei packs strawberries in pairs on each plate! Count the berries on each plate and spot the +2 jump.',
    items: [
      { label: '2', emoji: '🍓🍓' },
      { label: '4', emoji: '🍓🍓🍓🍓' },
      { label: '6', emoji: '🍓🍓🍓🍓🍓🍓' },
      { label: '?', emoji: '🍓×8' }
    ],
    sequence: [2, 4, 6],
    answer: 8,
    options: [7, 8, 10],
    ruleText: 'Add 2 strawberries each plate (+2)',
    hint: '2, 4, 6... add 2 more strawberries to 6!'
  },
  {
    id: 'shapes',
    label: 'Shapes',
    icon: '🔷',
    accent: 'border-cyan-400 bg-cyan-950/50',
    title: 'Repeating Shape & Number Beats',
    desc: 'Shapes repeat in rhythm just like numbers! Follow Star (1) and Diamond (2): 1, 2, 1, 2, 1, ...',
    items: [
      { label: '1 ★', emoji: '⭐' },
      { label: '2 ◆', emoji: '🔷' },
      { label: '1 ★', emoji: '⭐' },
      { label: '2 ◆', emoji: '🔷' },
      { label: '1 ★', emoji: '⭐' },
      { label: '?', emoji: '🔷' }
    ],
    sequence: [1, 2, 1, 2, 1],
    answer: 2,
    options: [1, 2, 3],
    ruleText: 'Repeating pattern: 1, 2, 1, 2',
    hint: 'After Star (1) always comes Diamond (2)!'
  },
  {
    id: 'toys',
    label: 'Toys',
    icon: '🧸',
    accent: 'border-amber-400 bg-amber-950/50',
    title: 'Toy Car Countdown (-1)',
    desc: 'Kai parks toy cars on shelves, taking 1 car away on each shelf going down: 7, 6, 5, ...',
    items: [
      { label: '7', emoji: '🚗×7' },
      { label: '6', emoji: '🚗×6' },
      { label: '5', emoji: '🚗×5' },
      { label: '?', emoji: '🚗×4' }
    ],
    sequence: [7, 6, 5],
    answer: 4,
    options: [3, 4, 6],
    ruleText: 'Take away 1 each step (-1)',
    hint: 'Count backwards: 7, 6, 5... one less than 5 is 4!'
  },
  {
    id: 'numbers',
    label: 'Number Sequences',
    icon: '🔢',
    accent: 'border-emerald-400 bg-emerald-950/50',
    title: 'Magic Number Stepper (+5)',
    desc: 'Use the jump slider or buttons to test numbers! Complete this +5 high-five sequence: 5, 10, 15, ...',
    items: [
      { label: '5', emoji: '🖐️' },
      { label: '10', emoji: '🖐️🖐️' },
      { label: '15', emoji: '🖐️🖐️🖐️' },
      { label: '?', emoji: '🖐️×4' }
    ],
    sequence: [5, 10, 15],
    answer: 20,
    options: [16, 20, 25],
    ruleText: 'Add 5 each jump (+5)',
    hint: '5, 10, 15... add 5 more to get 20!'
  }
];

export const LEARN_LESSONS = [
  {
    id: 'forward',
    title: 'Counting Forward',
    badge: 'Rule 1 of 6',
    icon: '➡️',
    rule: '+1',
    explanation: 'When we count forward, the numbers get BIGGER step by step in order!',
    exampleSeq: [3, 4, 5, 6, 7],
    tip: 'Think of walking UP stairs: 3, 4, 5, 6, 7!',
    checkQuestion: 'Which number comes next when counting forward? 8, 9, 10, ?',
    checkSeq: [8, 9, 10, '?'],
    checkOptions: [9, 11, 12],
    checkAnswer: 11
  },
  {
    id: 'backward',
    title: 'Counting Backward',
    badge: 'Rule 2 of 6',
    icon: '⬅️',
    rule: '-1',
    explanation: 'When we count backward, the numbers get SMALLER step by step—like a rocket countdown!',
    exampleSeq: [9, 8, 7, 6, 5],
    tip: 'Think of walking DOWN stairs: 9, 8, 7, 6, 5!',
    checkQuestion: 'Count backward by 1! What comes next? 12, 11, 10, ?',
    checkSeq: [12, 11, 10, '?'],
    checkOptions: [9, 11, 8],
    checkAnswer: 9
  },
  {
    id: 'plus1',
    title: 'Patterns Increasing by 1 (+1)',
    badge: 'Rule 3 of 6',
    icon: '➕',
    rule: '+1',
    explanation: 'In a +1 pattern, every number is 1 MORE than the number before it.',
    exampleSeq: [11, 12, 13, 14, 15],
    tip: '11 + 1 = 12, 12 + 1 = 13, 13 + 1 = 14!',
    checkQuestion: 'What is the rule for 6, 7, 8, 9?',
    checkSeq: [6, 7, 8, 9],
    checkOptions: ['+1', '+2', '-1'],
    checkAnswer: '+1'
  },
  {
    id: 'plus2',
    title: 'Patterns Increasing by 2 (+2)',
    badge: 'Rule 4 of 6',
    icon: '🐸',
    rule: '+2',
    explanation: 'In a +2 pattern, we skip one number and add 2 every jump—just like a frog hopping!',
    exampleSeq: [2, 4, 6, 8, 10],
    tip: '2 + 2 = 4, 4 + 2 = 6, 6 + 2 = 8!',
    checkQuestion: 'Follow the +2 rule! What comes next? 1, 3, 5, ?',
    checkSeq: [1, 3, 5, '?'],
    checkOptions: [6, 7, 8],
    checkAnswer: 7
  },
  {
    id: 'repeat',
    title: 'Repeating Simple Patterns',
    badge: 'Rule 5 of 6',
    icon: '🔁',
    rule: 'Repeat',
    explanation: 'A repeating pattern uses the same little group of numbers over and over again!',
    exampleSeq: [2, 5, 2, 5, 2],
    tip: 'Say it like a song: "2, 5 — 2, 5 — 2, 5!"',
    checkQuestion: 'Look at the repeating beat: 3, 1, 3, 1, 3, ? What goes in ? ',
    checkSeq: [3, 1, 3, 1, 3, '?'],
    checkOptions: [1, 2, 3],
    checkAnswer: 1
  },
  {
    id: 'missing',
    title: 'Finding Missing Numbers',
    badge: 'Rule 6 of 6',
    icon: '🕵️',
    rule: '+2',
    explanation: 'First find the rule from two neighbour numbers. Then use that rule to fill the blank!',
    exampleSeq: [4, 6, '?', 10],
    tip: '4 to 6 is +2! So 6 + 2 = 8! Check: 8 + 2 = 10!',
    checkQuestion: 'Find the missing number: 10, 12, ?, 16',
    checkSeq: [10, 12, '?', 16],
    checkOptions: [13, 14, 15],
    checkAnswer: 14
  }
];

export const PRACTICE_STATIONS = [
  {
    id: 'missing',
    title: 'Fill in the Missing Number',
    icon: '🧩',
    desc: 'Find the rule and fill the blank ?',
    questions: [
      {
        prompt: 'Find the missing number in this +1 pattern:',
        sequence: [4, 5, '?', 7],
        ruleLabel: '+1',
        options: ['6', '8', '5', '9'],
        answer: '6',
        explanation: 'The rule is +1. 5 + 1 = 6!'
      },
      {
        prompt: 'Find the missing number in this +2 frog-hop pattern:',
        sequence: [2, '?', 6, 8],
        ruleLabel: '+2',
        options: ['3', '4', '5', '7'],
        answer: '4',
        explanation: 'The rule is +2. 2 + 2 = 4!'
      },
      {
        prompt: 'Find the missing number when counting back by 1:',
        sequence: [10, 9, '?', 7],
        ruleLabel: '-1',
        options: ['8', '6', '11', '5'],
        answer: '8',
        explanation: 'Counting back by 1: 9 - 1 = 8!'
      }
    ]
  },
  {
    id: 'next',
    title: 'Choose the Next Number',
    icon: '➡️',
    desc: 'Look at the pattern and pick what comes next',
    questions: [
      {
        prompt: 'Which number comes next?',
        sequence: [7, 8, 9, 10, '?'],
        ruleLabel: '+1',
        options: ['11', '12', '9', '13'],
        answer: '11',
        explanation: 'Counting on by +1: 10 + 1 = 11!'
      },
      {
        prompt: 'Hop by 2! Which number comes next?',
        sequence: [3, 5, 7, 9, '?'],
        ruleLabel: '+2',
        options: ['10', '11', '12', '13'],
        answer: '11',
        explanation: 'Adding +2 each step: 9 + 2 = 11!'
      },
      {
        prompt: 'Count down by 2! Which number comes next?',
        sequence: [14, 12, 10, 8, '?'],
        ruleLabel: '-2',
        options: ['7', '6', '5', '4'],
        answer: '6',
        explanation: 'Subtracting 2 each step: 8 - 2 = 6!'
      }
    ]
  },
  {
    id: 'rule',
    title: 'Identify the Pattern Rule',
    icon: '🔍',
    desc: 'Tell Pip the secret rule!',
    questions: [
      {
        prompt: 'What is the secret rule for this pattern?',
        sequence: [5, 6, 7, 8, 9],
        ruleLabel: '?',
        options: ['+1', '+2', '-1', '-2'],
        answer: '+1',
        explanation: 'Each number increases by 1: 5 + 1 = 6, 6 + 1 = 7!'
      },
      {
        prompt: 'What is the secret rule for these numbers?',
        sequence: [4, 6, 8, 10, 12],
        ruleLabel: '?',
        options: ['+1', '+2', '+5', '-2'],
        answer: '+2',
        explanation: 'Each number jumps up by 2: 4 + 2 = 6!'
      },
      {
        prompt: 'What is the secret rule for this countdown?',
        sequence: [15, 14, 13, 12],
        ruleLabel: '?',
        options: ['+1', '-1', '-2', '+2'],
        answer: '-1',
        explanation: 'Each number goes down by 1: 15 - 1 = 14!'
      }
    ]
  },
  {
    id: 'match',
    title: 'Match Numbers to Pattern',
    icon: '🎯',
    desc: 'Match each number sequence to its rule!',
    // Interactive matching pairs!
    pairs: [
      { id: 'p1', sequence: '1, 2, 3, 4', rule: '+1' },
      { id: 'p2', sequence: '2, 4, 6, 8', rule: '+2' },
      { id: 'p3', sequence: '9, 8, 7, 6', rule: '-1' },
      { id: 'p4', sequence: '1, 3, 1, 3', rule: 'Repeat 1, 3' }
    ]
  }
];

export const CHALLENGE_PUZZLES = [
  {
    id: 0,
    level: 'Level 1 · Warm-Up',
    emoji: '🐸',
    prompt: 'Froggy hops from stone 6 to 8, then to 10. Which stone does Froggy land on next?',
    sequence: [6, 8, 10, '?'],
    ruleLabel: '+2',
    options: ['11', '12', '13', '14'],
    answer: '12',
    hint: '6 to 8 is +2, and 8 to 10 is +2. Add 2 to 10!',
    explanation: '10 + 2 = 12!'
  },
  {
    id: 1,
    level: 'Level 2 · Backward Hop',
    emoji: '🐰',
    prompt: 'Bunny hops backward from 16, 14, 12, ... Which stone is next?',
    sequence: [16, 14, 12, '?'],
    ruleLabel: '-2',
    options: ['11', '10', '9', '8'],
    answer: '10',
    hint: 'Numbers go DOWN by 2 each hop! What is 12 minus 2?',
    explanation: '12 - 2 = 10!'
  },
  {
    id: 2,
    level: 'Level 3 · Missing Middle',
    emoji: '🚂',
    prompt: 'One MRT train car number fell off! Look closely: 5, 10, ?, 20.',
    sequence: [5, 10, '?', 20],
    ruleLabel: '+5',
    options: ['12', '14', '15', '16'],
    answer: '15',
    hint: 'From 5 to 10 is +5. Add 5 to 10 and check if +5 gives 20!',
    explanation: '10 + 5 = 15, and 15 + 5 = 20!'
  },
  {
    id: 3,
    level: 'Level 4 · Repeating Code',
    emoji: '🏮',
    prompt: 'Lanterns flash the number code: 4, 7, 4, 7, 4, ? What comes next?',
    sequence: [4, 7, 4, 7, 4, '?'],
    ruleLabel: 'Repeat',
    options: ['4', '5', '7', '8'],
    answer: '7',
    hint: 'Read the beat out loud: 4, 7 — 4, 7 — 4, ...',
    explanation: 'The repeating pair is 4, 7, so 7 comes after 4!'
  },
  {
    id: 4,
    level: 'Level 5 · Spot the Rule Breaker',
    emoji: '🕵️',
    prompt: 'Kai tried to write a +2 pattern: 2, 4, 6, 7, 10. Which number broke the rule?',
    sequence: [2, 4, 6, 7, 10],
    ruleLabel: '+2',
    options: ['4', '6', '7', '10'],
    answer: '7',
    hint: 'After 6, adding +2 should give 8, not 7!',
    explanation: '6 + 2 = 8, so 7 broke the +2 rule!'
  },
  {
    id: 5,
    level: 'Level 6 · Master Detective',
    emoji: '👑',
    prompt: 'Grand Final Puzzle! Find BOTH missing spots: 1, 3, 5, ?, 9, ? (Rule: +2)',
    sequence: [1, 3, 5, '?', 9, '?'],
    ruleLabel: '+2',
    options: ['6 and 10', '7 and 11', '7 and 10', '8 and 11'],
    answer: '7 and 11',
    hint: 'Add +2 to 5 for the first ?, and add +2 to 9 for the second ?!',
    explanation: '5 + 2 = 7 and 9 + 2 = 11!'
  }
];
