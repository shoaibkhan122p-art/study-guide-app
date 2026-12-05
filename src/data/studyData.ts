import type {
  ClassOverview,
  PracticeQuiz,
  StudyNote,
  StudyTip,
  SubjectName,
} from '../types/study';
import { CLASS_6_NOTES, CLASS_6_QUIZZES } from './class6Data';
import { CLASS_7_NOTES, CLASS_7_QUIZZES } from './class7Data';
import { CLASS_8_NOTES, CLASS_8_QUIZZES } from './class8Data';
import { CLASS_9_NOTES, CLASS_9_QUIZZES } from './class9Data';
import { CLASS_10_NOTES, CLASS_10_QUIZZES } from './class10Data';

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
      'Transition from arithmetic to ratios and decimals, understand simple circuits, strengthen parts of speech, explore maps and early civilizations, and learn computer fundamentals.',
    keyMilestones: [
      'Master fractions, ratios, and decimal conversions',
      'Explore simple circuits, conductors, and insulators',
      'Build grammar fluency, map reading, and basic digital file skills',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 7,
    title: 'Class 7',
    tagline: 'Connecting Concepts Across Topics',
    focusSummary:
      'Deepen logical reasoning with linear equations, acids and neutralization, binary numbers, verb voices, and atmospheric weather systems.',
    keyMilestones: [
      'Solve one-variable linear equations and word problems',
      'Understand acids, bases, indicators, and neutralization',
      'Convert binary numbers, use active/passive voice, and compare weather vs. climate',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 8,
    title: 'Class 8',
    tagline: 'Pre-Secondary Mastery',
    focusSummary:
      'Prepare for high-school rigor with algebraic identities, force and pressure, constitutional governance, clauses and reported speech, and Python flowcharts.',
    keyMilestones: [
      'Expand and factorize polynomials using standard identities',
      'Analyze force, friction, and fluid pressure calculations',
      'Apply conditional grammar, constitutional separation of powers, and Python branching',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 9,
    title: 'Class 9',
    tagline: 'High School Fundamentals',
    focusSummary:
      'Master coordinate geometry, Newton’s laws of motion, analytical essay structure, modern democratic revolutions, and loops and functions in code.',
    keyMilestones: [
      'Plot Cartesian coordinates and graph two-variable linear equations',
      'Apply Newton’s three laws of motion and momentum conservation',
      'Write thesis-driven essays, analyze democracy, and build Python functions and lists',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
  {
    grade: 10,
    title: 'Class 10',
    tagline: 'Board Exam Readiness',
    focusSummary:
      'Consolidate secondary mastery in quadratic equations, trigonometry, Ohm’s law circuits, formal writing, economic sectors, and relational SQL databases.',
    keyMilestones: [
      'Solve quadratic equations, discriminants, and trigonometric ratios',
      'Calculate Ohm’s law circuits, equivalent resistance, and electric power',
      'Master formal letter editing, economic development, and SQL queries',
    ],
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'],
  },
];

export const STUDY_NOTES: StudyNote[] = [
  ...CLASS_6_NOTES,
  ...CLASS_7_NOTES,
  ...CLASS_8_NOTES,
  ...CLASS_9_NOTES,
  ...CLASS_10_NOTES,
];

export const PRACTICE_QUIZZES: PracticeQuiz[] = [
  ...CLASS_6_QUIZZES,
  ...CLASS_7_QUIZZES,
  ...CLASS_8_QUIZZES,
  ...CLASS_9_QUIZZES,
  ...CLASS_10_QUIZZES,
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
