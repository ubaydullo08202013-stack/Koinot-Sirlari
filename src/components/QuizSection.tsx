import { useEffect, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/cosmosData';

const BEST_SCORE_KEY = 'koinot_atlasi_best_score_v1';

export function QuizSection() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_KEY) || '0');
      if (!Number.isNaN(saved)) setBestScore(saved);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const current = QUIZ_QUESTIONS[index];
  const answered = selected !== null;

  const handleAnswer = (optIdx: number) => {
    if (answered) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= QUIZ_QUESTIONS.length) {
      const finalScore = score;
      setFinished(true);
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(finalScore));
        } catch {
          // Ignore storage error
        }
      }
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const resultMessage =
    score >= 10
      ? 'Ajoyib! Siz haqiqiy koinot tadqiqotchisisiz.'
      : score >= 7
      ? 'Yaxshi natija! Astronomiya bo‘yicha bilimlaringiz mustahkam.'
      : 'Yomon emas! Ensiklopediya bo‘limini ko‘rib chiqib, yana urinib ko‘ring.';

  return (
    <section id="quiz" className="py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-cyan-400">05 · Bilimingizni sinang</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Koinot viktorinasi
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Eng yaxshi natija: {bestScore}/{QUIZ_QUESTIONS.length}</span>
            {!finished && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-white">
                  Savol {index + 1}/{QUIZ_QUESTIONS.length}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-[#0d1322] border border-slate-800 p-6 md:p-8">
          {finished ? (
            <div className="text-center py-6">
              <Award className="w-10 h-10 text-amber-400 mx-auto" />
              <h3 className="mt-4 text-3xl font-mono font-semibold text-white">
                {score} / {QUIZ_QUESTIONS.length}
              </h3>
              <p className="mt-2 text-base text-slate-200">{resultMessage}</p>
              <p className="mt-1 text-xs text-slate-400">
                To‘g‘ri javoblar ulushi: {Math.round((score / QUIZ_QUESTIONS.length) * 100)}%
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 text-[#07090e] text-sm font-semibold hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Qaytadan boshlash
              </button>
            </div>
          ) : (
            <div>
              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mb-6">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${((index + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                <span>Daraja: {current.level}</span>
                <span className="font-mono">To‘g‘ri javoblar: {score}</span>
              </div>

              <h3 className="mt-3 text-xl md:text-2xl font-semibold text-white leading-snug">
                {current.question}
              </h3>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.options.map((opt, idx) => {
                  const isCorrect = idx === current.correctIndex;
                  const isPicked = idx === selected;

                  let styleClass =
                    'bg-[#07090e] border-slate-800 text-slate-200 hover:border-slate-500';
                  if (answered) {
                    if (isCorrect) {
                      styleClass = 'bg-emerald-500/15 border-emerald-400 text-emerald-100';
                    } else if (isPicked && !isCorrect) {
                      styleClass = 'bg-rose-500/15 border-rose-400 text-rose-100';
                    } else {
                      styleClass = 'bg-[#07090e] border-slate-800/60 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswer(idx)}
                      className={`text-left px-4 py-3.5 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between gap-3 ${styleClass} ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                    <span
                      className={`font-semibold mr-1.5 ${
                        selected === current.correctIndex ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {selected === current.correctIndex ? 'To‘g‘ri!' : 'Izoh:'}
                    </span>
                    {current.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-lg bg-cyan-500 text-[#07090e] text-sm font-semibold hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {index + 1 >= QUIZ_QUESTIONS.length ? 'Natijani ko‘rish' : 'Keyingi savol'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
