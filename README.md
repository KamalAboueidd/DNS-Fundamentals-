# DNS Quiz

A Neobrutalism quiz web app for Kamal Abou Eid's DNS article series:
**10 articles × 20 questions = 200 questions**, every question based only on its article.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build
```

Deploy the generated `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages…).
No backend, no API keys, no environment variables.

## Structure

```
src/
  main.jsx               App entry
  App.jsx                Home / Quiz switch (Quiz is lazy-loaded)
  index.css              Tailwind + Neobrutalism theme (lavender + lime, no gradients)
  components/
    Home.jsx             One-screen home, no scroll, 10 article cards
    Quiz.jsx             One question at a time, instant feedback + explanation
    ProgressBar.jsx      Quiz progress
    Result.jsx           Final score, restart, back home
  data/
    articles.js          Article order + lazy loaders
    questions/
      q01.json … q10.json  20 questions per article (code-split chunks)
```

## Performance / Web Vitals

- Home page ships **without** the 200 questions; each article's question bank
  is a separate chunk loaded only when that quiz starts.
- Quiz component is `React.lazy` code-split from the home route.
- No heavy libraries — only React. No images, no web-font downloads
  (system font stack), so LCP/CLS stay clean.
- Keyboard accessible (1–4 / A–D to answer, Enter to continue),
  `prefers-reduced-motion` respected, responsive on all screens.

## Question format

Each question in `src/data/questions/qXX.json`:

```json
{ "q": "…", "options": ["…", "…", "…", "…"], "answer": 0, "explanation": "…" }
```

`answer` is the index (0–3) of the correct option.
