import type { ClassGrade, PageRoute } from '../types/study';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectClass: (grade: ClassGrade) => void;
}

export function Footer({ onNavigate, onSelectClass }: FooterProps) {
  const grades: ClassGrade[] = [6, 7, 8, 9, 10];

  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-lg font-bold text-blue-950 hover:text-blue-700 transition-colors cursor-pointer"
            >
              Study Guide
            </button>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed max-w-xs">
              Clear subject notes, interactive practice quizzes, and practical study habits for Class 6 to 10 students.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Classes 6 to 10
            </h3>
            <ul className="space-y-2">
              {grades.map((grade) => (
                <li key={grade}>
                  <button
                    type="button"
                    onClick={() => onSelectClass(grade)}
                    className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                  >
                    Class {grade} Section
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Study Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  Subject Notes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quizzes')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  Practice Quizzes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('study-tips')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  Study Tips &amp; Focus Timer
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
              About &amp; Policies
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-sm text-slate-600 hover:text-blue-700 transition-colors py-0.5 cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Study Guide. Built for clear, focused learning.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              About Us
            </button>
            <span aria-hidden="true">&middot;</span>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">&middot;</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-blue-700 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
