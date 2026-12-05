import type { PracticeQuiz, StudyNote } from '../types/study';

export const CLASS_9_NOTES: StudyNote[] = [
  {
    id: 'c9-math-coordinate',
    grade: 9,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Coordinate Geometry & Linear Graphs',
    summary:
      'Plot points on the Cartesian plane, identify quadrants and intercepts, and graph linear equations in two variables.',
    readMinutes: 6,
    keyTakeaways: [
      'A point is written as an ordered pair (x, y), where x is the abscissa and y is the ordinate.',
      'Every point on the x-axis has y = 0; every point on the y-axis has x = 0.',
      'A linear equation ax + by + c = 0 always graphs as a straight line with infinitely many solutions.',
    ],
    sections: [
      {
        heading: '1. Quadrants of the Cartesian Plane',
        explanation:
          'Two perpendicular number lines intersect at the Origin (0, 0), dividing the plane into four quadrants counted counter-clockwise.',
        formulaOrRule: 'Q1: (+, +)  |  Q2: (-, +)  |  Q3: (-, -)  |  Q4: (+, -)',
        example:
          'The point (-4, 5) has a negative x-coordinate and positive y-coordinate, so it lies in Quadrant II.',
      },
      {
        heading: '2. Finding Intercepts and Graphing ax + by = c',
        explanation:
          'Find two or three easy coordinate pairs—such as the x-intercept (set y = 0) and y-intercept (set x = 0)—plot them, and draw a straight line through them.',
        example:
          'For 2x + y = 6: when x = 0, y = 6 -> (0, 6). When y = 0, x = 3 -> (3, 0). Joining (0, 6) and (3, 0) yields the line.',
      },
      {
        heading: '3. Horizontal and Vertical Lines',
        explanation:
          'An equation of the form y = k graphs as a horizontal line parallel to the x-axis, while x = k graphs as a vertical line parallel to the y-axis.',
        formulaOrRule: 'y = 0 is the x-axis  |  x = 0 is the y-axis',
        example:
          'The line x = 4 passes through (4, 0), (4, 2), and (4, -3), staying 4 units right of the y-axis.',
      },
    ],
    relatedQuizId: 'quiz-c9-math',
  },
  {
    id: 'c9-sci-newton-laws',
    grade: 9,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Newton’s Laws of Motion & Momentum',
    summary:
      'Master inertia, F = ma, conservation of linear momentum, and action-reaction force pairs in classical physics.',
    readMinutes: 7,
    keyTakeaways: [
      'First Law (Inertia): An object maintains constant velocity unless acted on by an unbalanced external force.',
      'Second Law: Net force equals mass times acceleration (F = ma), or rate of change of momentum.',
      'Third Law: Action and reaction forces are equal and opposite, and always act on two different bodies.',
    ],
    sections: [
      {
        heading: '1. Inertia and Mass',
        explanation:
          'Mass is the quantitative measure of inertia. Heavier objects resist changes in motion much more strongly than lighter objects.',
        example:
          'When a bus brakes suddenly, passengers lurch forward because their upper bodies tend to keep moving at the bus’s original speed.',
      },
      {
        heading: '2. Force, Acceleration & Momentum',
        explanation:
          'Momentum (p) is the product of mass and velocity. Net force equals the rate of change of momentum over time.',
        formulaOrRule: 'p = m × v   |   F = m × a = (m(v - u)) / t',
        example:
          'A 4 kg cart accelerates at 2.5 m/s^2. The net force acting on it is F = 4 × 2.5 = 10 N.',
      },
      {
        heading: '3. Conservation of Momentum',
        explanation:
          'When no external net force acts on a system of colliding objects, total momentum before collision equals total momentum after collision.',
        formulaOrRule: 'm1·u1 + m2·u2 = m1·v1 + m2·v2',
        example:
          'When a bullet fires forward out of a rifle, the rifle recoils backward so the total system momentum stays zero.',
      },
    ],
    relatedQuizId: 'quiz-c9-sci',
  },
  {
    id: 'c9-eng-essay-structure',
    grade: 9,
    subject: 'English',
    chapterNumber: 3,
    title: 'Analytical Reading & Argumentative Writing',
    summary:
      'Build thesis-driven essays with sharp claims, textual evidence, logical reasoning, and formal transitions.',
    readMinutes: 5,
    keyTakeaways: [
      'A strong thesis statement makes a specific, arguable claim rather than stating a plain fact.',
      'Each body paragraph should follow the Claim -> Evidence -> Analysis structure.',
      'Acknowledge counterarguments fairly before explaining why your position holds.',
    ],
    sections: [
      {
        heading: '1. Writing a Sharp Thesis Statement',
        explanation:
          'Avoid vague openers like "In this essay I will write about." State your central argument directly along with the main reasoning supporting it.',
        example:
          'Weak: "Homework is good and bad." Strong: "Focused 30-minute practice tasks improve retention, whereas repetitive worksheets increase burnout without raising mastery."',
      },
      {
        heading: '2. Developing Body Paragraphs (CEA)',
        explanation:
          'Begin with a clear topic Claim, introduce relevant Evidence (a statistic, quote, or concrete observation), and finish with Analysis explaining how that evidence proves your claim.',
        formulaOrRule: 'Topic Sentence (Claim) -> Specific Evidence -> Reasoning (Analysis)',
        example:
          'Never drop a quotation into a paragraph on its own; always add one or two sentences interpreting why it matters.',
      },
      {
        heading: '3. Addressing Counterarguments',
        explanation:
          'Mentioning an opposing viewpoint shows thoughtful reading. Use respectful transitions such as "While some argue that..." followed by "however, evidence shows...".',
      },
    ],
    relatedQuizId: 'quiz-c9-eng',
  },
  {
    id: 'c9-soc-revolutions-democracy',
    grade: 9,
    subject: 'Social Studies',
    chapterNumber: 4,
    title: 'Modern Revolutions & Democratic Institutions',
    summary:
      'Trace how ideas of liberty and equality reshaped Europe and examine what makes modern elections genuinely democratic.',
    readMinutes: 6,
    keyTakeaways: [
      'The French Revolution (1789) challenged hereditary privilege and proclaimed equal rights for citizens.',
      'Free and fair elections require universal adult suffrage, real political choice, and an independent election body.',
      'Democratic governments remain accountable through regular elections, free press, and judicial review.',
    ],
    sections: [
      {
        heading: '1. Causes and Ideas of the French Revolution (1789)',
        explanation:
          'Heavy taxation on the Third Estate (commoners and peasants), rising bread prices, and Enlightenment ideas about individual liberty sparked the 1789 revolution against absolute monarchy.',
        example:
          'The Declaration of the Rights of Man and of the Citizen stated that people are born free and equal in rights.',
      },
      {
        heading: '2. Core Pillars of Democracy',
        explanation:
          'Holding an election alone does not guarantee democracy. Citizens must have equal voting weight ("one person, one vote"), genuine alternatives on the ballot, and freedom to criticize policies.',
        formulaOrRule: 'Universal Adult Suffrage + Free Choice + Independent Judiciary = Constitutional Democracy',
        example:
          'An independent election commission ensures polling rules apply equally to both the ruling party and opposition candidates.',
      },
      {
        heading: '3. Representative Institutions in Action',
        explanation:
          'Elected parliaments debate public budgets, question cabinet ministers, and pass national laws on behalf of citizens.',
      },
    ],
    relatedQuizId: 'quiz-c9-soc',
  },
  {
    id: 'c9-cs-functions-arrays',
    grade: 9,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Loops, Functions & Lists in Programming',
    summary:
      'Automate repeated tasks with `for` and `while` loops, organize reusable code into functions, and store collections in lists.',
    readMinutes: 6,
    keyTakeaways: [
      'Use `for` loops when the number of repetitions is known, and `while` loops when repeating until a condition changes.',
      'Functions group reusable steps under a name, accepting parameters and returning results with `return`.',
      'Lists store ordered collections indexed starting at 0.',
    ],
    sections: [
      {
        heading: '1. Iteration with `for` and `while` Loops',
        explanation:
          'Loops prevent copying and pasting identical code lines. Always make sure a `while` loop updates its condition variable so it does not run forever.',
        formulaOrRule: 'for i in range(1, 6):   # runs for i = 1, 2, 3, 4, 5',
        example:
          'Summing numbers 1 to 5: `total = 0` followed by `for n in range(1, 6): total += n` produces `15`.',
      },
      {
        heading: '2. Defining Reusable Functions',
        explanation:
          'A function breaks a large program into small, testable building blocks. `return` sends a computed value back to the caller so it can be stored or reused.',
        formulaOrRule: 'def square(n):\n    return n * n',
        example:
          'Calling `area = square(6)` stores `36` inside `area`.',
      },
      {
        heading: '3. Working with Lists and Zero-Based Indexing',
        explanation:
          'Python lists use square brackets and zero-based positions: the first element is at index `0`, and `len(items)` returns the count of elements.',
        example:
          'Given `marks = [82, 91, 76]`, `marks[0]` is `82` and `marks[2]` is `76`.',
      },
    ],
    relatedQuizId: 'quiz-c9-cs',
  },
];

export const CLASS_9_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c9-math',
    grade: 9,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Coordinate Geometry & Linear Graphs',
    description: 'Identify quadrants, axis intercepts, and solutions to two-variable linear equations.',
    estimatedMinutes: 6,
    relatedNoteId: 'c9-math-coordinate',
    questions: [
      {
        id: 'c9m-1',
        prompt: 'In which quadrant does the point (-6, -2) lie?',
        options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
        correctIndex: 2,
        explanation: 'Both x and y are negative (-, -), which places the point in Quadrant III.',
      },
      {
        id: 'c9m-2',
        prompt: 'Where does the point (0, -5) lie?',
        options: ['On the x-axis', 'On the y-axis', 'In Quadrant III', 'At the Origin'],
        correctIndex: 1,
        explanation: 'Any point with x = 0 lies directly on the vertical y-axis.',
      },
      {
        id: 'c9m-3',
        prompt: 'Which ordered pair is a solution of 2x + y = 7?',
        options: ['(1, 4)', '(2, 3)', '(3, 2)', '(4, 1)'],
        correctIndex: 1,
        explanation: 'Substitute (2, 3): 2(2) + 3 = 4 + 3 = 7, which satisfies the equation.',
      },
      {
        id: 'c9m-4',
        prompt: 'What is the x-intercept of the line 3x + 2y = 12?',
        options: ['(4, 0)', '(0, 6)', '(6, 0)', '(0, 4)'],
        correctIndex: 0,
        explanation: 'Set y = 0: 3x = 12 -> x = 4. So the x-intercept is (4, 0).',
      },
      {
        id: 'c9m-5',
        prompt: 'How many solutions does a single linear equation in two variables (ax + by = c) have?',
        options: ['Exactly one', 'Exactly two', 'Infinitely many', 'None'],
        correctIndex: 2,
        explanation: 'Every point along the infinite straight line represents a valid (x, y) solution.',
      },
    ],
  },
  {
    id: 'quiz-c9-sci',
    grade: 9,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Newton’s Laws & Momentum Practice',
    description: 'Apply F = ma, inertia, and momentum conservation to real physics problems.',
    estimatedMinutes: 6,
    relatedNoteId: 'c9-sci-newton-laws',
    questions: [
      {
        id: 'c9s-1',
        prompt: 'What is the net force required to accelerate a 5 kg object at 3 m/s^2?',
        options: ['1.67 N', '8 N', '15 N', '25 N'],
        correctIndex: 2,
        explanation: 'By Newton’s Second Law, F = m × a = 5 kg × 3 m/s^2 = 15 N.',
      },
      {
        id: 'c9s-2',
        prompt: 'Which physical quantity is a direct measure of an object’s inertia?',
        options: ['Velocity', 'Mass', 'Volume', 'Color'],
        correctIndex: 1,
        explanation: 'Greater mass means greater resistance to any change in motion (inertia).',
      },
      {
        id: 'c9s-3',
        prompt: 'What is the momentum of a 10 kg bicycle moving at 4 m/s?',
        options: ['2.5 kg·m/s', '14 kg·m/s', '40 kg·m/s', '160 kg·m/s'],
        correctIndex: 2,
        explanation: 'Momentum p = m × v = 10 × 4 = 40 kg·m/s.',
      },
      {
        id: 'c9s-4',
        prompt: 'Why does a gun recoil backward when a bullet is fired forward?',
        options: [
          'Newton’s First Law of inertia',
          'Newton’s Third Law of equal and opposite forces',
          'Gravitational pull',
          'Air resistance inside the barrel',
        ],
        correctIndex: 1,
        explanation: 'The forward force exerted on the bullet produces an equal and opposite reaction force on the gun.',
      },
      {
        id: 'c9s-5',
        prompt: 'If net external force on a moving spacecraft in deep space is zero, what happens to its velocity?',
        options: [
          'It slows down immediately',
          'It curves downward',
          'It remains constant in speed and direction',
          'It doubles every second',
        ],
        correctIndex: 2,
        explanation: 'According to Newton’s First Law, with zero net force, velocity remains unchanged.',
      },
    ],
  },
  {
    id: 'quiz-c9-eng',
    grade: 9,
    subject: 'English',
    chapterNumber: 3,
    title: 'Analytical & Argumentative Writing Quiz',
    description: 'Evaluate thesis strength, paragraph structure, and counterargument transitions.',
    estimatedMinutes: 5,
    relatedNoteId: 'c9-eng-essay-structure',
    questions: [
      {
        id: 'c9e-1',
        prompt: 'Which statement is the strongest thesis for an argumentative essay?',
        options: [
          'In this essay, I will discuss school uniforms.',
          'School uniforms exist in many countries.',
          'School uniforms reduce social distraction, though optional Friday dress preserves student expression.',
          'Some people like uniforms and some people do not.',
        ],
        correctIndex: 2,
        explanation: 'A strong thesis takes a specific, arguable position supported by clear reasoning.',
      },
      {
        id: 'c9e-2',
        prompt: 'In the CEA paragraph structure, what follows immediately after Evidence?',
        options: ['A new unrelated topic', 'Analysis explaining how the evidence supports your claim', 'The essay title', 'A second thesis'],
        correctIndex: 1,
        explanation: 'Claim -> Evidence -> Analysis ensures every quote or fact is explained clearly.',
      },
      {
        id: 'c9e-3',
        prompt: 'Which transition best introduces a counterargument?',
        options: ['For example,', 'In addition,', 'While some critics contend that,', 'To conclude,'],
        correctIndex: 2,
        explanation: '"While some critics contend that..." signals an opposing viewpoint before you respond to it.',
      },
      {
        id: 'c9e-4',
        prompt: 'Why should you avoid dropping a standalone quotation into a paragraph?',
        options: [
          'Quotes are never allowed in essays',
          'Readers need context and explanation showing how the quote proves your point',
          'Quotations make paragraphs too short',
          'Quotes remove all punctuation',
        ],
        correctIndex: 1,
        explanation: 'Integrating and analyzing quotations connects the evidence directly to your thesis.',
      },
      {
        id: 'c9e-5',
        prompt: 'Where does a thesis statement normally appear in a short analytical essay?',
        options: [
          'At the end of the introduction paragraph',
          'In the middle of the reference list',
          'Only inside the final sentence of the essay',
          'Before the essay title',
        ],
        correctIndex: 0,
        explanation: 'Placing the thesis at the end of the introduction gives readers a clear roadmap for the essay.',
      },
    ],
  },
  {
    id: 'quiz-c9-soc',
    grade: 9,
    subject: 'Social Studies',
    chapterNumber: 4,
    title: 'Revolutions & Democratic Institutions',
    description: 'Check key facts on the 1789 French Revolution, voting equality, and democratic checks.',
    estimatedMinutes: 5,
    relatedNoteId: 'c9-soc-revolutions-democracy',
    questions: [
      {
        id: 'c9so-1',
        prompt: 'In pre-1789 France, which group carried almost the entire tax burden?',
        options: ['First Estate (Clergy)', 'Second Estate (Nobility)', 'Third Estate (Commoners & Peasants)', 'Royal Guard'],
        correctIndex: 2,
        explanation: 'The clergy and nobility held tax exemptions, leaving the Third Estate to pay most taxes.',
      },
      {
        id: 'c9so-2',
        prompt: 'What does "universal adult suffrage" mean?',
        options: [
          'Only property owners may vote',
          'Every adult citizen has the right to vote regardless of wealth or gender',
          'Voting happens once every 20 years',
          'Only elected ministers cast votes',
        ],
        correctIndex: 1,
        explanation: 'Universal adult suffrage grants every adult citizen one equal vote.',
      },
      {
        id: 'c9so-3',
        prompt: 'Which document from 1789 proclaimed that people are born free and equal in rights?',
        options: [
          'The Stamp Act',
          'The Declaration of the Rights of Man and of the Citizen',
          'The Industrial Charter',
          'The Treaty of Westphalia',
        ],
        correctIndex: 1,
        explanation: 'Adopted in August 1789, the Declaration outlined core civil liberties and equality under law.',
      },
      {
        id: 'c9so-4',
        prompt: 'Which condition is essential for an election to be genuinely democratic?',
        options: [
          'Only one political party is allowed to campaign',
          'Voters have a real choice among competing candidates and parties',
          'Results are kept secret from the public',
          'Press criticism is banned during elections',
        ],
        correctIndex: 1,
        explanation: 'Real choice, open campaigning, and fair counting are necessary for democratic elections.',
      },
      {
        id: 'c9so-5',
        prompt: 'How do democratic parliaments keep the executive government accountable?',
        options: [
          'By questioning ministers and approving public budgets',
          'By canceling all local courts',
          'By banning peaceful protests',
          'By ending regular elections',
        ],
        correctIndex: 0,
        explanation: 'Legislators debate policies, review spending, and question officials publicly.',
      },
    ],
  },
  {
    id: 'quiz-c9-cs',
    grade: 9,
    subject: 'Computer Science',
    chapterNumber: 5,
    title: 'Loops, Functions & Lists Quiz',
    description: 'Trace Python loops, function return values, and zero-based list indexing.',
    estimatedMinutes: 6,
    relatedNoteId: 'c9-cs-functions-arrays',
    questions: [
      {
        id: 'c9cs-1',
        prompt: 'Which values does `range(1, 5)` generate in Python?',
        options: ['1, 2, 3, 4, 5', '1, 2, 3, 4', '0, 1, 2, 3, 4', '2, 3, 4, 5'],
        correctIndex: 1,
        explanation: '`range(start, stop)` includes `start` (1) and stops just before `stop` (5), yielding 1, 2, 3, 4.',
      },
      {
        id: 'c9cs-2',
        prompt: 'Given `scores = [72, 85, 90, 64]`, what is `scores[2]`?',
        options: ['72', '85', '90', '64'],
        correctIndex: 2,
        explanation: 'List indexing starts at 0: index 0 is 72, index 1 is 85, and index 2 is 90.',
      },
      {
        id: 'c9cs-3',
        prompt: 'What keyword sends a calculated value back from a function to the code that called it?',
        options: ['print', 'break', 'return', 'def'],
        correctIndex: 2,
        explanation: '`return` exits the function and passes a value back to the caller.',
      },
      {
        id: 'c9cs-4',
        prompt: 'What causes an infinite `while` loop?',
        options: [
          'Using a list inside a loop',
          'Forgetting to update the loop variable so the condition never becomes False',
          'Calling a function twice',
          'Starting index counting at 0',
        ],
        correctIndex: 1,
        explanation: 'If the loop condition stays True forever, the `while` loop never stops.',
      },
      {
        id: 'c9cs-5',
        prompt: 'What does `len([10, 20, 30])` return?',
        options: ['2', '3', '30', '60'],
        correctIndex: 1,
        explanation: '`len()` returns the total number of items in the list, which is 3.',
      },
    ],
  },
];
