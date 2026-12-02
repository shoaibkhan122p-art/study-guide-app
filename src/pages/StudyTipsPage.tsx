import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw } from 'lucide-react';
import studyTipsFlatlayImg from '../assets/images/study_tips_flatlay_1795661772774.jpg';
import { ResilientImage } from '../components/ResilientImage';
import { STUDY_TIPS } from '../data/studyData';

type TimerPreset = 25 | 15 | 5;

export function StudyTipsPage() {
  const [presetMinutes, setPresetMinutes] = useState<TimerPreset>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [dailyChecklist, setDailyChecklist] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('study_guide_daily_checklist');
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('study_guide_daily_checklist', JSON.stringify(dailyChecklist));
    } catch {
      // Ignore storage quota errors
    }
  }, [dailyChecklist]);

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const handleSelectPreset = (minutes: TimerPreset) => {
    setIsRunning(false);
    setPresetMinutes(minutes);
    setSecondsLeft(minutes * 60);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(presetMinutes * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const checklistItems = [
    'Review one chapter summary before opening homework problems',
    'Complete at least one 5-question practice quiz without notes',
    'Write missed problems into your mistake log',
    'Pack textbooks and stationery for tomorrow',
  ];

  const toggleChecklistItem = (item: string) => {
    setDailyChecklist((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      {/* Header + Focus Timer & Image Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700">Practical Study Methods</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-1 text-balance">
              Study Smarter Every Day
            </h1>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Combine short, distraction-free focus sprints with active recall and spaced review to retain Class 6–10 concepts with less stress.
            </p>
          </div>

          {/* Interactive Study Focus Timer */}
          <div className="mt-8 bg-blue-50/70 border border-blue-200 rounded-xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-blue-800">Focus Session Timer</p>
                <p className="font-mono text-4xl sm:text-5xl font-semibold text-blue-950 tabular-nums mt-1">
                  {mins}:{secs}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {secondsLeft === 0
                    ? 'Session complete — take a short break!'
                    : isRunning
                    ? 'Focus block in progress'
                    : 'Ready to start'}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1.5">
                  {([25, 15, 5] as TimerPreset[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleSelectPreset(m)}
                      className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        presetMinutes === m
                          ? 'bg-blue-700 text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      {m} min
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsRunning((r) => !r)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        <span>Start</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset timer"
                    className="inline-flex items-center justify-center w-11 h-11 bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white aspect-[4/3] lg:aspect-auto">
            <ResilientImage
              src={studyTipsFlatlayImg}
              alt="Overhead view of neat study flashcards, weekly planner, and blue mechanical pencil on a white desk"
              className="w-full h-full object-cover"
              fallbackTitle="Study Session Planner"
            />
          </div>
        </div>
      </section>

      {/* Six Core Study Strategies */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Six Proven Study Habits
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Step-by-step routines designed for school coursework and exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STUDY_TIPS.map((tip) => (
            <article
              key={tip.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-blue-700 tabular-nums">
                  {tip.number}. {tip.category}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 mt-2 leading-snug">
                  {tip.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{tip.summary}</p>
              </div>

              <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                {tip.actionSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Daily Routine Checklist */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Daily Study Checklist
            </h2>
            <p className="text-sm text-slate-600">
              Track your evening routine right in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDailyChecklist({})}
            className="text-xs font-semibold text-blue-700 hover:text-blue-800 self-start sm:self-auto min-h-[40px] cursor-pointer"
          >
            Reset Checklist
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {checklistItems.map((item) => {
            const checked = Boolean(dailyChecklist[item]);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklistItem(item)}
                className={`text-left px-4 py-3.5 min-h-[52px] rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                  checked
                    ? 'bg-blue-50 border-blue-300 text-blue-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-200'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${
                    checked ? 'text-blue-700' : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
                <span className={`text-sm font-medium ${checked ? 'line-through text-slate-500' : ''}`}>
                  {item}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
