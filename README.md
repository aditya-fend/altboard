# AltBoard — a weekly board for software alternatives

**Live:** <https://altboard-five.vercel.app> · **Card case study:** <https://altboard-five.vercel.app/case-study/> · **Source:** <https://github.com/aditya-fend/altboard>

A portfolio demo for the Alt Hunt **Frontend Developer Intern** application: a fast, accessible
directory board for software alternatives, built with **Astro 7 + React 19 islands + Tailwind CSS 4**.

**Portfolio demo.** Product names, competitors, pricing, and comparison claims are fictional sample
data used to exercise the UI. Not affiliated with AltHunt. The submit form validates and shows a
success state locally; it does not send data anywhere.

## What it demonstrates

- **Static-first Astro pages with two small React islands** — the board filters and the submit form
  hydrate; product detail pages ship zero JavaScript.
- **Card rebuild from a real reference** — the card hierarchy comes from rebuilding an AltHunt
  weekly-board card in plain HTML/CSS first (see `/case-study/` for the before/after and deviations).
- **Complete filter states** — search across product, competitor, category, and tags; category and
  sort controls; a polite live result count; shareable URLs; and an empty state that keeps the
  filters visible with a single reset action.
- **Accessible form validation** — visible labels, 44px targets, `aria-invalid`,
  `aria-describedby`, focus moved to the first invalid field, errors cleared as you fix them, and a
  clearly labelled demo success state.
- **Light/dark tokens and reduced motion** — semantic CSS variables exposed through Tailwind 4
  `@theme`, visible `:focus-visible` outlines, and a `prefers-reduced-motion` reset.
- **Small payloads proven with Lighthouse** — static product pages transfer 9.0 KB with no JS;
  interactive routes score 100/100/100/100 in Lighthouse mobile and desktop lab runs.

## Routes

| Route | Rendering | Notes |
|---|---|---|
| `/` | Static shell + `Board` React island | Search, category, sort, URL sync, empty state |
| `/alternatives/[slug]/` | Fully static | 8 product pages: pros/cons, comparison table, quick facts, related products |
| `/submit/` | Static shell + `SubmitForm` React island | Field-level validation and demo success state |
| `/case-study/` | Fully static | Before/after card rebuild, decisions, verification numbers |
| `/404` | Fully static | Friendly not-found page |

## Stack

- Astro 7.5.3, `@astrojs/react` 7.1.11, React 19.3.1
- Tailwind CSS 4.3.5 via `@tailwindcss/vite`
- TypeScript 6 (`astro check` via `@astrojs/check`)
- Vitest 5 for filter and validation logic tests
- pnpm 12, Node 24

## Run locally

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # astro check
pnpm test      # vitest run
pnpm build     # static output in dist/
pnpm preview   # serve dist/
```

## Structure

```text
src/
  components/
    Board.tsx          # React island: filters, sorting, URL sync, cards, empty state
    SubmitForm.tsx     # React island: labelled form, validation, success state
  data/
    products.ts        # Sample catalog + pure filter/sort/category helpers
    products.test.ts
  layouts/Layout.astro # Skip link, header/nav, footer disclaimer, theme meta
  lib/
    submit.ts          # Pure validation rules
    submit.test.ts
  pages/
    index.astro
    alternatives/[slug].astro
    submit.astro
    case-study.astro
    404.astro
  styles/global.css    # Design tokens, light/dark values, focus, reduced motion
public/case-study/     # Before/after card screenshots used on the case study page
screenshots/           # Verification captures (board, empty state, form, dark, focus)
```

## Verification (28 Dec 2026, local production build)

| Check | Result |
|---|---|
| `pnpm check` | 0 errors, 0 warnings, 0 hints |
| `pnpm test` | 14/14 tests passing |
| `pnpm build` | 12 static pages generated |
| axe-core 4.14.1 + Playwright | 0 violations across 32 checks: 4 routes × light/dark × 320/375/768/1280px; no horizontal overflow; no console errors |
| Playwright functional | 22/22: filters + URL sync, deep links, empty-state reset, form errors + focus management, success state, keyboard order with visible focus outline |
| Lighthouse 13.9.1 (mobile, median of 3 runs) | `/` 100 perf · 90.3 KB transfer · 0.76 s LCP · 0 CLS; `/submit/` 100 · 82.1 KB; `/alternatives/doclane/` 100 · 9.0 KB · 0 KB JS |

Lighthouse a11y, best-practices, and SEO all scored 100 on every measured route in both mobile and
desktop presets. Lab data from a local build, not field data.

### Findings fixed during verification

- **Deep links on static pages:** `Astro.url.searchParams` is empty at build time, so the board
  reads filters from `window.location.search` on mount before syncing them back with
  `history.replaceState`.
- **Related products order:** same-category items were being re-sorted with the rest by rank; now
  same-category items are prioritised, then sorted by rank.
- **Axe `scrollable-region-focusable`:** scrollable comparison tables on narrow viewports now sit
  in labelled `role="region"` wrappers with `tabindex="0"`.
- **Deprecated React type:** replaced `FormEvent` with `SubmitEvent` per React 19.3 types.

## Screenshots

| View | File |
|---|---|
| Board, mobile | [`screenshots/home-390.png`](./screenshots/home-390.png) |
| Board, desktop | [`screenshots/home-1440.png`](./screenshots/home-1440.png) |
| Board, dark desktop | [`screenshots/home-dark-1440.png`](./screenshots/home-dark-1440.png) |
| Empty state | [`screenshots/empty-state-390.png`](./screenshots/empty-state-390.png) |
| Keyboard focus | [`screenshots/home-focus-1280.png`](./screenshots/home-focus-1280.png) |
| Submit form | [`screenshots/submit-1440.png`](./screenshots/submit-1440.png) |
| Validation errors / success | [`screenshots/submit-390.png`](./screenshots/submit-390.png), [`screenshots/submit-success-390.png`](./screenshots/submit-success-390.png) |
| Product detail | [`screenshots/detail-1440.png`](./screenshots/detail-1440.png) |
| Case study | [`screenshots/case-study-1280.png`](./screenshots/case-study-1280.png) |

## Limitations

- Catalog data is fictional; the submit form is a demo with no backend.
- The board is a client island, so interactive routes pay for the React runtime; product detail
  pages do not. Deep-linked filter state is applied after hydration.
- Verified in Chromium only; no Firefox/WebKit run or manual screen-reader pass yet.
- Deployed on Vercel production (`https://altboard-five.vercel.app`); there is no CI workflow in the repository yet.

## Next steps

- Deploy the `dist/` output to Vercel and link the live URL from the portfolio and CV.
- Add a saved-products view with `localStorage` once there is a real backend contract.
- Run WebKit/Firefox smoke checks and a screen-reader pass over the board and form.
