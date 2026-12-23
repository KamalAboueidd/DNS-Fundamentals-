import { useCallback, useEffect, useRef, useState } from 'react';
import ProgressBar from './ProgressBar.jsx';
import Result from './Result.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz({ article, onHome }) {
  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const nextRef = useRef(null);

  const load = useCallback(() => {
    setError(false);
    setQuestions(null);
    article.load()
      .then((mod) => setQuestions(mod.default))
      .catch(() => setError(true));
  }, [article]);

  useEffect(load, [load]);

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const choose = useCallback((i) => {
    if (picked !== null || !questions) return;
    setPicked(i);
    if (i === questions[index].answer) setScore((s) => s + 1);
  }, [picked, questions, index]);

  const next = useCallback(() => {
    if (picked === null) return;
    if (index + 1 >= questions.length) setFinished(true);
    else {
      setIndex(index + 1);
      setPicked(null);
    }
  }, [picked, index, questions]);

  // Keyboard: 1-4 / A-D to answer, Enter to continue.
  useEffect(() => {
    const onKey = (e) => {
      if (finished || !questions) return;
      const k = e.key.toLowerCase();
      if (picked === null) {
        const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
        if (k in map) choose(map[k]);
      } else if (k === 'enter') {
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, next, picked, finished, questions]);

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus();
  }, [picked]);

  return (
    <main className="min-h-dvh px-3 py-4 sm:px-6 sm:py-6 max-w-3xl mx-auto w-full flex flex-col">
      <header className="flex items-center justify-between gap-3 mb-4">
        <button type="button" onClick={onHome} className="brutal-btn bg-white px-3 py-1.5 font-bold text-sm cursor-pointer">
          ← Home
        </button>
        <p className="bg-lavender brutal-sm px-2 py-1 text-xs font-bold uppercase tracking-wide text-right">
          Article {article.id} · {article.tag}
        </p>
      </header>

      <h1 className="text-xl sm:text-3xl font-black leading-tight mb-4">{article.title}</h1>

      {error && (
        <div className="brutal bg-white p-5">
          <p className="font-bold mb-3">Could not load the questions.</p>
          <button type="button" onClick={load} className="brutal-btn bg-lime-pop px-4 py-2 font-bold cursor-pointer">Try again</button>
        </div>
      )}

      {!questions && !error && (
        <div className="brutal bg-white p-8 text-center font-black text-lg" aria-live="polite">
          Loading questions…
        </div>
      )}

      {questions && finished && (
        <Result score={score} total={questions.length} onRestart={restart} onHome={onHome} />
      )}

      {questions && !finished && (
        <>
          <ProgressBar current={index} total={questions.length} />
          <section className="brutal bg-white p-4 sm:p-6 mt-4" aria-live="polite">
            <h2 className="text-lg sm:text-2xl font-extrabold leading-snug">
              {questions[index].q}
            </h2>
            <div className="grid gap-2.5 mt-5" role="group" aria-label="Answer options">
              {questions[index].options.map((opt, i) => {
                const isCorrect = i === questions[index].answer;
                const isPicked = i === picked;
                let cls = 'bg-white';
                if (picked !== null && isCorrect) cls = 'bg-lime-pop';
                else if (picked !== null && isPicked) cls = 'bg-lavender';
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={picked !== null}
                    aria-pressed={isPicked}
                    className={`brutal-btn ${cls} text-left px-3 py-2.5 sm:px-4 sm:py-3 font-semibold flex gap-3 items-start ${picked === null ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <span className="bg-black text-white w-6 h-6 grid place-items-center text-xs font-black shrink-0 mt-0.5">
                      {LETTERS[i]}
                    </span>
                    <span>{opt}</span>
                    {picked !== null && isCorrect && <span className="ml-auto font-black">✓</span>}
                    {picked !== null && isPicked && !isCorrect && <span className="ml-auto font-black">✗</span>}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="mt-5 border-2 border-black bg-lavender-soft p-3 sm:p-4">
                <p className="font-black uppercase text-sm">
                  {picked === questions[index].answer ? 'Correct!' : 'Not quite.'}
                </p>
                <p className="mt-1 font-medium">{questions[index].explanation}</p>
                <button
                  ref={nextRef}
                  type="button"
                  onClick={next}
                  className="brutal-btn bg-lime-pop px-5 py-2 font-black mt-4 cursor-pointer"
                >
                  {index + 1 >= questions.length ? 'See result →' : 'Next question →'}
                </button>
              </div>
            )}
          </section>
          <p className="mt-3 text-xs font-bold uppercase tracking-wide">
            Score so far: {score} · Keys 1–4 answer, Enter continues
          </p>
        </>
      )}
    </main>
  );
}
