import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PRACTICE_QUIZZES, SUBJECTS } from '../data/studyData';
import type { ClassGrade, SubjectName } from '../types/study';

interface QuizzesPageProps {
  activeQuizId: string | null;
  quizBestScores: Record<string, number>;
  onSelectQuiz: (quizId: string | null) => void;
  onSaveScore: (quizId: string, scorePercent: number) => void;
  onOpenNote?: (noteId: string) => void;
}

const GRADES: ('all' | ClassGrade)[] = ['all', 6, 7, 8, 9, 10];

export function QuizzesPage({
  activeQuizId,
  quizBestScores,
  onSelectQuiz,
  onSaveScore,
  onOpenNote,
}: QuizzesPageProps) {
  const [gradeFilter, setGradeFilter] = useState<'all' | ClassGrade>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectName>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeQuiz = useMemo(
    () => PRACTICE_QUIZZES.find((q) => q.id === activeQuizId) ?? null,
    [activeQuizId]
  );

  const filteredQuizzes = useMemo(() => {
    return PRACTICE_QUIZZES.filter((q) => {
      if (gradeFilter !== 'all' && q.grade !== gradeFilter) return false;
      if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false;
      return true;
    }).sort((a, b) => a.grade - b.grade || a.chapterNumber - b.chapterNumber);
  }, [gradeFilter, subjectFilter]);

  const startQuiz = (quizId: string) => {
    setCurrentIndex(0);
    setAnswers({});
    setCheckedQuestions({});
    setSubmitted(false);
    onSelectQuiz(quizId);
  };

  const resetCurrentQuiz = () => {
    setCurrentIndex(0);
    setAnswers({});
    setCheckedQuestions({});
    setSubmitted(false);
  };

  if (activeQuiz) {
    const questions = activeQuiz.questions;
    const currentQ = questions[currentIndex];
    const selectedOption = answers[currentQ.id];
    const isChecked = Boolean(checkedQuestions[currentQ.id]);

    const correctCount = questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const scorePercent = Math.round((correctCount / questions.length) * 100);

    const handleFinish = () => {
      setSubmitted(true);
      onSaveScore(activeQuiz.id, scorePercent);
    };

    if (submitted) {
      return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
          <button
            type="button"
            onClick={() => onSelectQuiz(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Quizzes</span>
          </button>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-sm font-medium text-blue-700 tabular-nums">
              Class {activeQuiz.grade} &middot; {activeQuiz.subject} &middot; Chapter {activeQuiz.chapterNumber}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {activeQuiz.title}
            </h1>

            <div className="my-6 inline-flex flex-col items-center justify-center bg-blue-50 border border-blue-200 rounded-2xl px-8 py-5">
              <span className="font-display text-4xl font-bold text-blue-800 tabular-nums">
                {scorePercent}%
              </span>
              <span className="text-sm text-slate-700 mt-1 tabular-nums">
                {correctCount} of {questions.length} answers correct
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
              {scorePercent >= 80
                ? 'Strong grasp of this topic. Review any explanations below or try the next class quiz.'
                : 'Good effort. Read the explanations for missed items below and retry to lock in the concepts.'}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetCurrentQuiz}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retry Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectQuiz(null)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
              >
                <span>Choose Another Quiz</span>
              </button>
              {activeQuiz.relatedNoteId && onOpenNote && (
                <button
                  type="button"
                  onClick={() => onOpenNote(activeQuiz.relatedNoteId!)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Review Chapter Notes</span>
                </button>
              )}
            </div>
          </section>

          {/* Answer Review List */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Detailed Answer Review
            </h2>
            {questions.map((q, idx) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display font-semibold text-slate-900 text-base">
                      <span className="tabular-nums text-slate-500 mr-2">{idx + 1}.</span>
                      {q.prompt}
                    </p>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>

                  <div className="text-sm space-y-1">
                    <p className="text-slate-600">
                      <span className="font-medium text-slate-800">Your answer: </span>
                      {chosen !== undefined ? q.options[chosen] : 'Not answered'}
                    </p>
                    {!isCorrect && (
                      <p className="text-blue-800">
                        <span className="font-medium">Correct answer: </span>
                        {q.options[q.correctIndex]}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                    <span className="font-semibold text-slate-900">Explanation: </span>
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </section>
        </div>
      );
    }

    const isLastQuestion = currentIndex === questions.length - 1;
    const isCorrectCurrent = selectedOption === currentQ.correctIndex;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => onSelectQuiz(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 min-h-[44px] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Exit Quiz</span>
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Quiz Progress Header */}
          <div>
            <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 tabular-nums">
              <span>
                Class {activeQuiz.grade} &middot; {activeQuiz.subject} &middot; Chapter {activeQuiz.chapterNumber}
              </span>
              <span className="font-semibold text-blue-800">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {activeQuiz.title}
            </h1>
            <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-transform duration-200"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Prompt & Options */}
          <div className="space-y-4">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="space-y-2.5" role="radiogroup" aria-label={currentQ.prompt}>
              {currentQ.options.map((option, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isRightOption = optIdx === currentQ.correctIndex;

                let optionStyle =
                  'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';

                if (isChecked) {
                  if (isRightOption) {
                    optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isRightOption) {
                    optionStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                  } else {
                    optionStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-blue-50 border-blue-600 text-blue-950';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isChecked}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                    }
                    className={`w-full text-left px-4 py-3.5 min-h-[48px] rounded-xl border text-sm sm:text-base font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md border border-current/30 flex items-center justify-center text-xs font-mono tabular-nums shrink-0">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{option}</span>
                    </span>
                    {isChecked && isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Correct</span>
                      </span>
                    )}
                    {isChecked && isSelected && !isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instant Explanation Banner once checked */}
          {isChecked && (
            <div
              className={`rounded-xl border p-4 text-sm ${
                isCorrectCurrent
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/70 border-rose-200 text-rose-950'
              }`}
            >
              <p className="font-semibold flex items-center gap-2">
                {isCorrectCurrent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>Correct Answer</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-700" aria-hidden="true" />
                    <span>Incorrect — Review Explanation</span>
                  </>
                )}
              </p>
              <p className="mt-1.5 text-slate-700 leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {/* Controls */}
          <div className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {!isChecked && (
                <button
                  type="button"
                  disabled={selectedOption === undefined}
                  onClick={() =>
                    setCheckedQuestions((prev) => ({ ...prev, [currentQ.id]: true }))
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Check Answer</span>
                </button>
              )}

              {!isLastQuestion ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => i + 1)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Finish &amp; View Score</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div>
        <p className="text-sm font-medium text-blue-700">Practice Quizzes</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-1 text-balance">
          Test What You Learned
        </h1>
        <p className="text-base text-slate-600 mt-2 max-w-2xl">
          Interactive 5-question quizzes for Class 6 to 10 with instant answer checks and step-by-step explanations.
        </p>
      </div>

      {/* Class & Subject Filters */}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.map((quiz) => {
          const bestScore = quizBestScores[quiz.id];
          return (
            <article
              key={quiz.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                  <span>
                    Class {quiz.grade} &middot; {quiz.subject} &middot; Ch. {quiz.chapterNumber} &middot; {quiz.questions.length} Qs
                  </span>
                  {bestScore !== undefined && (
                    <span className="font-semibold text-blue-700">Best: {bestScore}%</span>
                  )}
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 mt-3 leading-snug">
                  {quiz.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{quiz.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => startQuiz(quiz.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{bestScore !== undefined ? 'Retake Quiz' : 'Start Practice Quiz'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
