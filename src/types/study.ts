export type ClassGrade = 6 | 7 | 8 | 9 | 10;

export type SubjectName =
  | 'Mathematics'
  | 'Science'
  | 'English'
  | 'Social Studies'
  | 'Computer Science';

export type PageRoute =
  | 'home'
  | 'classes'
  | 'notes'
  | 'quizzes'
  | 'study-tips'
  | 'about'
  | 'contact'
  | 'privacy';

export interface ClassOverview {
  grade: ClassGrade;
  title: string;
  tagline: string;
  focusSummary: string;
  keyMilestones: string[];
  subjects: SubjectName[];
}

export interface NoteSection {
  heading: string;
  explanation: string;
  formulaOrRule?: string;
  example?: string;
}

export interface StudyNote {
  id: string;
  grade: ClassGrade;
  subject: SubjectName;
  chapterNumber: number;
  title: string;
  summary: string;
  readMinutes: number;
  keyTakeaways: string[];
  sections: NoteSection[];
  relatedQuizId: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeQuiz {
  id: string;
  grade: ClassGrade;
  subject: SubjectName;
  chapterNumber: number;
  title: string;
  description: string;
  estimatedMinutes: number;
  relatedNoteId?: string;
  questions: QuizQuestion[];
}

export interface StudyTip {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  actionSteps: string[];
}
