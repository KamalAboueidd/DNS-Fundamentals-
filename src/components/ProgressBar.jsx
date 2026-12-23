export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div>
      <div className="flex justify-between text-xs font-bold uppercase tracking-wide mb-1.5">
        <span>Question {Math.min(current + 1, total)} / {total}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-4 bg-white border-2 border-black" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-lime-pop border-r-2 border-black transition-[width] duration-200" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
