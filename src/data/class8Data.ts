import type { PracticeQuiz, StudyNote } from '../types/study';

export const CLASS_8_NOTES: StudyNote[] = [
  {
    id: 'c8-math-identities',
    grade: 8,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Algebraic Identities & Factorization',
    summary:
      'Use standard algebraic identities to expand binomials rapidly, compute squares mentally, and factor quadratic expressions.',
    readMinutes: 6,
    keyTakeaways: [
      'An identity holds true for every possible value of its variables, unlike an equation.',
      'Difference of squares factors cleanly into conjugate binomials: (a + b)(a - b).',
      'Always factor out the Greatest Common Factor (GCF) before applying an identity.',
    ],
    sections: [
      {
        heading: '1. The Four Essential Identities',
        explanation:
          'Memorizing these algebraic patterns saves calculation time in algebra, geometry, and mental arithmetic.',
        formulaOrRule: '(a + b)^2 = a^2 + 2ab + b^2  |  (a - b)^2 = a^2 - 2ab + b^2  |  a^2 - b^2 = (a + b)(a - b)',
        example:
          'Compute 103^2 mentally: (100 + 3)^2 = 100^2 + 2(100)(3) + 3^2 = 10000 + 600 + 9 = 10609.',
      },
      {
        heading: '2. Factoring Using Difference of Squares',
        explanation:
          'Whenever an expression is written as one perfect square minus another perfect square, split it into the product of sum and difference.',
        example:
          'Factor 49x^2 - 16y^2: Rewrite as (7x)^2 - (4y)^2 = (7x + 4y)(7x - 4y).',
      },
      {
        heading: '3. Common Factor Extraction First',
        explanation:
          'Before testing any identity, check if all terms share a common number or variable factor. Pull it outside parentheses first.',
        formulaOrRule: '2x^2 - 18 = 2(x^2 - 9) = 2(x + 3)(x - 3)',
        example:
          'For 12x^2y + 18xy^2, the GCF is 6xy, giving 6xy(2x + 3y).',
      },
    ],
    relatedQuizId: 'quiz-c8-math',
  },
  {
    id: 'c8-sci-force-pressure',
    grade: 8,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Force, Friction & Pressure',
    summary:
      'Analyze how pushes and pulls change motion, why surface area controls pressure, and how friction and fluid pressure behave.',
    readMinutes: 6,
    keyTakeaways: [
      'Force can change an object’s speed, direction, or shape, and is measured in Newtons (N).',
      'Pressure increases when force increases or contact area decreases (P = F / A).',
      'Rolling friction is much smaller than sliding friction, which helps wheels and ball bearings move smoothly.',
    ],
    sections: [
      {
        heading: '1. Relationship Between Force, Area & Pressure',
        explanation:
          'Concentrating the same force onto a smaller area creates much higher pressure. That is why sharp knives cut easily and wide backpack straps feel more comfortable on your shoulders.',
        formulaOrRule: 'Pressure (P) = Force (F) / Area (A)   [Unit: Pascal, 1 Pa = 1 N/m^2]',
        example:
          'A force of 200 N acting over an area of 0.5 m^2 produces P = 200 / 0.5 = 400 Pa.',
      },
      {
        heading: '2. Fluid & Atmospheric Pressure',
        explanation:
          'Liquids exert pressure in all directions, and pressure increases with depth. Air above us exerts roughly 101,325 Pa at sea level.',
        example:
          'Dam walls are built much thicker at the bottom than at the top to withstand the greater water pressure at deeper levels.',
      },
      {
        heading: '3. Managing Friction in Everyday Life',
        explanation:
          'Friction arises from microscopic irregularities interlocking between surfaces. We increase friction on shoe soles and tire treads for grip, and reduce it inside engines using oil lubricants and ball bearings.',
        example:
          'Suitcases roll smoothly because wheels convert high sliding friction into lower rolling friction.',
      },
    ],
    relatedQuizId: 'quiz-c8-sci',
  },
  {
    id: 'c8-soc-constitution',
    grade: 8,
    subject: 'Social Studies',
    chapterNumber: 3,
    title: 'Constitutional Rights & Governance',
    summary:
      'Understand the separation of powers, fundamental civic rights, and how democratic accountability protects citizens.',
    readMinutes: 5,
    keyTakeaways: [
      'Separation of powers divides government authority across Legislature, Executive, and Judiciary.',
      'Fundamental rights guarantee equality, freedom of expression, and protection under law.',
      'An independent judiciary ensures laws and government actions align with constitutional principles.',
    ],
    sections: [
      {
        heading: '1. Why Nations Need a Constitution',
        explanation:
          'A constitution serves as the highest set of rules for a country. It defines how leaders are chosen, limits government power, and protects minority communities from unfair decisions.',
        example:
          'Without constitutional limits, a temporary majority could pass rules removing equal voting rights from certain citizens.',
      },
      {
        heading: '2. Three Branches of Government',
        explanation:
          'Preventing power concentration is the core goal of constitutional design. The Legislature makes laws, the Executive implements them, and the Judiciary interprets them and resolves disputes.',
        example:
          'If an administrative order violates a constitutional guarantee of equality, courts have the authority to review and strike it down.',
      },
      {
        heading: '3. Rule of Law & Civic Duties',
        explanation:
          'Every citizen and every public official is accountable under the same legal system, with no arbitrary exceptions. Rights go hand in hand with civic duties such as respecting others’ freedoms and public property.',
      },
    ],
    relatedQuizId: 'quiz-c8-soc',
  },
  {
    id: 'c8-eng-clauses-speech',
    grade: 8,
    subject: 'English',
    chapterNumber: 4,
    title: 'Clauses, Conditionals & Reported Speech',
    summary:
      'Distinguish independent and dependent clauses, write accurate conditional sentences, and report dialogue without quotes.',
    readMinutes: 6,
    keyTakeaways: [
      'An independent clause expresses a complete thought; a dependent clause needs an independent clause to complete its meaning.',
      'First conditionals express likely future outcomes (If + present simple, will + base verb).',
      'In reported speech, pronouns, time words, and verb tenses shift backward when the reporting verb is in the past.',
    ],
    sections: [
      {
        heading: '1. Independent vs. Dependent Clauses',
        explanation:
          'Subordinating conjunctions such as "although", "because", "since", and "when" turn a clause into a dependent clause that cannot stand alone as a sentence.',
        example:
          '"Although it was raining" is a dependent clause. Complete sentence: "Although it was raining, we walked to the library."',
      },
      {
        heading: '2. Conditional Sentences (Zero, First & Second)',
        explanation:
          'Zero conditional states general truths; First conditional describes realistic future possibilities; Second conditional imagines unlikely or hypothetical situations.',
        formulaOrRule: '1st Conditional: If + Present Simple, will + Verb  |  2nd: If + Past Simple, would + Verb',
        example:
          '1st: "If you review two pages tonight, you will feel confident tomorrow." 2nd: "If I had a telescope, I would observe Jupiter."',
      },
      {
        heading: '3. Converting Direct to Reported Speech',
        explanation:
          'Remove quotation marks, adjust pronouns to match the speaker, and step present tense back to past tense when reporting what someone said earlier.',
        example:
          'Direct: Sara said, "I am revising algebra today." -> Reported: Sara said that she was revising algebra that day.',
      },
    ],
    relatedQuizId: 'quiz-c8-eng',
  },
  {
    id: 'c8-cs-algorithms-python',
    grade: 8,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Algorithms, Flowcharts & Python Basics',
    summary:
      'Design step-by-step problem solutions with flowcharts and write clean Python variables, conditions, and expressions.',
    readMinutes: 6,
    keyTakeaways: [
      'An algorithm is a finite, unambiguous sequence of steps that solves a problem.',
      'Flowcharts use standard shapes: ovals for Start/Stop, rectangles for Process, and diamonds for Decisions.',
      'In Python, variables store values dynamically and `if / else` statements control branching.',
    ],
    sections: [
      {
        heading: '1. Algorithms and Flowchart Symbols',
        explanation:
          'Before writing code, programmers map out logic in plain steps (algorithm) or visually (flowchart). Clear ordering ensures every input produces the expected output.',
        formulaOrRule: 'Oval = Start/End  |  Parallelogram = Input/Output  |  Rectangle = Process  |  Diamond = Decision',
        example:
          'To check if a number n is even: Input n -> Compute remainder r = n % 2 -> Decision: Is r == 0? -> If Yes print "Even", else print "Odd".',
      },
      {
        heading: '2. Python Variables and Data Types',
        explanation:
          'Python recognizes common data types automatically: integers (`int` like `14`), decimals (`float` like `3.5`), text (`str` like `"Class 8"`), and truth values (`bool` like `True`).',
        example:
          'score = 45; total = 50; percent = (score / total) * 100  # evaluates to 90.0',
      },
      {
        heading: '3. Conditional Branching in Python',
        explanation:
          'Indentation (4 spaces) defines which statements belong inside an `if` or `else` block in Python.',
        formulaOrRule: 'if marks >= 40:\n    print("Pass")\nelse:\n    print("Review needed")',
        example:
          'Notice the colon (`:`) at the end of `if` and `else` lines and `==` for checking equality.',
      },
    ],
    relatedQuizId: 'quiz-c8-cs',
  },
];

export const CLASS_8_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c8-math',
    grade: 8,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Algebraic Identities & Factoring',
    description: 'Apply binomial square identities, GCF extraction, and difference of squares cleanly.',
    estimatedMinutes: 6,
    relatedNoteId: 'c8-math-identities',
    questions: [
      {
        id: 'c8m-1',
        prompt: 'Expand (x + 5)^2 using an algebraic identity.',
        options: ['x^2 + 25', 'x^2 + 5x + 25', 'x^2 + 10x + 25', 'x^2 + 10x + 10'],
        correctIndex: 2,
        explanation: '(a + b)^2 = a^2 + 2ab + b^2 = x^2 + 2(x)(5) + 5^2 = x^2 + 10x + 25.',
      },
      {
        id: 'c8m-2',
        prompt: 'Factorize 25a^2 - 9b^2.',
        options: [
          '(5a - 3b)^2',
          '(5a + 3b)(5a - 3b)',
          '(25a + 9b)(a - b)',
          '(5a + 9b)(5a - 9b)',
        ],
        correctIndex: 1,
        explanation: 'Rewrite as (5a)^2 - (3b)^2 and apply a^2 - b^2 = (a + b)(a - b).',
      },
      {
        id: 'c8m-3',
        prompt: 'Using identities, calculate 99^2.',
        options: ['9801', '9899', '9901', '9701'],
        correctIndex: 0,
        explanation: '(100 - 1)^2 = 10000 - 200 + 1 = 9801.',
      },
      {
        id: 'c8m-4',
        prompt: 'What is the Greatest Common Factor of 12x^2y and 18xy^2?',
        options: ['6x^2y^2', '6xy', '3xy', '12xy'],
        correctIndex: 1,
        explanation: 'GCF(12, 18) = 6, lowest power of x is x^1, lowest power of y is y^1 -> 6xy.',
      },
      {
        id: 'c8m-5',
        prompt: 'Evaluate (104)(96) using an identity.',
        options: ['9984', '9996', '10016', '9964'],
        correctIndex: 0,
        explanation: '(100 + 4)(100 - 4) = 100^2 - 4^2 = 10000 - 16 = 9984.',
      },
    ],
  },
  {
    id: 'quiz-c8-sci',
    grade: 8,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Force, Friction & Pressure Quiz',
    description: 'Calculate pressure in Pascals, analyze fluid pressure, and apply friction concepts.',
    estimatedMinutes: 6,
    relatedNoteId: 'c8-sci-force-pressure',
    questions: [
      {
        id: 'c8s-1',
        prompt: 'A force of 150 N acts evenly on an area of 3 m^2. What is the pressure?',
        options: ['50 Pa', '147 Pa', '450 Pa', '300 Pa'],
        correctIndex: 0,
        explanation: 'Pressure = Force / Area = 150 N / 3 m^2 = 50 Pa.',
      },
      {
        id: 'c8s-2',
        prompt: 'Why do wide tires help heavy tractors avoid sinking into soft mud?',
        options: [
          'They increase tractor weight',
          'They increase contact area, reducing pressure on the soil',
          'They eliminate gravity',
          'They reduce friction to zero',
        ],
        correctIndex: 1,
        explanation: 'Since Pressure = Force / Area, increasing contact area lowers the pressure exerted on the ground.',
      },
      {
        id: 'c8s-3',
        prompt: 'What is the SI unit of force?',
        options: ['Pascal', 'Joule', 'Newton', 'Watt'],
        correctIndex: 2,
        explanation: 'Force is measured in Newtons (N), while pressure is measured in Pascals (Pa).',
      },
      {
        id: 'c8s-4',
        prompt: 'How does water pressure inside a tank change as depth increases?',
        options: [
          'It stays the same at all depths',
          'It decreases near the bottom',
          'It increases with depth',
          'It drops to zero below 1 meter',
        ],
        correctIndex: 2,
        explanation: 'The weight of water above pushes down more strongly at deeper levels, increasing fluid pressure.',
      },
      {
        id: 'c8s-5',
        prompt: 'Adding ball bearings between moving machine parts reduces friction by converting sliding friction into:',
        options: ['Static friction', 'Rolling friction', 'Magnetic drag', 'Air pressure'],
        correctIndex: 1,
        explanation: 'Rolling friction is significantly smaller than sliding friction, lowering wear and heat.',
      },
    ],
  },
  {
    id: 'quiz-c8-soc',
    grade: 8,
    subject: 'Social Studies',
    chapterNumber: 3,
    title: 'Constitutional Rights & Governance',
    description: 'Check your understanding of separation of powers, rule of law, and civic rights.',
    estimatedMinutes: 5,
    relatedNoteId: 'c8-soc-constitution',
    questions: [
      {
        id: 'c8so-1',
        prompt: 'Which branch of government interprets laws and checks whether actions align with the constitution?',
        options: ['Legislature', 'Executive', 'Judiciary', 'Treasury'],
        correctIndex: 2,
        explanation: 'The Judiciary interprets laws and resolves constitutional disputes independently.',
      },
      {
        id: 'c8so-2',
        prompt: 'What is the main responsibility of the Legislature?',
        options: [
          'Making and debating laws',
          'Delivering court verdicts',
          'Managing private banks',
          'Policing neighborhoods directly',
        ],
        correctIndex: 0,
        explanation: 'The Legislature drafts, debates, and passes laws, while the Executive implements them.',
      },
      {
        id: 'c8so-3',
        prompt: 'What does "Rule of Law" mean in a democracy?',
        options: [
          'Leaders are exempt from traffic and tax laws',
          'Every citizen and official is subject to the same laws',
          'Only judges follow the constitution',
          'Laws change daily without notice',
        ],
        correctIndex: 1,
        explanation: 'Rule of Law means the law applies equally to all people, regardless of position or wealth.',
      },
      {
        id: 'c8so-4',
        prompt: 'Why is power divided across three separate branches of government?',
        options: [
          'To slow down every public service',
          'To prevent any single person or group from holding unchecked power',
          'To eliminate elections',
          'To avoid writing a constitution',
        ],
        correctIndex: 1,
        explanation: 'Separation of powers creates checks and balances so no branch can abuse authority.',
      },
      {
        id: 'c8so-5',
        prompt: 'How do Fundamental Rights protect citizens?',
        options: [
          'By guaranteeing equality and core freedoms against unfair treatment',
          'By removing all civic duties',
          'By giving special legal immunity to officials',
          'By replacing local schools',
        ],
        correctIndex: 0,
        explanation: 'Fundamental rights protect equality, expression, and due process under the law.',
      },
    ],
  },
  {
    id: 'quiz-c8-eng',
    grade: 8,
    subject: 'English',
    chapterNumber: 4,
    title: 'Clauses, Conditionals & Reported Speech',
    description: 'Practice identifying dependent clauses, conditional forms, and indirect speech.',
    estimatedMinutes: 5,
    relatedNoteId: 'c8-eng-clauses-speech',
    questions: [
      {
        id: 'c8e-1',
        prompt: 'Which group of words is a dependent clause?',
        options: [
          'The train arrived on time.',
          'Because the bus was delayed',
          'We finished the science lab.',
          'Read the chapter carefully.',
        ],
        correctIndex: 1,
        explanation: '"Because the bus was delayed" starts with a subordinating conjunction and cannot stand alone.',
      },
      {
        id: 'c8e-2',
        prompt: 'Complete the first conditional: "If it rains tomorrow, we ___ indoors."',
        options: ['stayed', 'will stay', 'would have stayed', 'staying'],
        correctIndex: 1,
        explanation: 'First conditional uses If + present simple, followed by will + base verb.',
      },
      {
        id: 'c8e-3',
        prompt: 'Convert to reported speech: Ali said, "I need extra practice."',
        options: [
          'Ali said that I needed extra practice.',
          'Ali said that he needed extra practice.',
          'Ali says that he needs extra practice.',
          'Ali said he will need extra practice.',
        ],
        correctIndex: 1,
        explanation: 'Change pronoun "I" to "he" and shift present verb "need" to past "needed".',
      },
      {
        id: 'c8e-4',
        prompt: 'Which sentence is a second conditional (hypothetical situation)?',
        options: [
          'If you heat ice, it melts.',
          'If she studies tonight, she will pass.',
          'If I lived near the ocean, I would swim every morning.',
          'When the bell rings, class begins.',
        ],
        correctIndex: 2,
        explanation: 'Second conditional pairs past simple ("lived") with "would + verb" for imaginary situations.',
      },
      {
        id: 'c8e-5',
        prompt: 'In reported speech, how does the time word "today" usually change after a past reporting verb?',
        options: ['tomorrow', 'that day', 'yesterday', 'next week'],
        correctIndex: 1,
        explanation: '"Today" typically shifts to "that day" when reporting past speech.',
      },
    ],
  },
  {
    id: 'quiz-c8-cs',
    grade: 8,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Algorithms, Flowcharts & Python Basics',
    description: 'Identify flowchart symbols, Python data types, and basic conditional logic.',
    estimatedMinutes: 5,
    relatedNoteId: 'c8-cs-algorithms-python',
    questions: [
      {
        id: 'c8cs-1',
        prompt: 'Which flowchart shape represents a decision (Yes/No condition)?',
        options: ['Oval', 'Rectangle', 'Diamond', 'Circle'],
        correctIndex: 2,
        explanation: 'A diamond shape represents a branching decision such as "Is x > 10?".',
      },
      {
        id: 'c8cs-2',
        prompt: 'In Python, what is the data type of `height = 5.8`?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 1,
        explanation: 'Numbers with a decimal point are stored as floating-point numbers (`float`).',
      },
      {
        id: 'c8cs-3',
        prompt: 'What does `17 % 5` evaluate to in Python?',
        options: ['2', '3', '3.4', '12'],
        correctIndex: 0,
        explanation: 'The modulo operator `%` gives the remainder after division: 17 ÷ 5 = 3 with remainder 2.',
      },
      {
        id: 'c8cs-4',
        prompt: 'Which operator checks whether two values are equal inside a Python `if` condition?',
        options: ['=', '==', ':=', '=>'],
        correctIndex: 1,
        explanation: '`=` assigns a value to a variable, whereas `==` compares two values for equality.',
      },
      {
        id: 'c8cs-5',
        prompt: 'What does an oval symbol mark in a flowchart?',
        options: [
          'Mathematical calculation',
          'Start or Stop of the algorithm',
          'Keyboard input',
          'Repeating loop only',
        ],
        correctIndex: 1,
        explanation: 'Ovals (terminators) mark the Start and End points of a flowchart.',
      },
    ],
  },
];
