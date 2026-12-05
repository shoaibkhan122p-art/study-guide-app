import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { CLASS_OVERVIEWS, PRACTICE_QUIZZES, STUDY_NOTES, SUBJECTS } from '../data/studyData';
import type { ClassGrade, SubjectName } from '../types/study';

interface ClassesPageProps {
  selectedGrade: ClassGrade;
  completedNoteIds: string[];
  onSelectGrade: (grade: ClassGrade) => void;
  onOpenNote: (noteId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

export function ClassesPage({
  selectedGrade,
  completedNoteIds,
  onSelectGrade,
  onOpenNote,
  onOpenQuiz,
}: ClassesPageProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectName>('all');

  const currentClass = CLASS_OVERVIEWS.find((c) => c.grade === selectedGrade) ?? CLASS_OVERVIEWS[0];

  const classNotes = useMemo(() => {
    return STUDY_NOTES.filter(
      (n) =>
        n.grade === selectedGrade &&
        (subjectFilter === 'all' || n.subject === subjectFilter)
    ).sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [selectedGrade, subjectFilter]);

  const classQuizzes = useMemo(() => {
    return PRACTICE_QUIZZES.filter(
      (q) =>
        q.grade === selectedGrade &&
        (subjectFilter === 'all' || q.subject === subjectFilter)
    ).sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [selectedGrade, subjectFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      {/* Header & Class 6-10 Segmented Switcher */}
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-blue-700">Classes 6 to 10</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-1 text-balance">
            Curriculum Sections by Grade
          </h1>
          <p className="text-base text-slate-600 mt-2 max-w-2xl">
            Select your class level and subject to view learning milestones, chapter notes, and practice quizzes tailored to your syllabus.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select class grade"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl"
        >
          {CLASS_OVERVIEWS.map((cls) => {
            const active = cls.grade === selectedGrade;
            return (
              <button
                key={cls.grade}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectGrade(cls.grade)}
                className={`px-4 py-2 min-h-[44px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                }`}
              >
                {cls.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Class Overview */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-blue-700 tabular-nums">
              Grade {currentClass.grade} Overview &middot; {currentClass.subjects.length} Core Subjects
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {currentClass.title}: {currentClass.tagline}
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              {currentClass.focusSummary}
            </p>
            <div className="mt-5 pt-5 border-t border-slate-100 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">Subjects Covered: </span>
              <span>{currentClass.subjects.join(' · ')}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-blue-50/70 border border-blue-100 rounded-xl p-5">
            <h3 className="font-display text-sm font-semibold text-blue-950 mb-3">
              Key Learning Milestones
            </h3>
            <ul className="space-y-2.5">
              {currentClass.keyMilestones.map((milestone, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{milestone}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Subject Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-1">Filter by Subject:</span>
        <button
          type="button"
          onClick={() => setSubjectFilter('all')}
          className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            subjectFilter === 'all'
              ? 'bg-blue-700 text-white'
              : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
          }`}
        >
          All Subjects
        </button>
        {SUBJECTS.map((subj) => {
          const active = subjectFilter === subj;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => setSubjectFilter(subj)}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {subj}
            </button>
          );
        })}
      </div>

      {/* Notes & Quizzes for Selected Class */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-7 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            {currentClass.title} Subject Notes ({classNotes.length})
          </h3>
          <div className="space-y-4">
            {classNotes.map((note) => {
              const done = completedNoteIds.includes(note.id);
              return (
                <article
                  key={note.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span>
                        Chapter {note.chapterNumber} &middot; {note.subject} &middot; {note.readMinutes} min read
                      </span>
                      {done && (
                        <span className="text-blue-700 font-medium inline-flex items-center gap-1">
                          &middot; Completed
                        </span>
                      )}
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-900 mt-1">
                      {note.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{note.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenNote(note.id)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Read Note</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            {currentClass.title} Practice Quizzes ({classQuizzes.length})
          </h3>
          <div className="space-y-4">
            {classQuizzes.map((quiz) => (
              <article
                key={quiz.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
              >
                <div>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Chapter {quiz.chapterNumber} &middot; {quiz.subject} &middot; {quiz.questions.length} Questions &middot; {quiz.estimatedMinutes} min
                  </p>
                  <h4 className="font-display text-lg font-bold text-slate-900 mt-1">
                    {quiz.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{quiz.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuiz(quiz.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Start Quiz</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
