# Current static portfolio verification — 2026-12-01

Verified the active workspace against the new public `umutkamanoglu/personal-portfolio` repository on `main` (initial static restoration commit `2599032`, source tree from pre-CMS commit `a8632c7`). The former local CMS backup was moved outside the active workspace. Frozen-lockfile installation removed the CMS, Supabase, Markdown editor and analytics dependencies.

## Current checks

- `pnpm typecheck`: PASS, 15 Astro files, zero errors/warnings/hints; TypeScript also completed successfully.
- `pnpm lint`: PASS after explicitly importing Node's `URL` in the classic-bust preparation script. This is an environment declaration correction; the exported model and visual design were not changed.
- `pnpm quality:test`: PASS, 3/3 report-review regression tests. These tests validate the review script, not the website's browser behavior.
- `pnpm build`: PASS, static `/`, `/tr/`, `/en/` output. No database configuration required.
- Built-output HTTP checks: home, both locale documents, classic GLB, desktop/mobile posters and both sample CVs return 200. `/admin/` and `/blog/` return 404.
- Built JavaScript contains no Supabase, Milkdown, CMS admin or analytics collector references.

## Production browser verification

Used the local Astro production preview and the in-app browser. The initial sandboxed preview could not accept localhost requests; the preview was restarted with local network access before browser checks.

- Hero loader releases the page and the live WebGL scene reaches `data-scene-ready=true`.
- Desktop at 1440 px, mobile at 390x844 and 320x568: no document horizontal overflow observed. Mobile primary actions are above the fold (bottom approximately 543 px at 390 width and 532 px at 320 width).
- Category filter selects the commerce project and updates the live count to one; the All filter restores three projects.
- TR and EN project detail modals show the matching project copy, technology list and explicitly disabled mock destinations.
- Escape and close-button dismissal work; Escape returns focus to the opening card and restores document scrolling. Opening the dialog sets scroll locking and focuses its close button. This does not certify every screen reader or browser's focus behavior.
- Mobile Orbit dialog at 320 px is 281 px wide, with no horizontal dialog overflow.
- Language switches apply the matching document language, title and CV link while preserving the root pathname `/`.
- Pause/resume updates the global motion class and the button's pressed state.
- Mobile navigation opens, follows Contact and closes; native smooth scrolling and the floating back-to-top control operate.
- No application console errors observed. Three.js logs a non-blocking `THREE.Clock` deprecation warning from the R3F dependency path.

## Remaining limitations

The build retains its large-chunk warning: hero scene 776,112 bytes minified / 203,648 bytes gzip; React client 208,816 bytes / 64,484 bytes gzip. These are artifact measurements, not network transfer or Lighthouse scores. No bundle threshold was raised to hide the warning. This verification did not rerun Lighthouse, the broad design-skill gate, JavaScript-disabled mode or the reduced-motion/WebGL-failure matrices. Older findings below are historical and remain separate from the checks above.

---

Historical upstream report: GATE: FAIL 23 (round 1 of 3; raw upstream verdict)

Project detail revision: project cards now open a localized native dialog with mock long descriptions, technology tags and GitHub/live-demo slots. Missing URLs display disabled Coming soon actions. The dialog supports native focus containment, explicit focus restoration, Escape and backdrop dismissal, scroll locking and Framer Motion panel transitions; background motion pauses while open. No tests or build were run, as requested. Earlier measurements below are historical.

Project/motion revision: removed the visible sculpture footer credit, replaced the oversized featured project layout with compact equal cards and localized category filters, and added Framer Motion DOM/mini first-view entrances across content blocks. The new animation behavior is explicitly requested and supersedes the earlier no-scroll-reveal design convention. Source licenses remain. No tests or build were run, per the standing user instruction; the old measurements and acceptance reports below do not certify this revision.

Language URL revision: the public page now stays at / and remembers the selected language. Legacy locale entry points normalize to /; static translated content is loaded before scene initialization. Language changes reload the same address and preserve the current section. No tests or build were run, per the user request. The reports below describe earlier revisions.

Latest visual adjustment: removed the celestial eye band and restored the original transparent sculpture posters. On wide screens the larger title sits behind the sculpture, which moves left into the title area. No tests, build or visual-check suite was run for this adjustment, as explicitly requested by the user. Earlier results below are historical.

Latest visual revision (2026-12-01): the original classic geometry, normal-map detail and polished material were restored, with a celestial eye band and a larger, more central desktop sculpture. Transparent posters were regenerated. At the user's request, verification was limited to the production build and visual render; the broader measurements and gate verdict below belong to the preceding review and were not rerun for this art change.

# Portfolio finding review

Recorded 2026-12-01, Europe/Istanbul, against baseline commit 6eae177ae0a4c8438f6b0c187d80c98a1efbebf4. This report replaces the earlier open-31 report. The user requested real faults to be corrected while preserving the design, with conflicting design rules explicitly separated.

**31 findings reviewed: 8 corrected, 23 documented design exceptions. Project review: PASS, zero unreviewed gate findings and zero failed required behavior checks. The upstream gate has not passed.** Its checks, thresholds, histories and existing five waivers were not altered to manufacture a PASS. Its current 23 open records are all individually listed below; none is called an upstream waiver or hidden from the raw report. The full browser checker reports 35 raw FAIL records across its two widths, including repeated design rules and the existing technical/dictionary false positives.

## Corrections and preserved design

- Phone hero order is now identity, title, introduction, actions, sculpture. Both actions are visible in the inspected 320x568 English and 390x844 Turkish first viewports. The sculpture keeps its size and may extend below the fold.
- The rounded language group retains its shape; the selected language uses an underline instead of a third filled button style.
- The process diagram is static and always visible. Its scroll-triggered animation, keyframes and IntersectionObserver were removed. Hero motion, ambient lighting, pause controls and the cursor remain.
- Contact illumination is a CSS pseudo-element with the same dimensions, light and transform/opacity animation. It no longer adds a meaningless DOM panel that the checker can confuse with the action's container. Its offscreen, hidden-document and pause selectors were updated too.
- Two additional no-JavaScript issues were corrected: inactive menu/animation controls are hidden, and the server-rendered shell no longer remains aria-busy forever. The running module owns the temporary busy state.
- Charcoal/warm-white palette, Barlow Condensed/Instrument Sans typography, CC0 abstract sculpture, rounded controls, capability icon hierarchy and typographic contact remain. The primary action is viewing projects. No photographs, extra WebGL contexts, decorative dashboards or invented claims were added to satisfy unrelated kit rules.

## Every original finding

The fixed rows are absent from the new gate findings. Design rows remain visible in the upstream result. Fixed viewport multiples, one universal column start, removal of intentional panel/icon padding, exact kit child markup and a forced additional About picture conflict with this portfolio's responsive composition. The phone hero's natural height is accepted only with its action already visible before the fold.

| Original # | Check | Disposition | Exact target | Correction or rationale |
| --- | --- | --- | --- | --- |
| 1 | scroll-reveal | Corrected | section#about "Hakkımda. Arayüzden veri katmanına. Bir " | Removed the scroll-triggered process-line animation and its observer; all process content is static. |
| 2 | no-visual | Design exception | section#about "Hakkımda." | This is a personal introduction with capability icons, not a product feature screen. An extra photograph or WebGL scene would add unrelated art and download cost. |
| 3 | button-styles | Corrected | (one screen) | Selected language is now indicated by an underline, retaining the rounded group without a third button fill. |
| 4 | button-styles | Corrected | (the page) | Selected language is now indicated by an underline, retaining the rounded group without a third button fill. |
| 5 | section-height | Design exception | section#about "Hakkımda.Arayüzden veri katmanına.Bir we" | The detailed introduction uses its natural content height. A mandatory one/two-viewport height would require clipping copy or adding empty space. |
| 6 | section-height | Design exception | section#projects "Seçili projeler.Arayüz, sistem ve aralar" | Project previews and descriptions determine the section height. A mandatory viewport multiple is not a responsive layout requirement. |
| 7 | section-height | Design exception | footer#contact "Bir sonraki projeyi konuşalım.Bir ekip, " | Contact follows the preceding content in normal document flow; it need not start on a multiple of viewport height. |
| 8 | one-section | Design exception | section#about "Hakkımda.Arayüzden veri katmanına.Bir we" | Adjacent sections can appear together during native smooth scrolling. This portfolio is not a paginated or scroll-snapped presentation. |
| 9 | container-edges | Design exception | main#main > section.hero > div.wrap.hero-layout "Umut KamanoğluFullstack geliştiriciFulls" | The in-flow hero-content wrapper groups text and art separately from the utility link. Exact kit child-class structure is not a semantic or containment requirement. |
| 10 | container-edges | Corrected | footer#contact > div.contact-light | The decorative light is a CSS pseudo-element, rather than a DOM panel beside the content. |
| 11 | container-edges | Corrected | footer#contact > div.wrap "Bir sonraki projeyi konuşalım.Bir ekip, " | The decorative light is a CSS pseudo-element, rather than a DOM panel beside the content. |
| 12 | container-edges | Design exception | div.capabilities > article.capability:nth-of-type(1) > div > h3 "Arayüz" | Capability text is aligned after its icon inside its own column. Forcing it onto the outer page edge would erase the icon/text hierarchy. |
| 13 | container-edges | Design exception | div.wrap > div.work-process > ol.process-steps > li:nth-of-type(1) "AnlamaProblemi, kullanıcıyı ve çözümün s" | The process list is intentionally inset within a bordered panel; it is not a top-level page column. |
| 14 | container-edges | Design exception | div.wrap > div.work-process > div.process-heading > h3 "Nasıl çalışıyorum" | The process heading and steps share the panel padding, rather than the outer page gutter. |
| 15 | row-lines | Design exception | section#about > div.wrap > div.work-process > ol.process-steps "AnlamaProblemi, kullanıcıyı ve çözümün s" | All three process steps align to the padded panel edges. Requiring the outer page edges would remove the panel padding. |
| 16 | split-pair | Design exception | main#main > section.hero > div.wrap.hero-layout > div.hero-content "Umut KamanoğluFullstack geliştiriciFulls" | The hero vertically centers text and sculpture as a composition. Equal top coordinates are not required; collisions and containment are checked independently. |
| 17 | split-pair | Design exception | section#about > div.wrap > div.about-content "Bir web ürününü yalnızca ekranda görünen" | About and hero are distinct compositions, with their own responsive columns. Every right column need not share a single global x coordinate. |
| 18 | split-pair | Design exception | div.wrap > div.project-grid > article.project.project-featured > div.project-info "AtlasÇalışma alanıProjeleri, görevleri v" | Project metadata uses equal columns for its own content. It need not share the sculpture column width. |
| 19 | spill | Corrected | div.wrap > div.closing-call > div.contact-content > a.button.button-primary "E-posta yaz" | The decorative light cannot be interpreted as a content panel; the email action stays within the page gutter. |
| 20 | scroll-reveal | Corrected | section#about > div.wrap > div.work-process "Nasıl çalışıyorum Her adım, bir sonrakin" | Removed the scroll-triggered process-line animation and its observer on phones too. |
| 21 | off-grid | Design exception | div.skills-strip > div.skill-group:nth-of-type(1) > ul > li:nth-of-type(2) "Next.js" | Technology tokens form a wrapping text list, not a fixed-column table. Different token widths naturally produce different start positions. |
| 22 | fold-action | Corrected | div.hero-content > div.hero-text > div.hero-actions > a.button.button-primary | On phones the text and actions precede the sculpture, keeping the primary action in the first viewport. |
| 23 | edge-left | Design exception | #projects p "Arayüz, sistem ve aralarındaki h" | The supporting project line intentionally sits opposite the section heading inside the shared page gutters. |
| 24 | edge-left | Design exception | #about h3 "Arayüz" | The capability heading aligns with the body text after its icon, within its local column. |
| 25 | edge-left | Design exception | #about p "Bileşen sistemleri, erişilebilir" | The capability body aligns with its heading after the icon, within its local column. |
| 26 | edge-left | Design exception | #about h3 "Servisler" | The capability heading aligns with the body text after its icon, within its local column. |
| 27 | edge-left | Design exception | #about p "İş mantığını açıkça ifade eden A" | The capability body aligns with its heading after the icon, within its local column. |
| 28 | edge-left | Design exception | #about h3 "Veri ve altyapı" | The capability heading aligns with the body text after its icon, within its local column. |
| 29 | edge-left | Design exception | #about p "İhtiyaca uygun veri modelleri, s" | The capability body aligns with its heading after the icon, within its local column. |
| 30 | edge-left | Design exception | #about ul "GitDockerRedisCI/CD" | The third technology group belongs to a three-column strip; it is not a two-column page split. |
| 31 | hero-fold | Design exception | section.hero section.hero "Umut KamanoğluFullstack geliştir" | The phone hero may grow below the fold so the sculpture is not cropped or compressed. Its primary action must still be fully visible before the fold. |

The machine-readable counterpart is quality/design-review.json. No entire rule is ignored. A new target, a reappearing fixed record, a failed required behavior check or a missing report fails pnpm quality:review. The three quality-review regression tests verify exact-target matching, regression rejection and failed/missing/errored browser-check rejection. This is a separate project acceptance report; it prints the raw upstream verdict unchanged.

## Build, copy and behavior verification

Production build, ESLint and Astro/TypeScript checks passed. Both TR and EN copy-lint runs have zero FAILs and zero WARNs. The production build retains its warning for the large dynamically imported R3F/three.js chunk; the measured agreed byte budgets still apply. Full production browser checks ran at 1440 and 390px, including reduced motion, JavaScript-disabled content, hover, keyboard focus and forced WebGL fallback. Both browser widths reported zero runtime errors. The no-JavaScript server tag was separately verified to omit aria-busy, with nonfunctional controls hidden in noscript CSS.

| Required behavior check | Full browser result |
| --- | --- |
| collide | PASS |
| off-viewport | PASS |
| spill | PASS |
| cut-text | PASS |
| overlap-text | PASS |
| button-styles | PASS |
| fold-action | PASS |
| a11y-name | PASS |
| focus-visible | PASS |
| focus-ring | PASS |
| focus-hidden | PASS |
| heading-order | PASS |
| menu-toggle | PASS |
| hidden-content | PASS |
| gl-fallback | PASS |
| reduced-motion | PASS |
| loop-pause | PASS |
| nav-current | PASS |
| contrast | PASS |
| text-contrast | PASS |
| scroll-reveal | PASS |

Full-page production screenshots at TR 1440x900, TR 390x844 and EN 320x568 were visually reviewed. Phone text/buttons fit; the desktop sculpture and contact scene retain the approved composition. These screenshots are in .taste-skill/review-*.png. The browser reports are in .taste-skill/reviewed-full/; the gate's report is in .taste-skill/gate/.

## Responsive layout

The layout checker ran at all eight sizes with its default headline stress checks enabled. None has horizontal overflow. Its remaining layout findings are disclosed rather than counted as a clean tool PASS; they concern the documented screen-grid, nested-column and phone hero rules.

| Viewport | Horizontal overflow | Raw layout findings | Finding families |
| --- | --- | ---: | --- |
| 1920x900 | No | 10 | edge-left, screen-height |
| 1440x900 | No | 10 | edge-left, screen-height |
| 1366x768 | No | 11 | edge-left, screen-height |
| 1024x768 | No | 10 | edge-left, screen-height |
| 820x1180 | No | 4 | edge-left, neighbour |
| 768x1024 | No | 4 | edge-left, screen-height |
| 390x844 | No | 9 | edge-left, screen-height, hero-fold |
| 320x568 | No | 9 | edge-left, screen-height, hero-fold |

## Performance

Fresh production measurements used three timing samples per viewport. These are local CPU-browser checks, not field measurements or real-device GPU benchmarks. The shader-enabled SwiftShader run is informational. No dependency or shipped review/test code was added; the review scripts run only in Node. Removing the observer and animation reduces the browser workload.

| Metric | Desktop 1440 | Phone 390 |
| --- | ---: | ---: |
| total transfer | 733 KiB | 725 KiB |
| JS parsed | 777.4 KiB (3 files, 207.2K gz) | 777.4 KiB (3 files, 207.2K gz) |
| layout shift | 0.000 | 0.000 |
| broken requests | 0 | 0 |
| WebGL peak live | 1 | 1 |
| blocking time (WebGL off) | 0 ms | 0 ms |

Parsed JavaScript has a WARN under the kit's generic budget, but stays within the agreed 800 KiB parsed / 215 KiB gzip limits, and transfer stays below 1 MiB. The 408 KiB texture-free model remains at 17,456 triangles; its posters remain transparent. Performance has no FAIL rows. The single WebGL context, adaptive pixel ratio and offscreen/hidden/reduced-motion pauses remain intact.

## Existing upstream waivers

- **shader-lint — _astro/hero-scene.D7qZhzic.js "sampler3D":** This is a built-in GLSL ES 3.00 sampler TYPE in upstream three.js, not an identifier declaration. WebGL2 supports sampler3D; no shader is authored using it as a variable name.
- **shader-lint — _astro/hero-scene.D7qZhzic.js "sampler2DShadow":** This is a built-in GLSL ES 3.00 sampler TYPE in upstream three.js, not a reserved variable name. The material compiles and the forced shader-failure check passes.
- **shader-lint — _astro/hero-scene.D7qZhzic.js "common":** The flagged source is three.js's #include <common> preprocessor directive, which three.js expands before compilation. It is not a GLSL variable declaration. The actual scene renders and shader errors switch to the poster.
- **copy-headings — h2#projects-title "Seçili projeler.":** The English-only noun dictionary rejects Turkish section nouns (projeler and calisma alanlari) and the actual mock project names Atlas, Forma and Orbit. These headings name the projects or section content; the bilingual copy was manually reviewed.
- **moment-none — (the page):** The approved portfolio puts its main motion in a custom React Three Fiber sculpture, with a pause control and restrained project hover transitions. Adding a second kit scene would conflict with the agreed restrained direction.

No new upstream waivers were added. Built-in GLSL types and the common include still render correctly; the Turkish nouns and custom R3F scene remain explicitly explained exceptions to the kit's dictionary/moment convention.

## Retained full-checker warnings

- **cta** (section#projects): a section over 1.5 screens long with no link or button in it
- **copy-buttons** (header.header.nav > div.wrap.header-inner > div.header-controls > a.header-contact): "İletişim" does not start with a verb (book, buy, try, start, get, see...) (and 3 more like it: "Projelerimi gör", "CV’yi indir", "E-posta yaz")
- **copy-actions** ((the page)): the main action "Projelerimi gör" does not read word for word the same in the closing section
- **links** (header.header.nav > div.wrap.header-inner > nav.desktop-nav > a:nth-of-type(3)): "İletişim" goes to #contact, in the footer
- **links** (header.header.nav > div.wrap.header-inner > div.header-controls > a.header-contact): "İletişim" goes to #contact, in the footer
- **links** (nav#mobile-menu > a:nth-of-type(3)): "İletişim" goes to #contact, in the footer
- **nav-labels** (header.header.nav > div.wrap.header-inner > nav.desktop-nav > a:nth-of-type(3)): "İletişim" opens a section headed "Bir sonraki projeyi konuşalım."
- **label-centre** (header.header.nav > div.wrap.header-inner > div.header-controls > a.header-contact): its label sits 24px off-centre (21px of room at the left, 45px at the right)
- **copy-length** (section#about): 1 section over 90 words a screen outside the UI mocks ("Hakkımda." 120); 59 words a screen across the page (258 words in 4.4 screens): a tech page says it in about 80 or fewer
- **progress-bar** (div.atlas-main > div.kanban > div.task-card:nth-of-type(1) > div.progress-track): 3 progress or meter bars on the page, like the one in "a atlas Studio workspace ⌄ ◷ G": the house rules have no drag or progress bars
- **visual-caption** (div.orbit-window > div.orbit-body > div.chart-times > span:nth-of-type(1)): a muted 6px line of 1 row sits 8px under the drawing (svg): it reads as a caption: "09:00"; no caption or description under any image, render or visual (house rule)
- **moment-none** ((the page)): a software page (<meta name="site-kind"> (<meta name="page-type"> says software)) deals no moment: every kind carries one, two on a long page (moments.md)
- **empty-area** (footer#contact): 46% of the section is empty: 32px of empty rows between its content, 42% beside content that covers under half the container, in its 760px of rows (WARN over 35%, FAIL over 50%)
- **skip-link** (div.site-content > header.header.nav > div.wrap.header-inner > a.skip-link:nth-of-type(1)): the first Tab stop is "İçeriğe geç", not a skip link: a keyboard user tabs through the whole nav on every visit
- **cta** (section#about): a section over 1.5 screens long with no link or button in it
- **body-size** (div.hero-content > div.hero-text > div.hero-intro > p): 4 of 6 paragraphs of running text are set under 16px (15px)
- **nav-family** (div.portfolio-shell > div.site-content > header.header.nav): the nav's links come in 2 sizes (13, 16px)

These warnings retain the established choices: footer contact anchors land on the footer, mock projects intentionally lack invented destinations, language controls have language names, sample project UI contains its own progress/chart labels, and the contact typography intentionally leaves calm space. Both locale copy-lint reports remain warning-free.

## Publication limits and assets

The user authorized mock projects, About text, technology lists, CVs and contact data. The email action still targets hello@umut.example; LinkedIn is unavailable and there is no delivery backend or admin panel. Preview metrics describe mock UI, not real achievements. Both routes remain noindex. Real project URLs, contact details, CV, canonical domain, absolute sharing-image URL and hosting remain publication work. No new business facts, testimonials or customer counts were invented; no coined brand search or assumed location was needed.

The CC0 source and processed sculpture/poster notices remain in public/models/LICENSE.txt; font licenses and Unslop attribution remain in the repository. No new stand-in artwork or client asset slot was introduced. Raw reports and working screenshots remain in the ignored .taste-skill directory.
