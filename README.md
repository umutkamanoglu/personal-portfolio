# Personal portfolio

This repository contains the static Astro portfolio before the CMS/admin integration. It runs without Supabase, a database or environment keys. Production output is `out/`; Cloudflare Pages can use `pnpm build` with `out` as its build output directory. Current verification results and remaining warnings are recorded in [VALIDATION.md](VALIDATION.md).

Turkish and English portfolio built with Astro, TypeScript and React Three Fiber. Astro renders the portfolio to static HTML; the browser mounts React only for the sculpture through a small R3F root. Navigation, loading and project previews use a native browser module. The portfolio needs no React DOM hydration.

## Development

Requires Node.js 22.23.4+ and pnpm.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

Development and production preview use `http://127.0.0.1:3001`. The static build is written to `out/`. The public address is `/`, with Turkish as the default. Language selection is remembered in local storage, with the history entry as a storage-restricted fallback. Switching language reloads the same root address and restores the current section. The saved locale's static HTML is applied before the 3D scene starts; metadata, navigation and CV links follow the chosen language. `/tr/` and `/en/` remain available as translation documents and backwards-compatible entry points, but the browser normalizes their visible address to `/`.

## Loading and rendering

The monogram loader waits for the fonts, transparent poster and two rendered sculpture frames. A failed model, shader or WebGL context displays the local transparent poster. A 12-second emergency timeout releases the page if initialization stalls. Visitors with JavaScript disabled receive static content and project previews.

Project previews reserve their final dimensions, show skeletons and mount near the viewport. The sculpture respects reduced motion, has a pause control and suspends continuous rendering outside the viewport or while the document is hidden. Mobile rendering uses a lower pixel ratio and smaller poster; slow frames reduce the pixel ratio further. The classic GLB restores the original 17,456-triangle geometry and normal-map detail. Export it with `node scripts/prepare-classic-bust.mjs`. On wide screens the large title and sculpture intentionally overlap, with the sculpture in front.

The native cursor follower runs only with a fine mouse pointer, stops its animation frame loop when settled and keeps the system cursor. Touch, reduced motion and the pause control disable it. Studio lighting and background motion also pause offscreen or in a hidden document. Anchor navigation uses native smooth scrolling and a header offset, with immediate scrolling under reduced motion. A floating back-to-top control appears after the hero.

First-view entrances use Framer Motion's DOM `inView` and mini `animate` APIs, without React DOM hydration. Headings, text, controls and content blocks enter once with a short opacity/translation animation. Nested mock UI details animate with their card rather than adding hundreds of separate observers. Content is visible by default; reduced motion, the global pause control, keyboard focus and hidden-document handling settle the animations immediately.

Projects use equal compact cards: three columns on desktop, two on tablets and one on phones. Categories and per-project category IDs are edited in `src/content/portfolio.ts`. Filter buttons update the visible cards and accessible result count without navigation. Decorative preview artboards scale into the smaller frames instead of clipping their UI. With JavaScript disabled, all projects remain visible and the inactive filters stay hidden. The sculpture credit is retained with the asset licenses rather than displayed in the footer.

Clicking a project opens a native modal dialog with localized descriptions, technology chips and GitHub/live-demo actions. Escape, the backdrop and the close button dismiss it; native focus containment and explicit focus restoration keep keyboard navigation within the dialog and return it to the card afterward. Framer Motion handles the short panel transition, respecting reduced motion and pause preferences. Background sculpture rendering and ambient motion stop while the modal is open. Edit each project's `details`, `githubUrl` and `demoUrl` in the content file. Mock URLs are intentionally undefined, so their clearly marked actions stay disabled until real destinations are supplied. Details are server-rendered into inert templates and inserted only when requested, without React DOM hydration.

## Content and publication

Edit `src/content/portfolio.ts` for identity, copy, skills, projects, contact destinations and CV paths. Project URLs are optional. LinkedIn remains unavailable until its URL is supplied. The email uses a reserved `.example` address, project concepts are illustrative and the CVs identify themselves as samples.

Both locales remain `noindex`. Before publication, update `src/pages/[locale]/index.astro` with the real domain, canonical URLs, absolute social-sharing image URLs and final indexing setting. Hosting is not configured.

## Future administration

The public portfolio currently exports static files. An admin panel can use a React interface and authenticated Astro server routes after adding a deployment adapter and server-side rendering for those routes. Authentication, authorization, persistence and hosting must be implemented when that feature is added; they are not included now. See Astro's documentation for [on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/), [endpoints](https://docs.astro.build/en/guides/endpoints/) and [sessions](https://docs.astro.build/en/guides/sessions/).

## Assets and design

- Marble Bust 01 by Rico Cilliers / Poly Haven, CC0. See `public/models/LICENSE.txt`.
- Barlow Condensed and Instrument Sans, SIL Open Font License. Licenses are in `public/fonts/`. WOFF2 files serve the site; TTF files support sample PDF generation.
- Original layout, monogram and metallic material created for this portfolio.
- Design review used [Unslop by Damir Sokolovsky (@heydamir)](https://heydamir.design/unslop), CC BY 4.0.

## Validation

Results are recorded in `VALIDATION.md`. Raw browser reports and working screenshots remain in the ignored `.taste-skill/` directory.

The 31-item review is versioned in `quality/design-review.json`: eight corrected findings and 23 explicit design decisions. Natural section heights, local icon/panel padding and the tall phone sculpture composition are intentional. Phone actions appear before the sculpture; the process diagram stays visible without a scroll observer. No-JavaScript visitors receive neither dead animation/menu controls nor a permanent busy state.

`pnpm quality:test` checks that the review rejects new targets, regressions and failed or missing behavior checks. After generating fresh upstream gate and full browser reports, run `pnpm quality:review` (or pass their two JSON paths). It reports the upstream verdict unchanged, then applies the separate project review: every open finding must match an exact recorded target, and all required behavior checks must pass at both 1440 and 390px. These decisions do not modify the upstream checker, add blanket rule waivers, or turn its raw FAIL verdict into PASS.
