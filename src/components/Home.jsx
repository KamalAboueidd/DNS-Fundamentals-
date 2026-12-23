import { articles, QUESTIONS_PER_ARTICLE } from '../data/articles.js';
import ArticleIllustration from './ArticleIllustration.jsx';

const CARD_BG = {
  1: 'bg-[#f4ffe0]',
  2: 'bg-[#fff0f8]',
  3: 'bg-[#f1ecff]',
  4: 'bg-[#edf8ff]',
  5: 'bg-[#f4ffe0]',
  6: 'bg-[#f3efff]',
  7: 'bg-[#fff0f8]',
  8: 'bg-[#edf8ff]',
  9: 'bg-[#fffbe0]',
  10: 'bg-[#f1ecff]',
};

const TAG_BG = {
  1: 'bg-lime-pop',
  2: 'bg-[#f9c6e8]',
  3: 'bg-lavender',
  4: 'bg-[#bae6fd]',
  5: 'bg-lime-pop',
  6: 'bg-lavender',
  7: 'bg-[#f9c6e8]',
  8: 'bg-[#bae6fd]',
  9: 'bg-[#fef08a]',
  10: 'bg-lavender',
};

export default function Home({ onPick }) {
  return (
    <main className="min-h-dvh lg:h-dvh lg:overflow-hidden flex flex-col px-3 py-3 sm:px-6 sm:py-5 max-w-6xl mx-auto w-full">
      <header className="mb-3 sm:mb-4 flex items-end justify-between gap-3 flex-wrap">
        <h1 className="text-2xl sm:text-5xl font-black leading-none">
          10 Articles.<br className="sm:hidden" /> 200 Questions.
        </h1>
        <a
          href="https://kamalaboueid.hashnode.dev/series/dns-and-domain-fundamentals-for-developers"
          target="_blank"
          rel="noopener noreferrer"
          className="brutal-btn bg-lavender hover:bg-lime-pop transition-colors px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-black uppercase tracking-wide rounded-lg whitespace-nowrap"
        >
          Read Series on Hashnode ↗
        </a>
      </header>

      <section aria-label="Articles" className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5 flex-1 min-h-0">
        {articles.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onPick(a)}
            className={`brutal-btn ${CARD_BG[a.id]} text-left overflow-hidden flex flex-col min-h-0 cursor-pointer rounded-xl`}
          >
            <div className="w-full h-24 sm:h-28 lg:h-auto lg:flex-[1.05] min-h-0 border-b-2 border-black overflow-hidden shrink-0">
              <ArticleIllustration id={a.id} />
            </div>
            <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 min-h-0 w-full">
              <span className="flex items-center justify-between gap-1.5">
                <span className="bg-white brutal-sm w-6 h-6 sm:w-7 sm:h-7 grid place-items-center font-black text-xs sm:text-sm shrink-0 rounded-md">
                  {a.id}
                </span>
                <span className={`${TAG_BG[a.id]} border-2 border-black px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase rounded-md truncate`}>
                  {a.tag}
                </span>
              </span>
              <span className="font-extrabold leading-tight text-[12px] sm:text-[13.5px] mt-2 line-clamp-2">
                {a.title}
              </span>
              <span className="mt-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide opacity-80">
                {QUESTIONS_PER_ARTICLE} questions →
              </span>
            </div>
          </button>
        ))}
      </section>
    </main>
  );
}
