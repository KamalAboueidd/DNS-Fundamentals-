import { lazy, Suspense, useState } from 'react';
import Home from './components/Home.jsx';

// Quiz route is code-split: home loads first, quiz code on demand.
const Quiz = lazy(() => import('./components/Quiz.jsx'));

export default function App() {
  const [article, setArticle] = useState(null);

  if (!article) return <Home onPick={setArticle} />;

  return (
    <Suspense
      fallback={
        <main className="h-dvh grid place-items-center">
          <p className="brutal bg-white px-6 py-4 font-black">Loading quiz…</p>
        </main>
      }
    >
      <Quiz article={article} onHome={() => setArticle(null)} />
    </Suspense>
  );
}
