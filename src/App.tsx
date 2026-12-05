/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutUsPage } from './pages/AboutUsPage';
import { ClassesPage } from './pages/ClassesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotesPage } from './pages/NotesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { StudyTipsPage } from './pages/StudyTipsPage';
import type { ClassGrade, PageRoute } from './types/study';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedGrade, setSelectedGrade] = useState<ClassGrade>(6);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);

  const [completedNoteIds, setCompletedNoteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('study_guide_completed_notes');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [quizBestScores, setQuizBestScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('study_guide_quiz_scores');
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('study_guide_completed_notes', JSON.stringify(completedNoteIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedNoteIds]);

  useEffect(() => {
    try {
      localStorage.setItem('study_guide_quiz_scores', JSON.stringify(quizBestScores));
    } catch {
      // Ignore storage errors
    }
  }, [quizBestScores]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, activeNoteId, activeQuizId]);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (page !== 'notes') {
      setActiveNoteId(null);
    }
    if (page !== 'quizzes') {
      setActiveQuizId(null);
    }
  };

  const handleSelectClass = (grade: ClassGrade) => {
    setSelectedGrade(grade);
    setActiveNoteId(null);
    setActiveQuizId(null);
    setCurrentPage('classes');
  };

  const handleOpenNote = (noteId: string) => {
    setActiveNoteId(noteId);
    setActiveQuizId(null);
    setCurrentPage('notes');
  };

  const handleOpenQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setActiveNoteId(null);
    setCurrentPage('quizzes');
  };

  const handleToggleComplete = (noteId: string) => {
    setCompletedNoteIds((prev) =>
      prev.includes(noteId) ? prev.filter((id) => id !== noteId) : [...prev, noteId]
    );
  };

  const handleSaveScore = (quizId: string, scorePercent: number) => {
    setQuizBestScores((prev) => ({
      ...prev,
      [quizId]: prev[quizId] !== undefined ? Math.max(prev[quizId], scorePercent) : scorePercent,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onStartQuiz={() => {
          setActiveQuizId(null);
          setCurrentPage('quizzes');
        }}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            completedNoteIds={completedNoteIds}
            onNavigate={navigateTo}
            onSelectClass={handleSelectClass}
            onOpenNote={handleOpenNote}
            onOpenQuiz={handleOpenQuiz}
          />
        )}

        {currentPage === 'classes' && (
          <ClassesPage
            selectedGrade={selectedGrade}
            completedNoteIds={completedNoteIds}
            onSelectGrade={setSelectedGrade}
            onOpenNote={handleOpenNote}
            onOpenQuiz={handleOpenQuiz}
          />
        )}

        {currentPage === 'notes' && (
          <NotesPage
            activeNoteId={activeNoteId}
            completedNoteIds={completedNoteIds}
            onSelectNote={setActiveNoteId}
            onToggleComplete={handleToggleComplete}
            onOpenQuiz={handleOpenQuiz}
          />
        )}

        {currentPage === 'quizzes' && (
          <QuizzesPage
            activeQuizId={activeQuizId}
            quizBestScores={quizBestScores}
            onSelectQuiz={setActiveQuizId}
            onSaveScore={handleSaveScore}
            onOpenNote={handleOpenNote}
          />
        )}

        {currentPage === 'study-tips' && <StudyTipsPage />}

        {currentPage === 'about' && <AboutUsPage onNavigate={navigateTo} />}

        {currentPage === 'contact' && <ContactPage />}

        {currentPage === 'privacy' && <PrivacyPolicyPage />}
      </main>

      <Footer onNavigate={navigateTo} onSelectClass={handleSelectClass} />
    </div>
  );
}
