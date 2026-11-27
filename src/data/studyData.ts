import type {
  ClassOverview,
  PracticeQuiz,
  StudyNote,
  StudyTip,
  SubjectName,
} from '../types/study';

export const SUBJECTS: SubjectName[] = [
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'Computer Science',
];

export const CLASS_OVERVIEWS: ClassOverview[] = [
  {
    grade: 6,
    title: 'Class 6',
    tagline: 'Building Core Foundations',
    focusSummary:
      'Transition from arithmetic to algebra, understand natural phenomena, and strengthen grammar and world geography.',
    keyMilestones: [
      'Master fractions, decimals, and basic algebraic expressions',
      'Explore plant nutrition, simple circuits, and states of matter',
      'Develop clear paragraph writing and parts of speech fluency',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 7,
    title: 'Class 7',
    tagline: 'Connecting Concepts Across Topics',
    focusSummary:
      'Deepen logical reasoning with linear equations, thermal physics, cellular biology, and medieval history.',
    keyMilestones: [
      'Solve one-variable linear equations and triangle properties',
      'Understand acids, bases, heat transfer, and respiration',
      'Write structured essays and grasp active vs. passive voice',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 8,
    title: 'Class 8',
    tagline: 'Pre-Secondary Mastery',
    focusSummary:
      'Prepare for high-school rigor with exponents, algebraic identities, force and pressure, and modern civic systems.',
    keyMilestones: [
      'Factorize polynomials and compute compound interest',
      'Analyze force, friction, sound waves, and microorganisms',
      'Build algorithmic thinking with flowcharts and basic Python',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 9,
    title: 'Class 9',
    tagline: 'High School Fundamentals',
    focusSummary:
      'Master coordinate geometry, Newton’s laws of motion, atomic structure, and analytical comprehension.',
    keyMilestones: [
      'Prove triangle congruence and graph linear equations in two variables',
      'Apply Newton’s laws, gravitation, and mole concept formulas',
      'Analyze historical revolutions and democratic institutions',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 10,
    title: 'Class 10',
    tagline: 'Board Exam Readiness',
    focusSummary:
      'Consolidate secondary mastery in quadratic equations, trigonometry, chemical reactions, electricity, and structured exam writing.',
    keyMilestones: [
      'Solve quadratic equations, trigonometric ratios, and arithmetic progressions',
      'Balance chemical equations and calculate Ohm’s law circuits',
      'Synthesize persuasive writing, economics, and database fundamentals',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
];

export const STUDY_NOTES: StudyNote[] = [
  // CLASS 6
  {
    id: 'c6-math-fractions',
    grade: 6,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Fractions, Ratios & Decimals',
    summary:
      'Understand how parts of a whole are represented, simplified, compared, and converted between fractions and decimals.',
    readMinutes: 5,
    keyTakeaways: [
      'Equivalent fractions represent the same value when numerator and denominator are multiplied or divided by the same non-zero number.',
      'To add or subtract unlike fractions, first rewrite them with their Least Common Denominator (LCD).',
      'Decimals are fractions whose denominators are powers of 10 (10, 100, 1000).',
    ],
    sections: [
      {
        heading: '1. Simplifying and Comparing Fractions',
        explanation:
          'A fraction p/q is in simplest form when the Greatest Common Factor (GCF) of p and q is 1. To compare two fractions quickly, convert both to a common denominator or cross-multiply.',
        formulaOrRule: 'a/b = (a × k) / (b × k)   for any non-zero integer k',
        example:
          'Simplify 18/24: divide both 18 and 24 by their GCF (6) to get 3/4. Since GCF(3, 4) = 1, 3/4 is in lowest terms.',
      },
      {
        heading: '2. Converting Fractions to Decimals',
        explanation:
          'Multiply the numerator and denominator so the denominator becomes 10, 100, or 1000, or divide the numerator directly by the denominator.',
        formulaOrRule: '3/4 = (3 × 25) / (4 × 25) = 75/100 = 0.75',
        example:
          'Convert 2/5 to a decimal: (2 × 2) / (5 × 2) = 4/10 = 0.4.',
      },
    ],
    relatedQuizId: 'quiz-c6-math',
  },
  {
    id: 'c6-sci-circuits',
    grade: 6,
    subject: 'Science',
    chapterNumber: 2,
    title: 'Electricity & Simple Circuits',
    summary:
      'Learn how electric cells power bulbs through closed paths, and why conductors and insulators behave differently.',
    readMinutes: 5,
    keyTakeaways: [
      'Current flows only when the circuit forms a complete, unbroken closed loop.',
      'An electric cell converts stored chemical energy into electrical energy between positive (+) and negative (-) terminals.',
      'Conductors (copper, aluminum) allow charge flow; insulators (rubber, dry wood) block it.',
    ],
    sections: [
      {
        heading: '1. Components of a Simple Circuit',
        explanation:
          'Every working circuit needs four elements: a power source (cell or battery), conducting wires, a load (such as a bulb), and a switch to open or close the loop safely.',
        formulaOrRule: 'Closed Switch = Complete Path (Bulb Lights) | Open Switch = Broken Path (Bulb Off)',
        example:
          'Inside a flashlight, two cells connect positive-to-negative in series. Pressing the slide switch bridges the metal strip, completing the path to the bulb.',
      },
      {
        heading: '2. Conductors vs. Insulators',
        explanation:
          'Metals contain free-moving electrons that carry current effortlessly. Plastics and rubber hold their electrons tightly, which is why electrical cables are coated in colored PVC insulation.',
        example:
          'Testing a paperclip in a circuit turns the bulb on (conductor), whereas placing a plastic ruler in the gap leaves the bulb dark (insulator).',
      },
    ],
    relatedQuizId: 'quiz-c6-sci',
  },
  {
    id: 'c6-eng-parts-speech',
    grade: 6,
    subject: 'English',
    chapterNumber: 3,
    title: 'Parts of Speech & Sentence Structure',
    summary:
      'Identify the eight building blocks of English sentences and avoid common subject-verb agreement errors.',
    readMinutes: 4,
    keyTakeaways: [
      'Every complete sentence requires a subject (who or what) and a predicate (action or state).',
      'Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Prepositions show relationships of time, place, or direction between nouns.',
    ],
    sections: [
      {
        heading: '1. Core Word Classes',
        explanation:
          'Nouns name people, places, or ideas; pronouns replace nouns; verbs express actions or states of being; adjectives modify nouns; adverbs modify verbs, adjectives, or other adverbs.',
        example:
          'In "The curious student quickly solved the puzzle," "student" is a noun, "curious" is an adjective, "quickly" is an adverb, and "solved" is a verb.',
      },
      {
        heading: '2. Subject-Verb Agreement Rule',
        explanation:
          'Match the verb to the true subject of the sentence rather than a nearby noun inside a prepositional phrase.',
        formulaOrRule: 'Singular Subject + Verb-s (The dog runs) | Plural Subject + Base Verb (The dogs run)',
        example:
          '"The basket of apples is on the table." The true subject is "basket" (singular), not "apples".',
      },
    ],
    relatedQuizId: 'quiz-c6-sci',
  },

  // CLASS 7
  {
    id: 'c7-math-linear-equations',
    grade: 7,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Linear Equations in One Variable',
    summary:
      'Solve algebraic equations systematically using the balance method and translate word problems into equations.',
    readMinutes: 6,
    keyTakeaways: [
      'An equation remains balanced when you add, subtract, multiply, or divide both sides by the same non-zero number.',
      'Transposing a term from one side to the other reverses its sign (+ becomes -, × becomes ÷).',
      'Always substitute your answer back into the original equation to verify it.',
    ],
    sections: [
      {
        heading: '1. The Balance Method & Transposition',
        explanation:
          'Isolate the variable on the Left-Hand Side (LHS) by undoing operations in reverse order: undo addition/subtraction first, then multiplication/division.',
        formulaOrRule: 'ax + b = c   =>   ax = c - b   =>   x = (c - b) / a',
        example:
          'Solve 3x - 7 = 14: Add 7 to both sides -> 3x = 21. Divide by 3 -> x = 7. Check: 3(7) - 7 = 21 - 7 = 14.',
      },
      {
        heading: '2. Solving Word Problems',
        explanation:
          'Assign a letter such as x to the unknown quantity, write each phrase as a mathematical expression, and equate both sides.',
        example:
          '"Twice a number increased by 5 equals 19." Let the number be n: 2n + 5 = 19 -> 2n = 14 -> n = 7.',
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
      'Explore sour and bitter everyday substances, litmus indicators, the pH scale, and neutralization reactions.',
    readMinutes: 5,
    keyTakeaways: [
      'Acids turn blue litmus paper red and have a pH below 7.',
      'Bases turn red litmus paper blue, feel soapy, and have a pH above 7.',
      'Mixing an acid and a base produces salt, water, and heat in a neutralization reaction.',
    ],
    sections: [
      {
        heading: '1. Natural and Synthetic Indicators',
        explanation:
          'Indicators change color to reveal whether a solution is acidic or basic. Common indicators include litmus (from lichens), turmeric paste, and phenolphthalein.',
        formulaOrRule: 'Acid: Blue Litmus -> Red | Base: Red Litmus -> Blue | Neutral: pH = 7',
        example:
          'Lemon juice (citric acid) turns blue litmus red. Baking soda solution (sodium bicarbonate) turns red litmus blue.',
      },
      {
        heading: '2. Neutralization in Daily Life',
        explanation:
          'When excess stomach acid causes indigestion, taking milk of magnesia (magnesium hydroxide, a mild base) neutralizes the acid and relieves discomfort.',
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
      'See how computers store text, numbers, and images using only 0s and 1s.',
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
          'Multiply each bit by its corresponding power of 2 and sum the results.',
        formulaOrRule: '(b3 b2 b1 b0)_2 = b3×8 + b2×4 + b1×2 + b0×1',
        example:
          'Convert 1011_2 to decimal: (1×8) + (0×4) + (1×2) + (1×1) = 8 + 0 + 2 + 1 = 11.',
      },
      {
        heading: '2. Converting Decimal to Binary',
        explanation:
          'Repeatedly divide the decimal number by 2 and record the remainders from bottom to top.',
        example:
          'Convert 13 to binary: 13 ÷ 2 = 6 R1, 6 ÷ 2 = 3 R0, 3 ÷ 2 = 1 R1, 1 ÷ 2 = 0 R1. Reading remainders bottom-up gives 1101_2.',
      },
    ],
    relatedQuizId: 'quiz-c7-math',
  },

  // CLASS 8
  {
    id: 'c8-math-identities',
    grade: 8,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Algebraic Identities & Factorization',
    summary:
      'Use standard algebraic identities to expand binomials rapidly and factor quadratic expressions.',
    readMinutes: 6,
    keyTakeaways: [
      'An identity holds true for every possible value of its variables.',
      'Difference of squares factors cleanly into conjugate binomials: (a + b)(a - b).',
      'Always factor out the Greatest Common Factor before applying an identity.',
    ],
    sections: [
      {
        heading: '1. The Four Essential Identities',
        explanation:
          'Memorizing these four patterns saves calculation time in algebra, geometry, and mental arithmetic.',
        formulaOrRule: '(a + b)^2 = a^2 + 2ab + b^2  |  (a - b)^2 = a^2 - 2ab + b^2  |  a^2 - b^2 = (a + b)(a - b)',
        example:
          'Compute 103^2 mentally: (100 + 3)^2 = 100^2 + 2(100)(3) + 3^2 = 10000 + 600 + 9 = 10609.',
      },
      {
        heading: '2. Factoring Using Difference of Squares',
        explanation:
          'Whenever an expression is written as one perfect square minus another perfect square, split it into sum times difference.',
        example:
          'Factor 49x^2 - 16y^2: Rewrite as (7x)^2 - (4y)^2 = (7x + 4y)(7x - 4y).',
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
      'Analyze how pushes and pulls change motion, why area affects pressure, and how atmospheric pressure acts around us.',
    readMinutes: 6,
    keyTakeaways: [
      'Force can change an object’s speed, direction, or shape, and is measured in Newtons (N).',
      'Pressure increases when force increases or contact area decreases.',
      'Friction opposes relative motion between surfaces and depends on surface roughness.',
    ],
    sections: [
      {
        heading: '1. Relationship Between Force, Area & Pressure',
        explanation:
          'Concentrating the same force on a smaller area creates much higher pressure. That is why sharp knives cut easily and wide backpack straps feel more comfortable on your shoulders.',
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
      'Separation of powers divides authority across Legislature, Executive, and Judiciary.',
      'Fundamental rights guarantee equality, freedom of expression, and protection under law.',
      'An independent judiciary ensures laws align with constitutional principles.',
    ],
    sections: [
      {
        heading: '1. Three Branches of Government',
        explanation:
          'Preventing power concentration is the core goal of constitutional design. The Legislature makes laws, the Executive implements them, and the Judiciary interprets them and resolves disputes.',
        example:
          'If an administrative order violates a constitutional guarantee of equality, courts have the authority to review and strike it down.',
      },
      {
        heading: '2. Rule of Law',
        explanation:
          'Every citizen and every public official is accountable under the same legal system, with no arbitrary exceptions.',
      },
    ],
    relatedQuizId: 'quiz-c8-sci',
  },

  // CLASS 9
  {
    id: 'c9-math-coordinate',
    grade: 9,
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Coordinate Geometry & Linear Graphs',
    summary:
      'Plot points on the Cartesian plane, identify quadrants, and graph linear equations in two variables.',
    readMinutes: 6,
    keyTakeaways: [
      'A point is written as an ordered pair (x, y), where x is the abscissa and y is the ordinate.',
      'Every point on the x-axis has y = 0; every point on the y-axis has x = 0.',
      'A linear equation ax + by + c = 0 always graphs as a straight line.',
    ],
    sections: [
      {
        heading: '1. Quadrants of the Cartesian Plane',
        explanation:
          'Two perpendicular axes intersect at the Origin (0, 0), dividing the plane into four quadrants measured counter-clockwise.',
        formulaOrRule: 'Q1: (+, +)  |  Q2: (-, +)  |  Q3: (-, -)  |  Q4: (+, -)',
        example:
          'The point (-4, 5) has a negative x-coordinate and positive y-coordinate, so it lies in Quadrant II.',
      },
      {
        heading: '2. Graphing ax + by = c',
        explanation:
          'Find two or three easy coordinate pairs (such as the x-intercept where y = 0 and y-intercept where x = 0), plot them, and draw a straight line through them.',
        example:
          'For 2x + y = 6: when x = 0, y = 6 -> (0, 6). When y = 0, x = 3 -> (3, 0). Joining (0, 6) and (3, 0) yields the complete line.',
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
      'Master inertia, F = ma, conservation of momentum, and action-reaction pairs in physics.',
    readMinutes: 7,
    keyTakeaways: [
      'First Law (Inertia): An object keeps its velocity unless acted on by an unbalanced external force.',
      'Second Law: Net force equals mass multiplied by acceleration (F = ma).',
      'Third Law: Every action force has an equal and opposite reaction force acting on two different bodies.',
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
      'Build thesis-driven essays with clear topic sentences, textual evidence, and formal transitions.',
    readMinutes: 5,
    keyTakeaways: [
      'A strong thesis statement makes a specific, arguable claim rather than stating a plain fact.',
      'Each body paragraph should follow Claim -> Evidence -> Analysis.',
      'Acknowledge counterarguments fairly before explaining why your position holds.',
    ],
    sections: [
      {
        heading: '1. Writing a Sharp Thesis',
        explanation:
          'Avoid vague openers like "In this essay I will write about." State your central argument directly along with the main reasoning.',
        example:
          'Weak: "Homework is good and bad." Strong: "Focused 30-minute practice tasks improve retention, whereas repetitive worksheets increase burnout without raising mastery."',
      },
      {
        heading: '2. Evidence & Analysis',
        explanation:
          'Never drop a quote without explaining it. Connect every piece of evidence directly back to your thesis claim.',
      },
    ],
    relatedQuizId: 'quiz-c9-math',
  },

  // CLASS 10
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
      'The discriminant D = b^2 - 4ac reveals whether roots are real and distinct, equal, or non-real.',
      'Sum of roots = -b/a and product of roots = c/a.',
    ],
    sections: [
      {
        heading: '1. The Quadratic Formula',
        explanation:
          'When middle-term splitting is awkward or irrational, the quadratic formula solves any quadratic equation reliably.',
        formulaOrRule: 'x = (-b ± sqrt(b^2 - 4ac)) / (2a)',
        example:
          'Solve x^2 - 5x + 6 = 0: a = 1, b = -5, c = 6. D = 25 - 24 = 1. x = (5 ± 1)/2 -> x = 3 or x = 2.',
      },
      {
        heading: '2. Nature of Roots via Discriminant',
        explanation:
          'Check D = b^2 - 4ac before solving to know how many real solutions exist.',
        formulaOrRule: 'D > 0: 2 distinct real roots  |  D = 0: 2 equal real roots  |  D < 0: No real roots',
        example:
          'For 2x^2 + 4x + 2 = 0, D = 4^2 - 4(2)(2) = 16 - 16 = 0, so it has equal real roots at x = -1.',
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
      'Calculate voltage, current, series/parallel resistance, and electrical energy consumption for board exams.',
    readMinutes: 7,
    keyTakeaways: [
      'At constant temperature, current through a conductor is directly proportional to potential difference (V = IR).',
      'In series, total resistance adds directly (R = R1 + R2); in parallel, reciprocals add (1/R = 1/R1 + 1/R2).',
      'Commercial electrical energy is billed in kilowatt-hours (1 kWh = 3.6 × 10^6 Joules).',
    ],
    sections: [
      {
        heading: '1. Ohm’s Law & Equivalent Resistance',
        explanation:
          'Series circuits share the same current across every resistor, whereas parallel circuits share the same voltage across every branch.',
        formulaOrRule: 'V = I × R   |   Series: R_eq = R1 + R2   |   Parallel: 1/R_eq = 1/R1 + 1/R2',
        example:
          'Two 6 Ω resistors in parallel give 1/R_eq = 1/6 + 1/6 = 2/6 -> R_eq = 3 Ω. Across a 12 V battery, I = 12 / 3 = 4 A.',
      },
      {
        heading: '2. Electric Power & Heating Effect',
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
      'Relate right-triangle angles to side ratios (sin, cos, tan) and apply fundamental trigonometric identities.',
    readMinutes: 6,
    keyTakeaways: [
      'sin θ = Opposite / Hypotenuse, cos θ = Adjacent / Hypotenuse, tan θ = Opposite / Adjacent.',
      'Standard angles (0°, 30°, 45°, 60°, 90°) appear frequently in height-and-distance word problems.',
      'The Pythagorean identity sin^2 θ + cos^2 θ = 1 holds for all angles θ.',
    ],
    sections: [
      {
        heading: '1. Core Trigonometric Ratios',
        explanation:
          'Always identify the Opposite and Adjacent sides relative to the specific acute angle θ you are measuring, while the Hypotenuse always faces the 90° angle.',
        formulaOrRule: 'sin^2(θ) + cos^2(θ) = 1   |   tan(θ) = sin(θ) / cos(θ)',
        example:
          'In a 3-4-5 right triangle, if Opposite = 3 and Hypotenuse = 5, then sin θ = 3/5 = 0.6 and cos θ = 4/5 = 0.8.',
      },
      {
        heading: '2. Heights and Distances Tip',
        explanation:
          'Sketch the triangle cleanly first, label the angle of elevation from the horizontal ground upward, and choose the ratio linking the known side to the unknown side.',
      },
    ],
    relatedQuizId: 'quiz-c10-math',
  },
];

export const PRACTICE_QUIZZES: PracticeQuiz[] = [
  {
    id: 'quiz-c6-math',
    grade: 6,
    subject: 'Mathematics',
    title: 'Fractions, Ratios & Decimals Check',
    description: 'Practice simplifying fractions, comparing ratios, and converting to decimals.',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'c6m-1',
        prompt: 'What is 18/24 written in simplest form?',
        options: ['2/3', '3/4', '4/6', '6/8'],
        correctIndex: 1,
        explanation: 'Divide both numerator and denominator by their GCF (6): 18 ÷ 6 = 3 and 24 ÷ 6 = 4, giving 3/4.',
      },
      {
        id: 'c6m-2',
        prompt: 'Convert the fraction 3/5 into a decimal.',
        options: ['0.35', '0.5', '0.6', '0.75'],
        correctIndex: 2,
        explanation: 'Multiply numerator and denominator by 2 to get 6/10, which equals 0.6.',
      },
      {
        id: 'c6m-3',
        prompt: 'What is 1/4 + 1/2?',
        options: ['2/6', '3/4', '1/6', '2/4'],
        correctIndex: 1,
        explanation: 'Rewrite 1/2 as 2/4 so the denominators match. Then 1/4 + 2/4 = 3/4.',
      },
      {
        id: 'c6m-4',
        prompt: 'A class has 12 boys and 18 girls. What is the ratio of boys to girls in simplest form?',
        options: ['2 : 3', '3 : 2', '4 : 6', '6 : 9'],
        correctIndex: 0,
        explanation: 'Divide both 12 and 18 by 6 to get the simplest ratio 2 : 3.',
      },
      {
        id: 'c6m-5',
        prompt: 'Which decimal is the largest?',
        options: ['0.409', '0.49', '0.094', '0.45'],
        correctIndex: 1,
        explanation: 'Comparing tenths and hundredths: 0.490 > 0.450 > 0.409 > 0.094.',
      },
    ],
  },
  {
    id: 'quiz-c6-sci',
    grade: 6,
    subject: 'Science',
    title: 'Circuits, Conductors & Matter Quiz',
    description: 'Test your understanding of electric cells, closed circuits, and everyday materials.',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'c6s-1',
        prompt: 'Why does a bulb fail to light when a switch in the circuit is open?',
        options: [
          'The battery loses all its chemicals instantly',
          'The circuit path is broken so current cannot flow',
          'The bulb filament becomes an insulator',
          'Electricity only flows backward',
        ],
        correctIndex: 1,
        explanation: 'Electric current needs a continuous closed loop. An open switch leaves an air gap that breaks the path.',
      },
      {
        id: 'c6s-2',
        prompt: 'Which of the following is a good electrical conductor?',
        options: ['Dry wood', 'Plastic ruler', 'Copper wire', 'Rubber eraser'],
        correctIndex: 2,
        explanation: 'Copper is a metal with free electrons that conduct electricity easily; the others are insulators.',
      },
      {
        id: 'c6s-3',
        prompt: 'How many terminals does a standard dry electric cell have?',
        options: ['One', 'Two', 'Three', 'Four'],
        correctIndex: 1,
        explanation: 'Every electric cell has two terminals: a positive (+) metal cap and a negative (-) flat base.',
      },
      {
        id: 'c6s-4',
        prompt: 'Why are electrical wires covered with plastic or rubber?',
        options: [
          'To make wires heavier',
          'To increase electric current',
          'To insulate users from electric shock',
          'To stop light from escaping',
        ],
        correctIndex: 2,
        explanation: 'Plastic and rubber are insulators that keep current inside the metal conductor and protect people.',
      },
      {
        id: 'c6s-5',
        prompt: 'Which component in a circuit converts electrical energy into light?',
        options: ['Switch', 'Connecting wire', 'Electric bulb', 'Plastic casing'],
        correctIndex: 2,
        explanation: 'The electric bulb acts as the load, converting electrical energy into light and heat.',
      },
    ],
  },
  {
    id: 'quiz-c7-math',
    grade: 7,
    subject: 'Mathematics',
    title: 'Linear Equations & Binary Basics',
    description: 'Solve one-variable linear equations and test binary-to-decimal conversions.',
    estimatedMinutes: 5,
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
        prompt: 'What is the decimal value of the binary number 1010?',
        options: ['8', '10', '12', '14'],
        correctIndex: 1,
        explanation: '1010_2 = (1 × 8) + (0 × 4) + (1 × 2) + (0 × 1) = 8 + 2 = 10.',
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
        prompt: 'How many bits make one byte?',
        options: ['4', '8', '16', '32'],
        correctIndex: 1,
        explanation: 'One byte consists of 8 binary digits (bits).',
      },
    ],
  },
  {
    id: 'quiz-c7-sci',
    grade: 7,
    subject: 'Science',
    title: 'Acids, Bases & Indicators',
    description: 'Check your knowledge of litmus tests, pH levels, and neutralization reactions.',
    estimatedMinutes: 5,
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
    id: 'quiz-c8-math',
    grade: 8,
    subject: 'Mathematics',
    title: 'Algebraic Identities & Factoring',
    description: 'Apply binomial square identities and difference of squares cleanly.',
    estimatedMinutes: 6,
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
    title: 'Force, Pressure & Governance Review',
    description: 'Calculate pressure in Pascals, analyze friction, and check civic fundamentals.',
    estimatedMinutes: 6,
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
        prompt: 'Which branch of government interprets laws and checks whether actions align with the constitution?',
        options: ['Legislature', 'Executive', 'Judiciary', 'Treasury'],
        correctIndex: 2,
        explanation: 'The Judiciary interprets laws and resolves constitutional disputes independently.',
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
    id: 'quiz-c9-math',
    grade: 9,
    subject: 'Mathematics',
    title: 'Coordinate Geometry & Linear Graphs',
    description: 'Identify quadrants, intercepts, and solutions to two-variable linear equations.',
    estimatedMinutes: 6,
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
    title: 'Newton’s Laws & Momentum Practice',
    description: 'Apply F = ma, inertia, and momentum conservation to real physics problems.',
    estimatedMinutes: 6,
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
    id: 'quiz-c10-math',
    grade: 10,
    subject: 'Mathematics',
    title: 'Quadratics & Trigonometry Exam Drill',
    description: 'Solve discriminants, quadratic roots, and core trigonometric identities.',
    estimatedMinutes: 7,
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
        prompt: 'What is the exact value of sin^2(35°) + cos^2(35°)?',
        options: ['0', '0.5', '1', '2'],
        correctIndex: 2,
        explanation: 'By the Pythagorean identity, sin^2(θ) + cos^2(θ) = 1 for any angle θ.',
      },
      {
        id: 'c10m-4',
        prompt: 'In a right triangle, if Opposite = 6 and Adjacent = 8, what is sin θ?',
        options: ['3/4', '3/5', '4/5', '4/3'],
        correctIndex: 1,
        explanation: 'Hypotenuse = sqrt(6^2 + 8^2) = 10. Therefore sin θ = Opposite / Hypotenuse = 6/10 = 3/5.',
      },
      {
        id: 'c10m-5',
        prompt: 'If the discriminant b^2 - 4ac is negative, how many real roots does the quadratic equation have?',
        options: ['None (0 real roots)', '1 real root', '2 real roots', 'Infinitely many'],
        correctIndex: 0,
        explanation: 'Taking the square root of a negative discriminant produces no real-number solutions.',
      },
    ],
  },
  {
    id: 'quiz-c10-sci',
    grade: 10,
    subject: 'Science',
    title: 'Ohm’s Law & Circuits Board Practice',
    description: 'Master voltage, current, series/parallel resistors, and power equations.',
    estimatedMinutes: 7,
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
];

export const STUDY_TIPS: StudyTip[] = [
  {
    id: 'active-recall',
    number: '01',
    title: 'Use Active Recall Instead of Passive Rereading',
    category: 'Memory Retention',
    summary:
      'Closing your notebook and trying to explain a concept from memory strengthens neural pathways far faster than highlighting lines repeatedly.',
    actionSteps: [
      'Read one section of your subject notes, then look away for 60 seconds.',
      'Write down every formula or definition you remember on a blank sheet.',
      'Re-open the notes only to fill in what you missed in blue ink.',
    ],
  },
  {
    id: 'spaced-repetition',
    number: '02',
    title: 'Review Topics on a 1–3–7 Day Schedule',
    category: 'Long-Term Mastery',
    summary:
      'Reviewing a chapter briefly right before you forget it prevents last-minute exam cramming and cuts total study stress.',
    actionSteps: [
      'Day 1: Read the chapter summary and work through 2 example problems.',
      'Day 3: Take the 5-question practice quiz without checking your notes.',
      'Day 7: Re-solve only the questions you missed on Day 3.',
    ],
  },
  {
    id: 'pomodoro-focus',
    number: '03',
    title: 'Work in Focused 25-Minute Study Blocks',
    category: 'Focus & Time Management',
    summary:
      'Short, distraction-free sprints protect concentration and leave your mind fresh enough to solve tricky math and science problems.',
    actionSteps: [
      'Silence phone notifications and pick one specific chapter goal.',
      'Set the timer for 25 minutes and work solely on that task.',
      'Take a 5-minute stretch and water break before starting the next block.',
    ],
  },
  {
    id: 'mistake-notebook',
    number: '04',
    title: 'Keep a Dedicated Mistake Log',
    category: 'Exam Readiness',
    summary:
      'Most lost exam marks come from repeating the same sign error, unit omission, or misread question stem. Tracking mistakes eliminates them.',
    actionSteps: [
      'After every practice quiz, copy missed problems into a dedicated notebook page.',
      'Write one clear sentence explaining why the mistake happened.',
      'Review your mistake log for 10 minutes the evening before any test.',
    ],
  },
  {
    id: 'teach-it-simple',
    number: '05',
    title: 'Explain Concepts in Plain Language',
    category: 'Deep Understanding',
    summary:
      'If you can explain Newton’s Second Law or a linear equation simply to a younger sibling, you truly understand it.',
    actionSteps: [
      'Avoid memorizing textbook definitions word-for-word without meaning.',
      'Draw a quick labeled sketch next to science and geometry notes.',
      'State why each step in a formula works before moving on.',
    ],
  },
  {
    id: 'sleep-hydration',
    number: '06',
    title: 'Protect Sleep Before Tests',
    category: 'Brain Performance',
    summary:
      'Your brain consolidates new formulas and vocabulary during deep sleep. Staying up past midnight reduces problem-solving accuracy the next morning.',
    actionSteps: [
      'Stop intense new material 45 minutes before bedtime.',
      'Pack your pens, geometry box, and water bottle the night before.',
      'Aim for 8 hours of steady sleep ahead of major school assessments.',
    ],
  },
];
