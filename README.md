# إلى بسملة · To Besmala

An interactive digital letter in eight chapters — a single-page reading
experience with the atmosphere of a Russian novel: dark paper, candlelight,
winter, and a question at the end.

Written in Arabic, English and French. Arabic is the default language and reads
right-to-left.

---

## Running it

```bash
npm install       # once
npm run dev       # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Checks:

```bash
npm run lint          # ESLint
npx tsc --noEmit      # TypeScript
```

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** — design tokens live in `src/app/globals.css`
- **Motion** (`motion/react`) for every animation
- **lucide-react** for the few icons
- Fonts via `next/font`: **Cormorant Garamond** (Latin, loaded on demand) and
  **Amiri** (Arabic, self-hosted and subset — see below). Small labels use the
  system sans so the critical path stays short.

No backend, no database, no analytics, no tracking. The page is fully static.

## The chapters

| # | Chapter | Component |
|---|---------|-----------|
| I | The Beginning | `Hero.tsx` + `Introduction.tsx` |
| II | Her Eyes | `EyesSection.tsx` + `GazelleSilhouette.tsx` |
| III | Her Mind | `MindCards.tsx` |
| IV | A Russian Chapter | `RussianBook.tsx` |
| V | The Contradiction | `Contradiction.tsx` |
| VI | The Letter | `Letter.tsx` |
| VII | The Question | `QuestionSection.tsx` + `Envelope.tsx` |
| VIII | The End? | `FinalSection.tsx` |

## Editing the writing

Every word on the site lives in **`src/content/besmala.ts`**, keyed by language:

```ts
export const besmalaContent: Record<Lang, SiteContent> = { ar, en, fr };
```

Change the text there and nothing else needs touching. The shape is typed, so a
missing line is a build error rather than an empty page.

All prose is original. Russian authors are mentioned by name only — no
copyrighted passage is reproduced anywhere.

## Fonts

Arabic is the default language, so Amiri is the first thing the page needs.
Google serves it with every glyph in the Arabic block (~108 KB); the copy in
`src/app/fonts/` is subset to the characters this site renders (~55 KB) and
self-hosted. Regenerate it after adding unusual characters:

```bash
./scripts/subset-amiri.sh    # needs: pip install fonttools brotli
```

Amiri is licensed under the SIL Open Font License 1.1, which permits subsetting
and redistribution.

## Sound

The music control is **off by default and never autoplays**. Drop an audio file
you own at `public/audio/atmosphere.mp3` and it is used automatically; without
it, a very quiet drone is synthesised in the browser (see
`src/lib/atmosphere.ts`).

## Accessibility & motion

- Semantic sections, one `h1`, labelled landmarks, a skip link
- Full keyboard navigation, visible gold focus rings
- `prefers-reduced-motion` is respected everywhere: snow is not rendered at all,
  the grain and fog stop, blur/parallax/page-turn animations collapse to plain
  fades (`src/lib/usePrefersReducedMotion.ts`)
- The custom cursor only mounts on devices with a fine pointer
- Both answers to the question are equal: nothing moves away, nothing nags, and
  "I need time" is treated as a complete answer

## Measured

Lighthouse (mobile, simulated slow 4G) on a production build:

| Performance | Accessibility | Best practices |
|---|---|---|
| 91 | 100 | 100 |

CLS is 0. SEO scores low on purpose — the page is `noindex`, because it was
written for one reader.

## Deploying

The project deploys as-is on Vercel:

```bash
vercel          # preview
vercel --prod   # production
```

---

*Written somewhere between a question and an answer.* — **CL4Y**
