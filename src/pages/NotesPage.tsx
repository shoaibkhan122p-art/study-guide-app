import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Search,
  X,
} from 'lucide-react';
import { STUDY_NOTES, SUBJECTS } from '../data/studyData';
import type { ClassGrade, SubjectName } from '../types/study';

interface NotesPageProps {
  activeNoteId: string | null;
  completedNoteIds: string[];
  onSelectNote: (noteId: string | null) => void;
  onToggleComplete: (noteId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

const GRADES: ('all' | ClassGrade)[] = ['all', 6, 7, 8, 9, 10];

export function NotesPage({
  activeNoteId,
  completedNoteIds,
  onSelectNote,
  onToggleComplete,
  onOpenQuiz,
}: NotesPageProps) {
  const [gradeFilter, setGradeFilter] = useState<'all' | ClassGrade>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectName>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeNote = useMemo(
    () => STUDY_NOTES.find((n) => n.id === activeNoteId) ?? null,
    [activeNoteId]
  );

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDY_NOTES.filter((note) => {
      if (gradeFilter !== 'all' && note.grade !== gradeFilter) return false;
      if (subjectFilter !== 'all' && note.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.subject.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.grade - b.grade || a.chapterNumber - b.chapterNumber);
  }, [gradeFilter, subjectFilter, searchQuery]);

  if (activeNote) {
    const isCompleted = completedNoteIds.includes(activeNote.id);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => onSelectNote(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[44px] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Subject Notes</span>
        </button>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <header className="border-b border-slate-200 pb-6">
            <p className="text-sm text-slate-500 tabular-nums">
              Class {activeNote.grade} &middot; {activeNote.subject} &middot; Chapter{' '}
              {activeNote.chapterNumber} &middot; {activeNote.readMinutes} min read
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-2 tracking-tight text-balance">
              {activeNote.title}
            </h1>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              {activeNote.summary}
            </p>
          </header>

          {/* Key Takeaways Box (no thick border-l-4, clean all-around hairline border) */}
          <section className="bg-blue-50/70 border border-blue-200 rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-blue-950 mb-3">
              Key Takeaways
            </h2>
            <ul className="space-y-2">
              {activeNote.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                  <CheckCircle2
                    className="w-4 h-4 text-blue-700 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Detailed Sections */}
          <div className="space-y-8">
            {activeNote.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{section.explanation}</p>

                {section.formulaOrRule && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-mono text-sm text-blue-950 overflow-x-auto">
                    {section.formulaOrRule}
                  </div>
                )}

                {section.example && (
                  <div className="bg-white border border-slate-200 rounded-lg px-4 py-3.5 text-sm text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">Worked Example: </span>
                    {section.example}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Chapter Actions */}
          <footer className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleComplete(activeNote.id)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-blue-50 text-blue-800 border-blue-300'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-blue-300 hover:text-blue-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{isCompleted ? 'Completed' : 'Mark Chapter Complete'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQuiz(activeNote.relatedQuizId)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Practice Quiz on This Topic</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </footer>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-blue-700">Subject Notes Library</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-1 text-balance">
            Organized Notes for Class 6 to 10
          </h1>
          <p className="text-base text-slate-600 mt-2 max-w-2xl">
            Filter by class grade or subject to review key formulas, definitions, and worked examples.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapters or topics..."
            aria-label="Search study notes"
            className="w-full min-h-[44px] pl-10 pr-9 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">Class:</span>
          {GRADES.map((grade) => {
            const active = gradeFilter === grade;
            return (
              <button
                key={String(grade)}
                type="button"
                onClick={() => setGradeFilter(grade)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {grade === 'all' ? 'All Classes' : `Class ${grade}`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="text-xs font-semibold text-slate-500 mr-1">Subject:</span>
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
      </div>

      {/* Results */}
      {filteredNotes.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No matching notes found
          </p>
          <p className="text-sm text-slate-600 mt-1">
            Try clearing your search or selecting a different class or subject filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setGradeFilter('all');
              setSubjectFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 min-h-[44px] text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => {
            const isCompleted = completedNoteIds.includes(note.id);
            return (
              <article
                key={note.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span>
                      Class {note.grade} &middot; {note.subject} &middot; Ch. {note.chapterNumber} &middot; {note.readMinutes} min
                    </span>
                    {isCompleted && (
                      <span className="text-blue-700 font-medium inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 mt-3 leading-snug">
                    {note.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{note.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectNote(note.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[44px] cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Open Notes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuiz(note.relatedQuizId)}
                    className="text-xs font-medium text-slate-500 hover:text-blue-700 min-h-[44px] px-2 cursor-pointer"
                  >
                    Quiz
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
