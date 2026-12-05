import { BookOpen, CheckCircle2, ClipboardCheck, Lightbulb } from 'lucide-react';
import { CLASS_OVERVIEWS, PRACTICE_QUIZZES, STUDY_NOTES, SUBJECTS } from '../data/studyData';
import type { PageRoute } from '../types/study';

interface AboutUsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  const highlights = [
    {
      icon: BookOpen,
      title: 'Structured Subject Notes',
      description:
        'Each chapter note breaks topics down into short sections, key takeaways, important formulas or rules, and worked examples.',
    },
    {
      icon: ClipboardCheck,
      title: 'Practice Quizzes with Explanations',
      description:
        'Five-question quizzes let students check answers right away and read clear explanations for every question.',
    },
    {
      icon: Lightbulb,
      title: 'Practical Study Habits',
      description:
        'Includes a built-in focus session timer (25, 15, or 5 minutes), six study strategies, and a simple daily checklist.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
        <header className="border-b border-slate-200 pb-6">
          <p className="text-sm font-medium text-blue-700">About Us</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1 tracking-tight text-balance">
            Simple, Focused Study Help for Classes 6 to 10
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Study Guide is a free, mobile-friendly learning website built to help middle and high school students review core school subjects clearly and without distractions.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900">
            What You Will Find Here
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            The website currently includes {STUDY_NOTES.length} chapter notes and{' '}
            {PRACTICE_QUIZZES.length} practice quizzes across {CLASS_OVERVIEWS.length} grade
            levels (Class 6 through Class 10). Content covers {SUBJECTS.join(', ')}.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-blue-50/70 border border-blue-200 rounded-xl p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-blue-950">
            How Study Guide Works
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 text-blue-700 shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>No account or sign-up is needed to read notes or take quizzes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 text-blue-700 shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>
                Everything runs directly in your web browser, on phones, tablets, and computers.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 text-blue-700 shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>
                Your completed chapters, quiz best scores, and checklist items stay saved only in
                your own browser on your device.
              </span>
            </li>
          </ul>
        </section>

        <footer className="border-t border-slate-200 pt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            Browse Subject Notes
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quizzes')}
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
          >
            Try a Practice Quiz
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer"
          >
            Read Privacy Policy
          </button>
        </footer>
      </article>
    </div>
  );
}
