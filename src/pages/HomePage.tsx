import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Lightbulb } from 'lucide-react';
import heroStudyDeskImg from '../assets/images/hero_study_desk_1795661771797.jpg';
import { ResilientImage } from '../components/ResilientImage';
import { CLASS_OVERVIEWS, PRACTICE_QUIZZES, STUDY_NOTES, STUDY_TIPS } from '../data/studyData';
import type { ClassGrade, PageRoute } from '../types/study';

interface HomePageProps {
  completedNoteIds: string[];
  onNavigate: (page: PageRoute) => void;
  onSelectClass: (grade: ClassGrade) => void;
  onOpenNote: (noteId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

export function HomePage({
  completedNoteIds,
  onNavigate,
  onSelectClass,
  onOpenNote,
  onOpenQuiz,
}: HomePageProps) {
  const featuredNotes = [
    STUDY_NOTES.find((n) => n.id === 'c6-math-fractions')!,
    STUDY_NOTES.find((n) => n.id === 'c8-sci-force-pressure')!,
    STUDY_NOTES.find((n) => n.id === 'c10-math-quadratic')!,
  ];

  const featuredQuizzes = [
    PRACTICE_QUIZZES.find((q) => q.id === 'quiz-c7-math')!,
    PRACTICE_QUIZZES.find((q) => q.id === 'quiz-c9-sci')!,
    PRACTICE_QUIZZES.find((q) => q.id === 'quiz-c10-sci')!,
  ];

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                Classes 6 to 10 &middot; Structured Study Portal
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
                Clear notes and daily practice for every school topic.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Study Guide organizes essential Mathematics, Science, English, Social Studies, and Computer Science chapters from Class 6 through Class 10 into readable notes and instant quizzes.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Browse Subject Notes</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('quizzes')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Take a Practice Quiz</span>
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 tabular-nums">
                <span>5 Grade Levels (6–10)</span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span>{STUDY_NOTES.length} Chapter Notes</span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span>{PRACTICE_QUIZZES.length} Interactive Quizzes</span>
                {completedNoteIds.length > 0 && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">/</span>
                    <span className="text-blue-700 font-medium">
                      {completedNoteIds.length} Completed by You
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] lg:aspect-auto">
                <ResilientImage
                  src={heroStudyDeskImg}
                  alt="Clean study desk with open mathematics notebook, blue fountain pen, geometry compass, and hardcover textbooks"
                  className="w-full h-full object-cover"
                  fallbackTitle="Organized Study Desk"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class 6 to 10 Quick Access Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Choose Your Class
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Jump directly to grade-specific chapters, formulas, and practice sets.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('classes')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 self-start sm:self-auto min-h-[44px] cursor-pointer"
          >
            <span>Compare all classes</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CLASS_OVERVIEWS.map((cls) => {
            const notesCount = STUDY_NOTES.filter((n) => n.grade === cls.grade).length;
            const quizzesCount = PRACTICE_QUIZZES.filter((q) => q.grade === cls.grade).length;
            return (
              <button
                key={cls.grade}
                type="button"
                onClick={() => onSelectClass(cls.grade)}
                className="group text-left bg-white hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 rounded-xl p-5 transition-colors flex flex-col justify-between min-h-[164px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div>
                  <p className="text-xs font-medium text-blue-700 tabular-nums">
                    Grade {cls.grade}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1 group-hover:text-blue-800 transition-colors">
                    {cls.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-snug">
                    {cls.tagline}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>
                    {notesCount} Notes &middot; {quizzesCount} Quizzes
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-blue-700 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Subject Notes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Featured Subject Notes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Concise explanations with key formulas and worked step-by-step examples.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 self-start sm:self-auto min-h-[44px] cursor-pointer"
          >
            <span>View all notes</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNotes.map((note) => {
            const isCompleted = completedNoteIds.includes(note.id);
            return (
              <article
                key={note.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span>
                      Class {note.grade} &middot; {note.subject} &middot; {note.readMinutes} min read
                    </span>
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-3 leading-snug">
                    {note.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenNote(note.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[44px] cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Read Chapter Notes</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Practice Quizzes & Study Tips Split */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Practice Quizzes Panel */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Practice Quizzes
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Test comprehension with instant answer explanations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap min-h-[44px] inline-flex items-center cursor-pointer"
              >
                All Quizzes
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {featuredQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500 tabular-nums">
                      Class {quiz.grade} &middot; {quiz.subject} &middot; {quiz.questions.length} Questions
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900 mt-1">
                      {quiz.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuiz(quiz.id)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Start Quiz</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Study Tips Highlight */}
          <div className="lg:col-span-5 bg-blue-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-blue-200">
                Better Study Habits
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold mt-2 text-balance">
                Learn faster with active recall and short focus blocks.
              </h2>
              <div className="mt-6 space-y-4">
                {STUDY_TIPS.slice(0, 3).map((tip) => (
                  <div key={tip.id} className="border-t border-blue-800/80 pt-3">
                    <p className="text-xs text-blue-300 tabular-nums">
                      {tip.number}. {tip.category}
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">{tip.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('study-tips')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-blue-950 bg-white hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>Explore Study Tips &amp; Timer</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
