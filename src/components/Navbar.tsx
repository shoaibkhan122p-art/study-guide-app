import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/study';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onStartQuiz: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'classes', label: 'Classes' },
  { id: 'notes', label: 'Notes' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'study-tips', label: 'Study Tips' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, onStartQuiz }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-lg font-bold tracking-tight text-blue-950 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-md cursor-pointer"
        >
          Study Guide
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-700 border-blue-700'
                    : 'text-slate-600 border-transparent hover:text-blue-700 hover:border-blue-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuiz();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Start Quiz
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`w-full text-left px-3 min-h-[44px] rounded-lg text-sm font-medium flex items-center transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`w-full text-left px-3 min-h-[44px] rounded-lg text-sm font-medium flex items-center transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`w-full text-left px-3 min-h-[44px] rounded-lg text-sm font-medium flex items-center transition-colors cursor-pointer ${
              currentPage === 'about'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('privacy')}
            className={`w-full text-left px-3 min-h-[44px] rounded-lg text-sm font-medium flex items-center transition-colors cursor-pointer ${
              currentPage === 'privacy'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Privacy Policy
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartQuiz();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              Start Practice Quiz
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
