import type { PracticeQuiz, StudyNote } from '../types/study';

export const CLASS_7_NOTES: StudyNote[] = [
  {
    id: 'c7-math-linear-equations',
    grade: 7,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Linear Equations in One Variable',
    summary:
      'Solve algebraic equations systematically using the balance method and transposition, and translate word problems into equations.',
    readMinutes: 6,
    keyTakeaways: [
      'An equation remains balanced when you add, subtract, multiply, or divide both sides by the same non-zero number.',
      'Transposing a term from one side to the other reverses its operation (+ becomes -, × becomes ÷).',
      'Always substitute your final value back into the original equation to verify both sides match.',
    ],
    sections: [
      {
        heading: '1. The Balance Method & Transposition',
        explanation:
          'Isolate the variable on the Left-Hand Side (LHS) by undoing operations in reverse order: undo addition or subtraction first, then undo multiplication or division.',
        formulaOrRule: 'ax + b = c   =>   ax = c - b   =>   x = (c - b) / a',
        example:
          'Solve 3x - 7 = 14: Add 7 to both sides -> 3x = 21. Divide by 3 -> x = 7. Check: 3(7) - 7 = 21 - 7 = 14.',
      },
      {
        heading: '2. Solving Equations with Brackets',
        explanation:
          'When a number multiplies a bracket, either divide both sides by that number first (if divisible) or expand the bracket using the distributive law.',
        formulaOrRule: 'a(x + b) = c   =>   ax + ab = c',
        example:
          'Solve 5(y - 2) = 25: Divide both sides by 5 -> y - 2 = 5 -> y = 7.',
      },
      {
        heading: '3. Translating Word Problems',
        explanation:
          'Assign a letter such as n or x to the unknown quantity, write each phrase as an algebraic expression, and equate both sides.',
        example:
          '"Twice a number increased by 9 equals 27." Let the number be n: 2n + 9 = 27 -> 2n = 18 -> n = 9.',
      },
    ],
    relatedQuizId: 'quiz-c7-math',
  },
  {
    id: 'c7-sci-acids-bases',
    grade: 7,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Acids, Bases & Neutralization',
    summary:
      'Explore sour and bitter everyday substances, natural and synthetic indicators, the pH scale, and neutralization reactions.',
    readMinutes: 5,
    keyTakeaways: [
      'Acids taste sour, turn blue litmus paper red, and have a pH below 7.',
      'Bases feel soapy, turn red litmus paper blue, and have a pH above 7.',
      'Mixing an acid and a base forms a salt and water while releasing heat (neutralization).',
    ],
    sections: [
      {
        heading: '1. Natural and Synthetic Indicators',
        explanation:
          'Indicators change color to show whether a solution is acidic or basic without tasting it. Common indicators include litmus (from lichens), turmeric paste, China rose petals, and phenolphthalein.',
        formulaOrRule: 'Acid: Blue Litmus -> Red | Base: Red Litmus -> Blue | Neutral: pH = 7',
        example:
          'Lemon juice (citric acid) turns blue litmus red. Baking soda solution (sodium bicarbonate) turns red litmus blue.',
      },
      {
        heading: '2. Understanding the pH Scale',
        explanation:
          'The pH scale runs from 0 to 14. Pure distilled water sits at 7 (neutral). Values from 0 to 6.9 are acidic (lower means stronger acid), while values from 7.1 to 14 are basic (higher means stronger base).',
        example:
          'Vinegar has a pH around 3 (acidic), whereas soapy water has a pH around 10 (basic).',
      },
      {
        heading: '3. Neutralization in Daily Life',
        explanation:
          'When excess stomach acid causes indigestion, taking milk of magnesia (magnesium hydroxide, a mild base) neutralizes the acid. Farmers also treat overly acidic soil with quicklime or slaked lime.',
        formulaOrRule: 'Acid + Base -> Salt + Water (+ Heat)',
        example:
          'Hydrochloric acid (HCl) + Sodium hydroxide (NaOH) -> Sodium chloride (NaCl) + Water (H2O).',
      },
    ],
    relatedQuizId: 'quiz-c7-sci',
  },
  {
    id: 'c7-cs-binary',
    grade: 7,
    subject: 'Computer Science',
    chapterNumber: 3,
    title: 'Binary Numbers & Digital Logic',
    summary:
      'See how computers store numbers, text, and instructions using only two digits (0 and 1) and basic logic gates.',
    readMinutes: 5,
    keyTakeaways: [
      'Decimal uses base 10 (digits 0–9); binary uses base 2 (bits 0 and 1).',
      'Each binary place value doubles from right to left: 1, 2, 4, 8, 16, 32.',
      '8 bits make 1 byte, which can represent 256 distinct values (0 to 255).',
    ],
    sections: [
      {
        heading: '1. Converting Binary to Decimal',
        explanation:
          'Multiply each binary digit (bit) by its corresponding power of 2 and sum the results.',
        formulaOrRule: '(b3 b2 b1 b0)_2 = b3×8 + b2×4 + b1×2 + b0×1',
        example:
          'Convert 1011_2 to decimal: (1×8) + (0×4) + (1×2) + (1×1) = 8 + 0 + 2 + 1 = 11.',
      },
      {
        heading: '2. Converting Decimal to Binary',
        explanation:
          'Repeatedly divide the decimal number by 2 and record each remainder from bottom to top.',
        example:
          'Convert 13 to binary: 13 ÷ 2 = 6 R1, 6 ÷ 2 = 3 R0, 3 ÷ 2 = 1 R1, 1 ÷ 2 = 0 R1. Reading remainders bottom-up gives 1101_2.',
      },
      {
        heading: '3. Bits, Bytes, and Logic Gates',
        explanation:
          'Inside a processor, tiny switches represent 0 (OFF) and 1 (ON). An AND gate outputs 1 only when both inputs are 1, while an OR gate outputs 1 if at least one input is 1.',
        formulaOrRule: '1 Byte = 8 Bits  |  1 Kilobyte (KB) = 1024 Bytes',
        example:
          'In ASCII encoding, the capital letter "A" is stored as the decimal number 65, or 01000001 in 8-bit binary.',
      },
    ],
    relatedQuizId: 'quiz-c7-cs',
  },
  {
    id: 'c7-eng-voice-tenses',
    grade: 7,
    subject: 'English',
    chapterNumber: 4,
    title: 'Verb Tenses & Active vs. Passive Voice',
    summary:
      'Use past, present, and future tenses accurately and transform sentences cleanly between active and passive voice.',
    readMinutes: 5,
    keyTakeaways: [
      'Active voice places the doer of the action as the subject; passive voice places the receiver of the action as the subject.',
      'Passive voice always uses a form of "be" + the past participle (V3) of the main verb.',
      'Keep verb tenses consistent within a paragraph unless time clearly shifts.',
    ],
    sections: [
      {
        heading: '1. Simple vs. Continuous vs. Perfect Tenses',
        explanation:
          'Simple tenses state routines or completed facts; continuous tenses show ongoing actions (-ing); perfect tenses link an earlier completed action to a reference point using have/has/had + past participle.',
        formulaOrRule: 'Present Perfect: has/have + V3  |  Past Continuous: was/were + V-ing',
        example:
          '"She writes daily" (simple present), "She is writing now" (present continuous), "She has written three pages" (present perfect).',
      },
      {
        heading: '2. Active vs. Passive Voice Structure',
        explanation:
          'In active voice, the subject performs the action. When converting to passive voice, move the object to the subject position and keep the original tense intact.',
        formulaOrRule: 'Active: Subject + Verb + Object  ->  Passive: Object + be + V3 (+ by Subject)',
        example:
          'Active: "The teacher praised the class." -> Passive: "The class was praised by the teacher."',
      },
      {
        heading: '3. When to Prefer Each Voice',
        explanation:
          'Use active voice in stories and essays because it is direct and energetic. Use passive voice in science lab reports when the process matters more than who performed it.',
        example:
          'Lab report style: "The mixture was heated for five minutes" focuses on the experiment rather than the person.',
      },
    ],
    relatedQuizId: 'quiz-c7-eng',
  },
  {
    id: 'c7-soc-ecosystems-weather',
    grade: 7,
    subject: 'Social Studies',
    chapterNumber: 5,
    title: 'Atmosphere, Weather & Earth’s Environments',
    summary:
      'Examine the layers of Earth’s atmosphere, how air pressure drives wind, and how climate differs from daily weather.',
    readMinutes: 6,
    keyTakeaways: [
      'Nitrogen (78%) and Oxygen (21%) make up 99% of dry air in the atmosphere.',
      'Weather describes day-to-day atmospheric conditions, whereas climate is the average weather pattern over 30+ years.',
      'Air always moves from high-pressure regions to low-pressure regions, creating wind.',
    ],
    sections: [
      {
        heading: '1. Composition and Layers of the Atmosphere',
        explanation:
          'Earth’s blanket of air protects life from harmful solar radiation and regulates temperature. Nearly all clouds, rain, and storms occur in the lowest layer, the Troposphere.',
        formulaOrRule: 'Troposphere (Weather) -> Stratosphere (Ozone Layer) -> Mesosphere -> Thermosphere',
        example:
          'Commercial airplanes often fly near the bottom of the Stratosphere to stay above turbulent storm clouds.',
      },
      {
        heading: '2. Temperature, Pressure & Winds',
        explanation:
          'Warm air expands, becomes lighter, and rises, leaving a low-pressure area below. Cooler, denser air sinks to create high pressure and rushes toward low-pressure zones as wind.',
        example:
          'During hot afternoons near the coast, cool air from the sea blows onto warmer land as a refreshing sea breeze.',
      },
      {
        heading: '3. Weather vs. Climate',
        explanation:
          'If a Tuesday afternoon is unexpectedly rainy in a desert city, that is weather. Saying the Sahara receives very little rainfall year-round describes its climate.',
        example:
          'Meteorologists measure daily weather using thermometers (temperature), barometers (air pressure), and rain gauges (precipitation).',
      },
    ],
    relatedQuizId: 'quiz-c7-soc',
  },
];

export const CLASS_7_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c7-math',
    grade: 7,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Linear Equations in One Variable',
    description: 'Solve one-variable equations, bracket expressions, and algebraic word problems.',
    estimatedMinutes: 5,
    relatedNoteId: 'c7-math-linear-equations',
    questions: [
      {
        id: 'c7m-1',
        prompt: 'Solve for x: 3x - 7 = 14',
        options: ['x = 5', 'x = 6', 'x = 7', 'x = 9'],
        correctIndex: 2,
        explanation: 'Add 7 to both sides: 3x = 21. Divide by 3: x = 7.',
      },
      {
        id: 'c7m-2',
        prompt: 'If 5(y - 2) = 25, what is the value of y?',
        options: ['3', '5', '7', '9'],
        correctIndex: 2,
        explanation: 'Divide both sides by 5: y - 2 = 5. Add 2 to both sides: y = 7.',
      },
      {
        id: 'c7m-3',
        prompt: 'Solve for m: m/4 + 3 = 8',
        options: ['12', '16', '20', '32'],
        correctIndex: 2,
        explanation: 'Subtract 3 from both sides: m/4 = 5. Multiply both sides by 4: m = 20.',
      },
      {
        id: 'c7m-4',
        prompt: 'Twice a number added to 9 gives 27. What is the number?',
        options: ['7', '8', '9', '18'],
        correctIndex: 2,
        explanation: '2n + 9 = 27 -> 2n = 18 -> n = 9.',
      },
      {
        id: 'c7m-5',
        prompt: 'Which value of p satisfies 4p + 6 = 2p + 18?',
        options: ['4', '6', '8', '12'],
        correctIndex: 1,
        explanation: 'Subtract 2p from both sides: 2p + 6 = 18 -> 2p = 12 -> p = 6.',
      },
    ],
  },
  {
    id: 'quiz-c7-sci',
    grade: 7,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Acids, Bases & Neutralization',
    description: 'Check your knowledge of litmus tests, pH levels, and neutralization reactions.',
    estimatedMinutes: 5,
    relatedNoteId: 'c7-sci-acids-bases',
    questions: [
      {
        id: 'c7s-1',
        prompt: 'What color change happens when lemon juice touches blue litmus paper?',
        options: [
          'It stays blue',
          'It turns red',
          'It turns green',
          'It becomes colorless',
        ],
        correctIndex: 1,
        explanation: 'Lemon juice contains citric acid, and acids turn blue litmus paper red.',
      },
      {
        id: 'c7s-2',
        prompt: 'What is the pH of a neutral substance such as pure distilled water?',
        options: ['0', '5', '7', '14'],
        correctIndex: 2,
        explanation: 'On the 0–14 pH scale, 7 represents a neutral solution.',
      },
      {
        id: 'c7s-3',
        prompt: 'What are the two main products of a neutralization reaction between an acid and a base?',
        options: [
          'Hydrogen and oxygen',
          'Salt and water',
          'Carbon dioxide and sugar',
          'A stronger acid',
        ],
        correctIndex: 1,
        explanation: 'Acid + Base always reacts to form a salt and water while releasing heat.',
      },
      {
        id: 'c7s-4',
        prompt: 'Which substance is commonly used to neutralize painful acidic ant stings?',
        options: ['Vinegar', 'Calamine / baking soda', 'Lemon juice', 'Hydrochloric acid'],
        correctIndex: 1,
        explanation: 'Ant stings inject formic acid, which is neutralized by applying a mild base like baking soda or calamine.',
      },
      {
        id: 'c7s-5',
        prompt: 'Turmeric indicator turns reddish-brown when mixed with which type of solution?',
        options: ['Strong acid', 'Neutral salt water', 'Basic (alkaline) solution', 'Pure water'],
        correctIndex: 2,
        explanation: 'Turmeric stays yellow in acidic or neutral solutions and turns reddish-brown in basic solutions like soap water.',
      },
    ],
  },
  {
    id: 'quiz-c7-cs',
    grade: 7,
    subject: 'Computer Science',
    chapterNumber: 3,
    title: 'Binary Numbers & Digital Logic',
    description: 'Practice binary-to-decimal conversions, bytes, and basic logic gates.',
    estimatedMinutes: 5,
    relatedNoteId: 'c7-cs-binary',
    questions: [
      {
        id: 'c7cs-1',
        prompt: 'What is the decimal value of the binary number 1010?',
        options: ['8', '10', '12', '14'],
        correctIndex: 1,
        explanation: '1010_2 = (1 × 8) + (0 × 4) + (1 × 2) + (0 × 1) = 8 + 2 = 10.',
      },
      {
        id: 'c7cs-2',
        prompt: 'Convert the decimal number 13 into binary.',
        options: ['1011', '1100', '1101', '1110'],
        correctIndex: 2,
        explanation: '8 + 4 + 0 + 1 = 13, which corresponds to 1101 in binary.',
      },
      {
        id: 'c7cs-3',
        prompt: 'How many bits make one byte?',
        options: ['4', '8', '16', '32'],
        correctIndex: 1,
        explanation: 'One byte consists of 8 binary digits (bits).',
      },
      {
        id: 'c7cs-4',
        prompt: 'What is the output of an AND gate when Input A = 1 and Input B = 0?',
        options: ['0', '1', '2', 'Undefined'],
        correctIndex: 0,
        explanation: 'An AND gate outputs 1 only when BOTH inputs are 1. Since Input B is 0, the output is 0.',
      },
      {
        id: 'c7cs-5',
        prompt: 'How many distinct values can a single 8-bit byte represent (0 up to 255)?',
        options: ['64', '128', '256', '512'],
        correctIndex: 2,
        explanation: 'With 8 bits, 2^8 = 256 possible combinations exist.',
      },
    ],
  },
  {
    id: 'quiz-c7-eng',
    grade: 7,
    subject: 'English',
    chapterNumber: 4,
    title: 'Tenses & Active/Passive Voice Quiz',
    description: 'Convert sentences between active and passive voice and identify correct verb tenses.',
    estimatedMinutes: 5,
    relatedNoteId: 'c7-eng-voice-tenses',
    questions: [
      {
        id: 'c7e-1',
        prompt: 'Choose the passive voice form of: "The chef baked a fresh cake."',
        options: [
          'A fresh cake is baked by the chef.',
          'A fresh cake was baked by the chef.',
          'The chef was baking a fresh cake.',
          'A fresh cake has baked by the chef.',
        ],
        correctIndex: 1,
        explanation: 'Because the original sentence is in simple past ("baked"), passive voice uses "was + baked".',
      },
      {
        id: 'c7e-2',
        prompt: 'Which sentence is written in the active voice?',
        options: [
          'The science project was completed by Nadia.',
          'The letter was mailed yesterday.',
          'Nadia completed the science project.',
          'The window was broken during the storm.',
        ],
        correctIndex: 2,
        explanation: 'In "Nadia completed the science project," the subject (Nadia) performs the action directly.',
      },
      {
        id: 'c7e-3',
        prompt: 'Which tense is used in: "They have studied this chapter twice"?',
        options: ['Simple past', 'Present continuous', 'Present perfect', 'Future simple'],
        correctIndex: 2,
        explanation: '"Have + past participle (studied)" is the present perfect tense.',
      },
      {
        id: 'c7e-4',
        prompt: 'Complete the passive sentence: "Solar panels ___ on the school roof every year."',
        options: ['are cleaned', 'is cleaned', 'cleaning', 'was cleaned'],
        correctIndex: 0,
        explanation: 'Plural subject "Solar panels" + routine action ("every year") uses present passive "are cleaned".',
      },
      {
        id: 'c7e-5',
        prompt: 'Why is passive voice often used in science experiment reports?',
        options: [
          'To hide grammar mistakes',
          'To keep focus on the procedure rather than the person',
          'Because active voice cannot use past tense',
          'To make sentences longer without meaning',
        ],
        correctIndex: 1,
        explanation: 'Passive voice highlights the step or material tested (e.g., "The solution was stirred").',
      },
    ],
  },
  {
    id: 'quiz-c7-soc',
    grade: 7,
    subject: 'Social Studies',
    chapterNumber: 5,
    title: 'Atmosphere, Weather & Climate Quiz',
    description: 'Review atmospheric gases, air pressure, wind direction, and weather instruments.',
    estimatedMinutes: 5,
    relatedNoteId: 'c7-soc-ecosystems-weather',
    questions: [
      {
        id: 'c7so-1',
        prompt: 'Which gas makes up the largest share (about 78%) of Earth’s atmosphere?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
        correctIndex: 2,
        explanation: 'Dry air consists of about 78% nitrogen and 21% oxygen.',
      },
      {
        id: 'c7so-2',
        prompt: 'In which atmospheric layer do clouds, rain, and daily weather take place?',
        options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'],
        correctIndex: 0,
        explanation: 'The Troposphere is the lowest atmospheric layer containing nearly all water vapor and weather.',
      },
      {
        id: 'c7so-3',
        prompt: 'Which instrument measures atmospheric air pressure?',
        options: ['Thermometer', 'Barometer', 'Rain gauge', 'Wind vane'],
        correctIndex: 1,
        explanation: 'A barometer measures air pressure, while a thermometer measures temperature.',
      },
      {
        id: 'c7so-4',
        prompt: 'Wind always blows from an area of:',
        options: [
          'Low pressure to high pressure',
          'High pressure to low pressure',
          'Cold water to ice caps only',
          'Upper stratosphere to space',
        ],
        correctIndex: 1,
        explanation: 'Cooler, denser air at high pressure moves toward warmer low-pressure regions.',
      },
      {
        id: 'c7so-5',
        prompt: 'Which statement describes climate rather than weather?',
        options: [
          'It rained heavily for two hours this morning.',
          'Yesterday afternoon reached 31°C.',
          'Coastal Kerala experiences a warm, humid monsoon season every year.',
          'Wind gusts slowed down after sunset.',
        ],
        correctIndex: 2,
        explanation: 'Climate refers to long-term average weather patterns over decades, not a single day.',
      },
    ],
  },
];
