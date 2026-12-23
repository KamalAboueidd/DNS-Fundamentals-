export default function Result({ score, total, onRestart, onHome }) {
  const pct = Math.round((score / total) * 100);
  const message =
    pct >= 90 ? 'DNS master. Outstanding!' :
    pct >= 70 ? 'Great job — you know this article well.' :
    pct >= 50 ? 'Good start. Re-read the article and try again.' :
    'Keep going — re-read the article, then retry.';
  return (
    <section className="brutal bg-white p-6 sm:p-10 text-center">
      <p className="inline-block bg-lime-pop brutal-sm px-3 py-1 font-black uppercase tracking-widest text-sm">
        Quiz complete
      </p>
      <p className="text-6xl sm:text-7xl font-black mt-5">
        {score}<span className="text-3xl sm:text-4xl"> / {total}</span>
      </p>
      <p className="font-bold text-lg mt-2">{pct}% — {message}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-7">
        <button type="button" onClick={onRestart} className="brutal-btn bg-lime-pop px-5 py-2.5 font-black cursor-pointer">
          Restart quiz
        </button>
        <button type="button" onClick={onHome} className="brutal-btn bg-lavender px-5 py-2.5 font-black cursor-pointer">
          Back to articles
        </button>
      </div>
    </section>
  );
}
