import type { PracticeQuiz, StudyNote } from '../types/study';

export const CLASS_10_NOTES: StudyNote[] = [
  {
    id: 'c10-math-quadratic',
    grade: 10,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Quadratic Equations & Discriminant',
    summary:
      'Solve second-degree equations by factoring and the quadratic formula, and classify roots using the discriminant.',
    readMinutes: 7,
    keyTakeaways: [
      'Standard form of a quadratic equation is ax^2 + bx + c = 0 where a ≠ 0.',
      'The discriminant D = b^2 - 4ac determines whether roots are real and distinct, equal, or non-real.',
      'Sum of roots equals -b/a and product of roots equals c/a.',
    ],
    sections: [
      {
        heading: '1. Factoring and the Quadratic Formula',
        explanation:
          'When middle-term splitting is awkward or irrational, the quadratic formula solves any quadratic equation reliably.',
        formulaOrRule: 'x = (-b ± sqrt(b^2 - 4ac)) / (2a)',
        example:
          'Solve x^2 - 5x + 6 = 0: a = 1, b = -5, c = 6. D = 25 - 24 = 1. x = (5 ± 1)/2 -> x = 3 or x = 2.',
      },
      {
        heading: '2. Nature of Roots via Discriminant',
        explanation:
          'Check D = b^2 - 4ac before solving to know immediately how many real solutions exist.',
        formulaOrRule: 'D > 0: 2 distinct real roots  |  D = 0: 2 equal real roots  |  D < 0: No real roots',
        example:
          'For 2x^2 + 4x + 2 = 0, D = 4^2 - 4(2)(2) = 16 - 16 = 0, so it has equal real roots at x = -1.',
      },
      {
        heading: '3. Sum and Product of Roots',
        explanation:
          'Without even solving for α and β individually, you can check their sum and product directly from coefficients a, b, and c.',
        formulaOrRule: 'α + β = -b / a   |   α × β = c / a',
        example:
          'For x^2 - 7x + 12 = 0, sum of roots = 7 and product = 12 (which matches roots 3 and 4).',
      },
    ],
    relatedQuizId: 'quiz-c10-math',
  },
  {
    id: 'c10-sci-electricity',
    grade: 10,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Ohm’s Law, Resistance & Electric Power',
    summary:
      'Calculate voltage, current, series/parallel resistance, and electrical energy consumption for secondary exams.',
    readMinutes: 7,
    keyTakeaways: [
      'At constant temperature, current through a metallic conductor is proportional to potential difference (V = IR).',
      'In series, total resistance adds directly (R = R1 + R2); in parallel, reciprocals add (1/R = 1/R1 + 1/R2).',
      'Commercial electrical energy is billed in kilowatt-hours (1 kWh = 3.6 × 10^6 Joules).',
    ],
    sections: [
      {
        heading: '1. Ohm’s Law & Equivalent Resistance',
        explanation:
          'Series circuits carry the same current through every resistor, whereas parallel circuits apply the same voltage across every branch.',
        formulaOrRule: 'V = I × R   |   Series: R_eq = R1 + R2   |   Parallel: 1/R_eq = 1/R1 + 1/R2',
        example:
          'Two 6 Ω resistors in parallel give 1/R_eq = 1/6 + 1/6 = 2/6 -> R_eq = 3 Ω. Across a 12 V battery, I = 12 / 3 = 4 A.',
      },
      {
        heading: '2. Factors Affecting Conductor Resistance',
        explanation:
          'Resistance rises with conductor length (L) and drops when cross-sectional area (A) increases, depending on the material’s resistivity (ρ).',
        formulaOrRule: 'R = ρ × (L / A)   [Unit of ρ: Ω·m]',
        example:
          'Doubling a wire’s length doubles its resistance, while doubling its cross-sectional area halves its resistance.',
      },
      {
        heading: '3. Electric Power & Heating Effect',
        explanation:
          'Power measures the rate at which electrical energy converts into heat, light, or mechanical work.',
        formulaOrRule: 'P = V × I = I^2 × R = V^2 / R   [Unit: Watt (W)]',
        example:
          'A 1000 W iron operating for 2 hours consumes 1 kW × 2 h = 2 kWh (2 units of electricity).',
      },
    ],
    relatedQuizId: 'quiz-c10-sci',
  },
  {
    id: 'c10-math-trigonometry',
    grade: 10,
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Introduction to Trigonometry',
    summary:
      'Relate right-triangle angles to side ratios (sin, cos, tan), memorize standard angle values, and apply Pythagorean identities.',
    readMinutes: 6,
    keyTakeaways: [
      'sin θ = Opposite / Hypotenuse, cos θ = Adjacent / Hypotenuse, tan θ = Opposite / Adjacent.',
      'Standard angles (0°, 30°, 45°, 60°, 90°) appear frequently in height-and-distance word problems.',
      'The Pythagorean identity sin^2 θ + cos^2 θ = 1 holds for every angle θ.',
    ],
    sections: [
      {
        heading: '1. Core Trigonometric Ratios',
        explanation:
          'Always identify the Opposite and Adjacent sides relative to the specific acute angle θ you are measuring; the Hypotenuse always faces the 90° angle.',
        formulaOrRule: 'sin^2(θ) + cos^2(θ) = 1   |   tan(θ) = sin(θ) / cos(θ)',
        example:
          'In a 3-4-5 right triangle, if Opposite = 3 and Hypotenuse = 5, then sin θ = 3/5 = 0.6 and cos θ = 4/5 = 0.8.',
      },
      {
        heading: '2. Standard Angle Values Table',
        explanation:
          'Knowing exact ratios for 30°, 45°, and 60° lets you solve geometry problems without a calculator.',
        formulaOrRule: 'sin 30° = 1/2  |  sin 45° = 1/sqrt(2)  |  sin 60° = sqrt(3)/2  |  tan 45° = 1',
        example:
          'Since tan 45° = 1, a tower whose shadow equals its height has the sun at an elevation angle of 45°.',
      },
      {
        heading: '3. Heights and Distances Strategy',
        explanation:
          'Draw a clean right-triangle diagram first, mark the angle of elevation upward from the horizontal ground, and pick the ratio linking the known side to the unknown side.',
      },
    ],
    relatedQuizId: 'quiz-c10-math-trig',
  },
  {
    id: 'c10-eng-formal-writing',
    grade: 10,
    subject: 'English',
    chapterNumber: 4,
    title: 'Formal Letters, Synthesis & Editing',
    summary:
      'Write concise formal letters, synthesize factual paragraphs cleanly, and spot grammar, tense, and modifier errors in editing passages.',
    readMinutes: 5,
    keyTakeaways: [
      'Formal letters keep a polite, objective tone and state the purpose clearly in the opening sentence.',
      'Editing passages test verb agreement, preposition accuracy, article usage, and consistent tense.',
      'Summary and synthesis tasks combine main ideas in your own words without copying full sentences.',
    ],
    sections: [
      {
        heading: '1. Structure of a Formal Letter',
        explanation:
          'Include sender details, date, recipient title, a short subject line, formal salutation, three focused body paragraphs (purpose, details, requested action), and a formal sign-off.',
        formulaOrRule: 'Opening (Purpose) -> Middle (Facts / Details) -> Closing (Clear Action Request)',
        example:
          'Subject: Request to Extend School Library Evening Hours. State the benefit to Class 10 exam preparation in two clear sentences.',
      },
      {
        heading: '2. Common Error-Spotting Rules',
        explanation:
          'When proofreading exam passages, check singular/plural verb agreement with collective nouns, paired conjunctions ("neither...nor", "not only...but also"), and dangling modifiers.',
        example:
          'Incorrect: "Neither the teacher nor the students was late." Correct: "Neither the teacher nor the students were late." (verb agrees with closer subject "students").',
      },
      {
        heading: '3. Concise Synthesis & Paragraph Cohesion',
        explanation:
          'Replace wordy phrases ("due to the fact that" -> "because") and use clear linking words ("therefore", "consequently", "meanwhile") to keep writing tight.',
      },
    ],
    relatedQuizId: 'quiz-c10-eng',
  },
  {
    id: 'c10-soc-economics-development',
    grade: 10,
    subject: 'Social Studies',
    chapterNumber: 5,
    title: 'Economic Sectors, Money & Sustainable Growth',
    summary:
      'Classify primary, secondary, and tertiary economic activities, understand formal credit, and compare development indicators.',
    readMinutes: 6,
    keyTakeaways: [
      'Economies comprise Primary (natural resources), Secondary (manufacturing), and Tertiary (services) sectors.',
      'Development depends on education, healthcare, and clean environment—not income alone.',
      'Formal credit (banks, cooperatives) offers regulated interest rates compared with informal moneylenders.',
    ],
    sections: [
      {
        heading: '1. The Three Economic Sectors',
        explanation:
          'Primary activities extract raw goods directly from nature (farming, fishing, mining). Secondary activities process raw materials into finished products (steel mills, bakeries). Tertiary activities provide services (teaching, banking, transport).',
        formulaOrRule: 'Primary (Raw Materials) -> Secondary (Manufacturing) -> Tertiary (Services)',
        example:
          'Growing cotton is Primary, weaving cotton into cloth is Secondary, and shipping or selling the shirts is Tertiary.',
      },
      {
        heading: '2. Measuring Development Beyond Income',
        explanation:
          'Average per-capita income hides inequality and ignores health or schooling. Indicators like literacy rate, life expectancy, and infant survival reveal true well-being.',
        example:
          'Two regions with identical average income can offer very different quality of life if only one invests in clean drinking water and public schools.',
      },
      {
        heading: '3. Money, Banking & Sustainable Use',
        explanation:
          'Bank deposits allow people to pay digitally or by check without carrying cash while earning interest. Sustainable development ensures today’s growth does not exhaust groundwater, forests, or fossil fuels for future generations.',
      },
    ],
    relatedQuizId: 'quiz-c10-soc',
  },
  {
    id: 'c10-cs-databases-sql',
    grade: 10,
    subject: 'Computer Science',
    chapterNumber: 6,
    title: 'Relational Databases & SQL Queries',
    summary:
      'Organize structured data into tables with primary keys and write core SQL SELECT, WHERE, and ORDER BY queries.',
    readMinutes: 6,
    keyTakeaways: [
      'A relational database organizes records into tables made of rows (records/tuples) and columns (attributes/fields).',
      'A Primary Key uniquely identifies every row in a table and cannot be NULL or duplicated.',
      'SQL `SELECT ... FROM ... WHERE ... ORDER BY` retrieves, filters, and sorts data cleanly.',
    ],
    sections: [
      {
        heading: '1. Tables, Primary Keys & Foreign Keys',
        explanation:
          'Each table stores one entity type (such as `Students` or `Quizzes`). A Primary Key (like `student_id`) prevents duplicate records, while a Foreign Key links rows between two related tables.',
        formulaOrRule: 'Row = Record (Tuple)  |  Column = Field (Attribute)  |  Primary Key = Unique + Not Null',
        example:
          'In a `Students` table, `roll_number` works well as a Primary Key, whereas `first_name` does not because two students can share a name.',
      },
      {
        heading: '2. Filtering Data with SELECT and WHERE',
        explanation:
          'Use `SELECT` to pick which columns to display, `FROM` to name the table, and `WHERE` to filter matching rows.',
        formulaOrRule: 'SELECT name, marks FROM Students WHERE grade = 10 AND marks >= 80;',
        example:
          'Using `SELECT *` returns all columns, while listing column names returns only what you need.',
      },
      {
        heading: '3. Sorting and Counting Results',
        explanation:
          'Add `ORDER BY column DESC` to sort highest to lowest (`ASC` for lowest to highest), and use aggregate functions like `COUNT(*)` or `AVG(marks)` to summarize records.',
        example:
          '`SELECT name, marks FROM Students ORDER BY marks DESC;` lists top scorers first.',
      },
    ],
    relatedQuizId: 'quiz-c10-cs',
  },
];

export const CLASS_10_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c10-math',
    grade: 10,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Quadratic Equations & Discriminant Drill',
    description: 'Solve discriminants, quadratic roots, and sum/product relationships.',
    estimatedMinutes: 7,
    relatedNoteId: 'c10-math-quadratic',
    questions: [
      {
        id: 'c10m-1',
        prompt: 'What is the discriminant of x^2 - 6x + 9 = 0?',
        options: ['-36', '0', '9', '72'],
        correctIndex: 1,
        explanation: 'D = b^2 - 4ac = (-6)^2 - 4(1)(9) = 36 - 36 = 0, meaning two equal real roots.',
      },
      {
        id: 'c10m-2',
        prompt: 'What are the roots of x^2 - 7x + 12 = 0?',
        options: ['x = 2, 6', 'x = 3, 4', 'x = -3, -4', 'x = 1, 12'],
        correctIndex: 1,
        explanation: 'Factor as (x - 3)(x - 4) = 0, giving x = 3 and x = 4.',
      },
      {
        id: 'c10m-3',
        prompt: 'If the discriminant b^2 - 4ac is negative, how many real roots does the quadratic equation have?',
        options: ['None (0 real roots)', '1 real root', '2 real roots', 'Infinitely many'],
        correctIndex: 0,
        explanation: 'Taking the square root of a negative discriminant produces no real-number solutions.',
      },
      {
        id: 'c10m-4',
        prompt: 'For 2x^2 - 8x + 5 = 0, what is the sum of its two roots?',
        options: ['-4', '4', '5/2', '-5/2'],
        correctIndex: 1,
        explanation: 'Sum of roots = -b / a = -(-8) / 2 = 4.',
      },
      {
        id: 'c10m-5',
        prompt: 'What is the product of the roots of 3x^2 + 5x - 12 = 0?',
        options: ['-4', '4', '-5/3', '12'],
        correctIndex: 0,
        explanation: 'Product of roots = c / a = -12 / 3 = -4.',
      },
    ],
  },
  {
    id: 'quiz-c10-sci',
    grade: 10,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Ohm’s Law & Circuits Board Practice',
    description: 'Master voltage, current, series/parallel resistors, and power equations.',
    estimatedMinutes: 7,
    relatedNoteId: 'c10-sci-electricity',
    questions: [
      {
        id: 'c10s-1',
        prompt: 'A 12 V battery drives a 4 Ω resistor. What current flows through the resistor?',
        options: ['0.33 A', '3 A', '8 A', '48 A'],
        correctIndex: 1,
        explanation: 'Using Ohm’s Law I = V / R = 12 V / 4 Ω = 3 A.',
      },
      {
        id: 'c10s-2',
        prompt: 'Three resistors of 2 Ω, 3 Ω, and 5 Ω are connected in series. What is their total resistance?',
        options: ['1.0 Ω', '5 Ω', '10 Ω', '30 Ω'],
        correctIndex: 2,
        explanation: 'In series, resistances add directly: R_total = 2 + 3 + 5 = 10 Ω.',
      },
      {
        id: 'c10s-3',
        prompt: 'Two 8 Ω resistors are connected in parallel. What is their equivalent resistance?',
        options: ['2 Ω', '4 Ω', '8 Ω', '16 Ω'],
        correctIndex: 1,
        explanation: '1/R_eq = 1/8 + 1/8 = 2/8 = 1/4, so R_eq = 4 Ω.',
      },
      {
        id: 'c10s-4',
        prompt: 'An electric kettle draws 5 A from a 220 V supply. What is its power rating?',
        options: ['44 W', '225 W', '1100 W', '5500 W'],
        correctIndex: 2,
        explanation: 'Power P = V × I = 220 V × 5 A = 1100 W.',
      },
      {
        id: 'c10s-5',
        prompt: 'Why are household appliances wired in parallel rather than in series?',
        options: [
          'So each appliance receives full supply voltage and works independently',
          'So turning off one light turns off the whole house',
          'To increase total circuit resistance',
          'To double the electricity bill',
        ],
        correctIndex: 0,
        explanation: 'Parallel wiring gives every appliance the same supply voltage and independent switch control.',
      },
    ],
  },
  {
    id: 'quiz-c10-math-trig',
    grade: 10,
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Trigonometry Ratios & Identities',
    description: 'Practice sin, cos, tan values, right-triangle side ratios, and Pythagorean identities.',
    estimatedMinutes: 6,
    relatedNoteId: 'c10-math-trigonometry',
    questions: [
      {
        id: 'c10t-1',
        prompt: 'What is the exact value of sin^2(35°) + cos^2(35°)?',
        options: ['0', '0.5', '1', '2'],
        correctIndex: 2,
        explanation: 'By the Pythagorean identity, sin^2(θ) + cos^2(θ) = 1 for any angle θ.',
      },
      {
        id: 'c10t-2',
        prompt: 'In a right triangle, if Opposite = 6 and Adjacent = 8, what is sin θ?',
        options: ['3/4', '3/5', '4/5', '4/3'],
        correctIndex: 1,
        explanation: 'Hypotenuse = sqrt(6^2 + 8^2) = 10. Therefore sin θ = Opposite / Hypotenuse = 6/10 = 3/5.',
      },
      {
        id: 'c10t-3',
        prompt: 'What is the exact value of tan 45°?',
        options: ['0', '1/2', '1', 'sqrt(3)'],
        correctIndex: 2,
        explanation: 'At 45°, Opposite and Adjacent sides are equal, so tan 45° = 1.',
      },
      {
        id: 'c10t-4',
        prompt: 'If sin 30° = 1/2, what is the value of cos 60°?',
        options: ['1/2', 'sqrt(3)/2', '1', '0'],
        correctIndex: 0,
        explanation: 'For complementary angles, cos(90° - θ) = sin θ, so cos 60° = sin 30° = 1/2.',
      },
      {
        id: 'c10t-5',
        prompt: 'A 10 m pole casts a 10 m shadow on flat ground. What is the sun’s angle of elevation?',
        options: ['30°', '45°', '60°', '90°'],
        correctIndex: 1,
        explanation: 'tan θ = Height / Shadow = 10 / 10 = 1, so θ = 45°.',
      },
    ],
  },
  {
    id: 'quiz-c10-eng',
    grade: 10,
    subject: 'English',
    chapterNumber: 4,
    title: 'Formal Writing & Error-Spotting Quiz',
    description: 'Check formal letter conventions, subject-verb agreement, and concise editing.',
    estimatedMinutes: 5,
    relatedNoteId: 'c10-eng-formal-writing',
    questions: [
      {
        id: 'c10e-1',
        prompt: 'Choose the grammatically correct sentence:',
        options: [
          'Neither the coach nor the players was ready.',
          'Neither the coach nor the players were ready.',
          'Neither the coach or the players were ready.',
          'Neither the coach nor the players is ready.',
        ],
        correctIndex: 1,
        explanation: 'With "neither...nor", the verb agrees with the closer subject ("players" -> plural "were").',
      },
      {
        id: 'c10e-2',
        prompt: 'Which opening fits a formal letter to a school principal best?',
        options: [
          'Hey, I really need something urgent.',
          'I am writing to request extended evening hours for the school library.',
          'Guess what happened in class today!',
          'You should open the library longer right now.',
        ],
        correctIndex: 1,
        explanation: 'Formal letters open politely and state the purpose directly in the first sentence.',
      },
      {
        id: 'c10e-3',
        prompt: 'Which option replaces "due to the fact that" most concisely?',
        options: ['because', 'in spite of', 'nevertheless', 'whereas'],
        correctIndex: 0,
        explanation: '"Because" communicates the exact same cause clearly in one word.',
      },
      {
        id: 'c10e-4',
        prompt: 'Identify the error: "Each of the five chapters include a short quiz."',
        options: ['"five" should be "fifth"', '"include" should be "includes"', '"short" should be "shortly"', 'No error'],
        correctIndex: 1,
        explanation: '"Each" is singular, so it requires the singular verb "includes".',
      },
      {
        id: 'c10e-5',
        prompt: 'What is the purpose of a subject line in a formal letter?',
        options: [
          'To state the main topic in one brief line before the salutation/body',
          'To list the writer’s hobbies',
          'To replace the closing signature',
          'To add informal greetings',
        ],
        correctIndex: 0,
        explanation: 'A crisp subject line tells the reader immediately what the letter concerns.',
      },
    ],
  },
  {
    id: 'quiz-c10-soc',
    grade: 10,
    subject: 'Social Studies',
    chapterNumber: 5,
    title: 'Economic Sectors & Development Quiz',
    description: 'Classify primary/secondary/tertiary sectors and evaluate development indicators.',
    estimatedMinutes: 5,
    relatedNoteId: 'c10-soc-economics-development',
    questions: [
      {
        id: 'c10so-1',
        prompt: 'Baking wheat flour into bread inside a factory belongs to which economic sector?',
        options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Informal credit sector'],
        correctIndex: 1,
        explanation: 'Manufacturing raw agricultural inputs into finished products is part of the Secondary sector.',
      },
      {
        id: 'c10so-2',
        prompt: 'Which activity is an example of the Tertiary (service) sector?',
        options: ['Dairy farming', 'Iron ore mining', 'Banking and transport', 'Textile spinning'],
        correctIndex: 2,
        explanation: 'Banking, healthcare, teaching, and transport provide services rather than physical goods.',
      },
      {
        id: 'c10so-3',
        prompt: 'Why is per-capita income alone insufficient to measure a country’s development?',
        options: [
          'It ignores education, healthcare, and income distribution',
          'Money cannot buy food or shelter',
          'Banks do not track currencies',
          'Only agricultural output matters',
        ],
        correctIndex: 0,
        explanation: 'True development includes health, schooling, equality, and environmental sustainability.',
      },
      {
        id: 'c10so-4',
        prompt: 'What is an advantage of borrowing from a formal bank instead of an unregulated moneylender?',
        options: [
          'Higher interest rates with no paperwork',
          'Regulated, transparent interest rates and legal protection',
          'Loans never need to be repaid',
          'Immediate seizure of crops without notice',
        ],
        correctIndex: 1,
        explanation: 'Formal lenders follow government regulations, preventing exploitative interest rates.',
      },
      {
        id: 'c10so-5',
        prompt: 'What does sustainable development mean?',
        options: [
          'Using up all groundwater today for faster industrial profit',
          'Meeting present needs without exhausting resources for future generations',
          'Stopping all manufacturing permanently',
          'Ignoring renewable energy',
        ],
        correctIndex: 1,
        explanation: 'Sustainable development balances economic progress with long-term resource conservation.',
      },
    ],
  },
  {
    id: 'quiz-c10-cs',
    grade: 10,
    subject: 'Computer Science',
    chapterNumber: 6,
    title: 'Relational Databases & SQL Queries',
    description: 'Check your knowledge of Primary Keys, SQL filtering, and sorting commands.',
    estimatedMinutes: 6,
    relatedNoteId: 'c10-cs-databases-sql',
    questions: [
      {
        id: 'c10cs-1',
        prompt: 'What is the main requirement for a column chosen as a table’s Primary Key?',
        options: [
          'It must contain duplicate values',
          'Every value must be unique and cannot be NULL',
          'It must store long paragraphs of text',
          'It can only hold negative numbers',
        ],
        correctIndex: 1,
        explanation: 'A Primary Key uniquely identifies each record and must never be NULL or repeated.',
      },
      {
        id: 'c10cs-2',
        prompt: 'Which SQL clause filters rows based on a condition?',
        options: ['ORDER BY', 'FROM', 'WHERE', 'GROUP'],
        correctIndex: 2,
        explanation: 'The `WHERE` clause filters rows that satisfy the specified condition.',
      },
      {
        id: 'c10cs-3',
        prompt: 'Which SQL keyword sorts query results from highest value to lowest?',
        options: ['ASC', 'DESC', 'TOP', 'LIMIT'],
        correctIndex: 1,
        explanation: '`ORDER BY column DESC` sorts results in descending order (highest to lowest).',
      },
      {
        id: 'c10cs-4',
        prompt: 'In a relational table, what does each row represent?',
        options: ['A single record (tuple)', 'A column data type', 'A database password', 'An HTML tag'],
        correctIndex: 0,
        explanation: 'Rows represent individual records (tuples), while columns represent fields (attributes).',
      },
      {
        id: 'c10cs-5',
        prompt: 'Which SQL function returns the total number of matching rows?',
        options: ['SUM(*)', 'TOTAL(*)', 'COUNT(*)', 'LEN(*)'],
        correctIndex: 2,
        explanation: '`COUNT(*)` counts all rows returned by a query.',
      },
    ],
  },
];
