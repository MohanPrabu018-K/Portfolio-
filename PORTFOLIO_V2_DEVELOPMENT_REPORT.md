# PORTFOLIO V2 (`/flex`) & ROOT (`/`) — DEVELOPMENT REPORT

**Candidate:** Mohan Prabu K · Software Developer & Product Builder
**Initial V2 Build Date:** 22 December 2026
**Milestones & Recognition Update Date:** 24 December 2026
**Status:** `READY FOR LOCAL REVIEW` (local only — nothing committed, pushed, or deployed)

---

## 1. Version Synchronization Scope & Preservation

- **Initial V2 Baseline (22 December 2026):** V1 stayed untouched at `/` during initial V2 creation at `/flex`.
- **Latest Update (24 December 2026):** Per explicit user instruction (*"update both in flex and normal also documents are in this path E:\Portfolio\assets\Archivements"*), the verified milestones, continuous SHE 8-month progression, Professional Recognition showcase (LOR + Experience Certificate), and current FutoGen Software Developer Intern role were implemented symmetrically in **both V2 (`/flex/`) and Normal Root (`/`)** while preserving clean architecture isolation (`fx-` scoped CSS/JS for `/flex`, existing design tokens/components for `/`) and keeping all prior assets, reports, and QA collections (`qa-artifacts/portfolio-final`, `qa-artifacts/flex-v2`) intact.
- **Git & Deployment Safety:** Zero commits, pushes, Cloudflare changes, or deployments were executed.

## 2. Hosting audit & Cloudflare routing readiness

- Repo contains **no** `wrangler.toml` / `wrangler.jsonc` / `package.json` / `.gitignore` — deployment is a Workers Static Assets (or dashboard-configured) site serving the repo root on `portfolio.mohanprabu018.workers.dev`.
- Therefore `flex/index.html` naturally maps to `/flex` and `/flex/` with no config change and **no `assets.base_path` change** (changing `base_path` would risk breaking `/`).
- `flex/index.html` carries `<base href="/flex/">`, so `/flex` (no slash) and `/flex/` both resolve `css/…`, `js/…`, `assets/…` correctly — verified in Chromium for both URL forms (hero, CSS, portrait all load at `/flex`).
- Canonical for V2 is `https://portfolio.mohanprabu018.workers.dev/flex/`; V1 metadata untouched.
- **Before any deploy:** confirm in the Cloudflare dashboard that the static-assets directory is the repo root (if it were a subfolder, adjust the upload root — do not touch production without approval).

## 3. Architecture (all new files under `flex/`)

```
flex/
├── index.html          (single page, semantic landmarks, skip link, JSON-LD Person)
├── css/flex.css        (one scoped stylesheet; every selector is .fx- prefixed)
├── js/flex.js          (one isolated IIFE; fx-prefixed helpers only)
└── assets/
    ├── images/  mohan-professional-cutout.webp, mohan-professional-photo.png  (copies of genuine assets)
    ├── reports/ InternFlow / AgroSense-AI / FPP project-report PDFs (copies)
    └── resume/  Mohan_Prabu_K_Resume.pdf (copy)
```
No framework, no bundler, no new dependencies. Fonts: Inter + Sora + Fraunces italic (Google Fonts, same CDN pattern as V1). Icons: inline SVG sprite defined in the page.

### Confirmed architecture constraints (22 Dec 2026)

1. Personal portfolio website — not a web application.
2. HTML, CSS, Vanilla JavaScript and static assets only.
3. No authentication/login/signup, databases, backend services, API servers, or server-side logic of any kind.
4. Contact uses a `mailto:` link (form prepares an email draft in the visitor's mail app; nothing is sent or stored server-side).
5. Resume and project reports are served as static files (`flex/assets/resume/`, `flex/assets/reports/`).
6. Cloudflare hosting serves the site as static assets.
7. Python's built-in HTTP server is an optional local preview utility only — not part of the site architecture or production dependencies.

## 4. Design system

Light editorial tokens exactly per brief (`#ffffff/#f8faff`, ink `#172033`, accent `#2563eb`, soft shadows, radii 12/18/26). Display type Sora; Fraunces italic used sparingly for editorial accents (years, “bound.”, “something.”). Alternating white / `#f8faff` sections, numbered eyebrows, consistent spacing.

## 5. Components implemented (recreated in vanilla HTML/CSS/JS — inspiration, not copied code)

Inspired by React Bits / Aceternity UI / Magic UI free concepts; no paid components, no copied source, nothing to attribute beyond this note:

| Concept | Where | Behaviour |
|---|---|---|
| Split Text | Hero name | One-time char rise, `aria-label` preserved, unsplit under reduced motion |
| Magnet | Hero CTAs | ±3.5px, fine-pointer only |
| Count Up / Number Ticker | Recruiter snapshot | Once on view; verified values only (4 projects, 3 company projects, 1 system in use, 8.01 CGPA) |
| Spotlight Card | Experience & project cards | Pointer-following glow, desktop only |
| 3D Card / tilt | Portrait, projects, capabilities, building panels | Interpolated, capped, per-element state (building panels fully independent) |
| Logo Loop / Marquee | Skills ticker | 15 verified techs, pause on hover/focus, static under reduced motion |
| Stepper | How I Ship | 6 stages kept separate (01 Understand … 06 Deliver), progress line, arrows/Home/End, vertical on mobile |
| Dock (mobile) | ≤900px bottom dock + More menu | Escape/outside-tap close, arrow keys, safe-area inset, scrollspy active state; desktop keeps top nav only |
| Journey Book | Physical hardcover | Ivory two-page spread, spine/gutter, Contents TOC, dots, Prev/Next, arrows, swipe, single-page mobile; `YOU ARE HERE` **only** on Chapter 06 |
| Signature (custom) | Areas of Interest gateways | Hinged door fronts (hover swings, click/tap pins open with `aria-expanded`), evidence panel inside |
| Signature (custom) | Large-year timeline 2024→2028 | Outlined display years, 2026 highlighted, detailed role cards below |
| Modal | Project reports | Focus trap, Escape/backdrop close, focus restoration; honest disabled demo/GitHub states |

**Skipped, with reasons:** project screenshot carousel (no genuine app screenshots exist — typographic/architecture visuals used instead, no fake dashboards); WebGL/LineSpiral-style backgrounds (performance + light-editorial fit); desktop dock (top nav only on desktop, per brief).

## 6. Section-by-section status

Hero ✓ · Snapshot ✓ · About ✓ · Gateways (5) ✓ · Experience years + 3 roles ✓ · Real-world barcode proof ✓ · Projects (4, with tech `<details>`, contribution, metrics, honest CTAs) ✓ · Inside the Build ✓ · Skills (loop + 8 categories + full-stack drawer) ✓ · Journey Book (7 chapters) ✓ · Currently Building (TaxShield + FPP, independent tilt) ✓ · How I Ship (6) ✓ · What I Build (5) ✓ · Opportunities (6) ✓ · Resume band ✓ · Verify ✓ · Contact (mailto, honest success copy) ✓ · Footer ✓

Content is the verified V1/resume truth: roles & dates (CODTECH Jun–Jul 2025 remote; Flutter Mar–May 2026; Team Lead Jun 2026–Present, paid, 3 projects, FS 3 + DA 2), CGPA 8.01, **R P Sarathy Institute of Technology** (official name confirmed by owner, 22 Dec 2026; applied across all V2 copy, Journey Book Ch.01, and JSON-LD `alumniOf`). Projects/metrics as in V1 config. No invented users, revenue, or deployments; FPP demo “paused”, TaxShield demo/GitHub “unavailable”.

## 7. QA results (executed, Playwright Chromium via bundled Node driver)

Local server `python -m http.server 8765` at repo root. **55/55 checks passed**, 0 console/page errors, 0 failed local assets (`qa-artifacts/flex-v2/qa-results.txt`):

- Hero split/portrait/CTAs, snapshot counters, nav vs dock mutual exclusion
- All 5 gateways open/close + `aria-expanded`; years 2024–2028 present
- 4 projects, honest disabled states, report modal open/Escape/focus
- Stepper click + focused-tab ArrowRight; Book dots/TOC/Prev-Next, `YOU ARE HERE` only Ch.06, back-nav hides it
- Contact validation; reduced-motion behaviour; mobile dock More open/Escape-close/link navigation; mobile book Ch.06
- **Responsive sweep 320/375/390/430/768/900/1024/1280/1440/1920: 0px horizontal overflow on V2 at every width**
- **Version isolation:** V1 at `/` loads at 390 & 1440 with 0px overflow, own `#heroTitle`, no `.fx-` elements; V2 at `/flex` and `/flex/` both render with CSS/portrait loaded

**Two real bugs found & fixed during QA:** (1) Stepper arrow keys now move from the focused tab; (2) `.fx-dock__more{display:grid}` was overriding `[hidden]` so the More menu stayed visible after close — fixed with scoped `[hidden]{display:none!important}`. Also fixed a CSS-specificity bug that made gateway doors transparent (button reset now uses `:where()`), and the TaxShield “0–100” badge wrap.

Screenshots: `qa-artifacts/flex-v2/` (hero, gateways, experience, projects, book Ch.06, stepper, contact, mobile).

## 8. Accessibility & performance

Semantic landmarks, single `h1`, labelled nav/dock/book/stepper, `role=tablist` patterns with keyboard support, modal focus trap + restoration, focus-visible rings, alt text, 44px+ targets, colour contrast (ink on white ≈13:1), `prefers-reduced-motion` disables split/tilt/magnet/marquee/smooth scroll. No Three.js/WebGL, no canvas loops; transform/opacity animations only; below-fold images are the single portrait (above fold, `fetchpriority=high`); all other media are CSS.

## 9. Remaining issues / notes

- None blocking. Low: gateway doorworks on hover+click (desktop) / tap (mobile) — by design; project visuals are typographic because no genuine screenshots exist.
- Institution naming: **resolved** — official name confirmed as “R P Sarathy Institute of Technology” and applied throughout V2. (The V1 comprehensive report text still contains a differing name; V1 left untouched per isolation rules.)

## 10. Local preview

```
cd E:\Portfolio
python -m http.server 8765
# Version 2: http://127.0.0.1:8765/flex/   (also works: /flex)
# Version 1: http://127.0.0.1:8765/
```
Do not deploy until explicit approval.

---

## 11. Milestones & Recognition Update (24 December 2026 — `/flex/` & `/`)

### A. Authoritative Source Documents Inspected
1. `assets/Archivements/Experience Certificate - Mohan Prabu K.pdf` (Issued `14-12-2026`, Swethaa B, Founder & CEO, SHE Software Solutions)
2. `assets/Archivements/Letter of Recommendation - Mohan Prabu K.pdf` (Issued `14-12-2026`, Swethaa B, Founder & CEO, SHE Software Solutions)
3. `assets/Archivements/FutoGen_Tech_Internship_Offer_Letter_2026_Mohan_Prabu_K.pdf` (Offer Ref checked internally; joining date `25-NOV-2026`, Software Developer Intern, IT Dept, Work from Home, Flexible working hours)

### B. New Assets Added (Static Assets Only, Unaltered Content)
- Rendered `Letter of Recommendation - Mohan Prabu K.pdf` directly via PyMuPDF (`192 DPI`, crisp lossless-grade WebP `1588 × 2246` px, `299,404` bytes, natural portrait aspect ratio, letter/signature/logo unmodified) to:
  - `flex/assets/recognition/lor-she-software-solutions.webp`
  - `assets/recognition/lor-she-software-solutions.webp`
- Copied unaltered official Experience Certificate PDF (`244,094` bytes) to:
  - `flex/assets/recognition/experience-certificate-she-software-solutions.pdf`
  - `assets/recognition/experience-certificate-she-software-solutions.pdf`
- Kept `E:\Portfolio\assets\Archivements/` original files completely intact; never copied `FutoGen_Tech_Internship_Offer_Letter_2026_Mohan_Prabu_K.pdf` into public assets.

### C. Experience, Timeline, Journey Book & Recognition Updates
- **SHE Software Solutions (Continuous 8-Month Progression):** Presented as ONE unified organization card (`02 March 2026 – 31 October 2026 · 8 Months Completed`) containing two linked progression roles (`Flutter Developer Intern`, `02 March 2026 – 31 May 2026`, Mobile Application Development -> `Team Lead Intern`, `01 June 2026 – 31 October 2026`, Web Application Development, promoted on performance).
- **FutoGen Technologies Private Limited (Current Internship):** Added prominent current role (`25 November 2026 – Present`, `Software Developer Intern`, IT Department, Work from Home (Remote), Flexible Hours, 6-month internship) in Hero, Snapshot, About, Experience cards, 2026 Timeline (after Oct SHE completion), Journey Book Ch 06, and Currently Working & Building (`#fx-building` / `#building`).
- **Professional Recognition Section (`#fx-recognition` / `#recognition`):**
  - **Primary Showcase:** Two-column editorial layout featuring the framed portrait LOR image on the left (neutral/dark frame, soft layered depth, subtle hover depth on fine pointers, outside `Official LOR · 14 December 2026` badge) and Recommender details (`Swethaa B`, `Founder & Chief Executive Officer`, `SHE Software Solutions`), highlights, and `View Full Letter` trigger on the right.
  - **LOR Lightbox (`#fxLorModal` / `#lorModal`):** Full-size high-resolution viewer with close `×` inline SVG, backdrop click-outside dismissal, `Escape` key handler, `Tab`/`Shift+Tab` focus trap, background scroll lock (`overflow: hidden`), trigger focus restoration, and responsive centered viewport fitting (`390px` & `1440px`).
  - **Supporting Credential Card:** Secondary `INTERNSHIP COMPLETION CERTIFICATE` bar providing direct `View Certificate` and `Download Certificate` PDF links.
- **Career Timeline & Journey Book:** Preserved large-year timeline and 7-chapter physical hardcover Journey Book (`YOU ARE HERE` exclusively on Chapter 06, `R P Sarathy Institute of Technology` preserved throughout, Ch 03/04 updated with SHE dates & recognition, Ch 06 updated with FutoGen internship + active TaxShield & FPP builds).
- **Navigation Integration:** Added `Recognition` desktop link (`<= 46px` single-line across `1024px–1920px`) and `Recognition & LOR` in both Mobile Dock `More` menus (`<= 900px`) plus unified scrollspy coverage.

### D. Confidentiality & Privacy Verification
- Verified zero exposure of offer reference number (`FGT/INT/2026/090634`), residential street address, personal phone numbers from letters, monthly stipend, reporting manager identity, Europe/foreign client engagement details, or internal technologies/codebases across all 6 source files (`Select-String` exit 0, 0 matches) and runtime text checks in Chromium.

### E. Executed QA, Responsive, Accessibility & Regression Checks (`qa-artifacts/milestones-20261224/`)
- **Static Checks:** `node --check script.js` (PASS), `node --check flex/js/flex.js` (PASS), `static_verify_dom.py` (`92` HTML IDs, `0` dupes, `58` JS refs, `21` `#links`, `8` assets -> PASS), `static_verify_css.py` (`52` tokens, `38` used vars, `0` unresolved -> PASS), confidentiality scan (`0` matches -> PASS).
- **Playwright Chromium QA Suite (`qa_both_v1_v2.js`): `27 passed, 0 failed`** (`0` console errors, `0` page errors, `0` local HTTP >= 400 errors):
  - Verified `/flex` (no slash) & `/flex/` base resolution, LOR image `1588×2246` aspect ratio preservation (`ratioDiff < 0.00001`), Experience Certificate PDF HTTP `200` (`244,094` bytes) in both `/flex/` & `/`.
  - Verified LOR Lightbox open, scroll lock, `Tab` focus trap, `Escape` dismissal + focus restoration, and backdrop dismissal in both `/flex/` & `/`.
  - Verified 7-chapter Journey Book (`YOU ARE HERE` strictly Ch 06), 6-stage `HOW I SHIP` Stepper (`Understand` .. `Deliver`, keyboard wrap), Count Up `8.01` 2-decimal precision, Contact Form `mailto:` draft status (`"Your email draft is ready. Please review and send it from your email application."`), Mobile Dock `More -> Recognition & LOR` navigation, and `prefers-reduced-motion` static fallback on both `/flex/` & `/`.
  - **Responsive Sweep across all 10 viewports (`320, 375, 390, 430, 768, 900, 1024, 1280, 1440, 1920` px) for BOTH `/flex/` and `/`:** `0px` horizontal overflow, `0` clipped headings, single-line desktop nav (`1024–1920`), `900px` Dock/desktop nav mutual exclusion.
  - **Visual Screenshot Audit:** Visually inspected PNG renders in `qa-artifacts/milestones-20261224/` (`flex-experience-1440.png`, `flex-recognition-1440.png`, `flex-lor-lightbox-1440.png`, `flex-recognition-390.png`, `flex-lor-lightbox-390.png`, `flex-book-ch6-1440.png`, `root-experience-1440.png`, `root-recognition-1440.png`, `root-lor-lightbox-1440.png`, `root-recognition-390.png`, `root-lor-lightbox-390.png`, `root-book-ch6-1440.png`). Caught and fixed root Lightbox transition transparency/z-index bleed at `390px`, offline Boxicons close-button icon omission, `.skip-link` scroll visibility, and `IntersectionObserver` reveal threshold lag (`threshold: 0.01` + instant reveal on `#hash` anchor clicks) before re-running QA (`27/27`).

### F. Remaining / Not-Performed Scope
- External Google Fonts / Boxicons CDN stylesheets are stubbed in offline Chromium sandbox (`200 OK` empty CSS); critical interactive controls (Mobile Dock, Book arrows, Back-to-top, Lightbox close, Recognition buttons) use inline SVGs with zero CDN dependency.
- Production deployment, Cloudflare config changes, and Git commit/push were intentionally not performed pending explicit review.

---

## 12. Journey Book 3D Page-Turn Upgrade (Portfolio V2 `/flex` Only)

### A. Architecture & Isolation Scope
- **Isolation:** Modified only Portfolio V2 files (`flex/index.html`, `flex/css/flex.css`, `flex/js/flex.js`), `qa-artifacts/flex-book-3d/`, and this development report. Root `/` (`index.html`, `style.css`, `script.js`) was not modified in this upgrade (pre-existing milestone updates in `/` remain untouched locally).
- **Turning Leaf Markup (`flex/index.html`):** Added `.fx-book__receive-shadow` inside `#fxBookRightLeaf` and an inert `aria-hidden="true"` turning sheet `#fxBookSheet` containing `.fx-book__sheet-face--front.fx-book__page` (`#fxBookSheetFront`, using classes rather than duplicate IDs) and `.fx-book__sheet-face--back` (warm ruled ivory verso surface with `PORTFOLIO CHRONICLE` / `FOLIO VERSO` / `MOHAN PRABU K`).
- **3D Page-Turn Styling (`flex/css/flex.css`):** Enabled real 3D spread depth (`perspective: 2200px; transform-style: preserve-3d;`, removing `overflow: hidden` from `.fx-book__spread` so Chromium preserves 3D child transforms while corner rounding remains on inner leaves/sheet faces). Added `backface-visibility: hidden` verso rendering, `740ms cubic-bezier(.32,.08,.24,1)` keyframes (`fxFlipForward`, `fxFlipBackward`) with subtle page lift/curvature (`skewY(-1.8deg)`/`skewY(1.2deg)`, `translateZ(22px)`), dynamic gutter/cast shadows (`fxReceiveFwd`, `fxReceiveBwd`), and subtle sheen (`fxSheetGlintFwd`, `fxSheetGlintBwd`). Preserved hardcover `#7c5a3a`, stitched spine, page edges, and ivory paper `#fffefa`.
- **Directional & Interruption-Safe JS (`flex/js/flex.js`):** Upgraded `fxBook()` (`FLIP_MS = 740`) with `populatePage()`, `populateSheetFront()`, `syncChrome()`, and `finishFlip()` (cancels prior timer, commits `committedIdx` cleanly on `animationend`, `780ms` timeout fallback, or rapid click). Forward navigation (`dir >= 0`) reveals the incoming chapter on `#fxBookPage` underneath while `#fxBookSheet` turns outgoing content right-to-left (`0deg → -180deg`); backward navigation (`dir < 0`) sweeps `#fxBookSheet` left-to-right (`-180deg → 0deg`) with incoming content onto the right leaf before committing on settle. Wired across Desktop/Mobile Prev/Next buttons, TOC selection, Dots, page-edge clicks, `ArrowLeft`/`ArrowRight`, and mobile swipe gestures.
- **Responsive & Accessibility Fallbacks:** Under `@media (max-width: 900px)`, single-page mode adapts the turn to `0deg → -124deg` fading cleanly from `70%` to `100%` to eliminate horizontal overflow; under `@media (prefers-reduced-motion: reduce)` (`reduced()`), `#fxBookSheet` and `.fx-book__receive-shadow` remain disabled and chapters switch instantaneously.

### B. Executed Verification Results
- **Syntax & Git Hygiene:** `node --check flex/js/flex.js` -> PASS (`exit 0`); `git diff --check` -> PASS (`exit 0`, trailing LF/CRLF warnings only on pre-existing root files).
- **Focused 3D Page-Turn Playwright QA (`qa_flex_book_3d.js`): `9 passed, 0 failed` (`exit 0`):**
  1. `Desktop Forward Turn`: `preserve-3d`, `backface-visibility: hidden`, `0.74s` `rotateY` turn & clean settle to `Exploring Blockchain`.
  2. `Desktop Backward Turn`: left-to-right flip & clean settle back to Chapter 01.
  3. `Direct Chapter Selection`: TOC forward & Dot backward selections trigger proper directional flips.
  4. `Rapid Repeated Navigation`: burst forward & burst backward clicks leave zero stuck overlays and exact final states (`burstFwd=06 / 07`, `burstBwd=04 / 07`).
  5. `All 7 Chapters & Keyboard Nav`: `ArrowRight` navigation works and `YOU ARE HERE` appears exclusively on Chapter 06.
  6. `Runtime Errors (Desktop)`: `0` console errors, `0` page errors, `0` HTTP errors.
  7. `Mobile (390px)`: single-page Prev/Next + touch swipe turn, active mid-flip turning leaf, and clean Chapter 06 settle.
  8. `Responsive Mid-Flip Overflow`: `0px` horizontal overflow mid-turn across `320`, `390`, `768`, `900`, and `1024px`.
  9. `Reduced Motion`: instant synchronous chapter transition with 3D sheet remaining `hidden: true`.
- **Full Dual-Portfolio Regression Suite (`qa_both_v1_v2.js`): `27 passed, 0 failed` (`exit 0`):**
  - Note on initial test wait: the first run reported `26 passed, 1 failed` (`Flex Journey Book`) solely because the pre-existing test used a `300ms` settle wait from before the `740ms` animation, reading `#fxBookPage` mid-backward-turn before Chapter 06 landed; after updating the test wait in `qa_both_v1_v2.js` to `850ms`, re-running verified `[PASS]` (`fxHere=[false,false,false,false,false,true,false]`, `hasFutoGen=true`), with `0` console/page/HTTP errors and `0px` horizontal overflow across all 10 viewports (`320–1920px`) on both `/flex/` and `/`.
- **Before / After Screenshot Evidence (`qa-artifacts/flex-book-3d/`):**
  - Baseline: `before-desktop-1440.png`, `before-mobile-390.png`
  - Desktop After: `after-flip-fwd-mid-1440.png` (showing mid-turn ruled verso curl over spine and Ch 02 beneath), `after-flip-bwd-mid-1440.png`, `after-settled-ch6-1440.png`, plus `qa-artifacts/milestones-20261224/flex-book-ch6-1440.png`
  - Mobile After: `after-mobile-mid-flip-390.png` (showing Ch 01 paper curling over Ch 02), `after-mobile-390.png` (Ch 06 `YOU ARE HERE` settled with bottom Dock)

---

## 13. Journey Book 3D Page-Turn Upgrade (Normal Portfolio `/` Only)

### A. Architecture & Isolation Scope
- **Strict Scope Isolation:** Modified only Normal Portfolio root `/` files (`index.html`, `style.css`, `script.js`), `qa-artifacts/root-book-3d/`, and this development report. Zero changes were made to `/flex/`. Zero commits, pushes, Cloudflare changes, or deployments were performed.
- **Turning Leaf Markup (`index.html`):** Added `id="bookSpread"` on `.book__spread`, `id="bookRightLeaf"` on `.book__leaf--right`, `.book__receive-shadow` inside `#bookRightLeaf`, and an inert `aria-hidden="true"` turning sheet `#bookSheet` (`hidden`) containing `.book__sheet-face--front.book__page` (`#bookSheetFront`, zero duplicate IDs) and `.book__sheet-face--back` (`PORTFOLIO CHRONICLE` / `FOLIO VERSO`, ruled verso lines, `Mohan Prabu K`, `ii`).
- **3D Transform, Verso & Cascade Fix (`style.css`):** Preserved the `.84fr 4px 1.16fr` spread layout while upgrading `.book__spread` to `perspective: 2200px; transform-style: preserve-3d;` (removing `overflow: hidden` so Chromium preserves 3D transforms and adding `#journey { overflow-x: clip }`), applying paper radii on inner leaves/sheet faces, flattening `.book__leaf--right` (`transform: translateZ(0)`), and scoping transparent reset rules to `.book__leaf > .book__page` so `#bookSheetFront` retains its opaque ivory paper gradient and padding. Added `backface-visibility: hidden`, `740ms cubic-bezier(.32,.08,.24,1)` keyframes `bookFlipForward` / `bookFlipBackward` with subtle page lift/curvature (`skewY(-1.8deg)` / `skewY(1.2deg)`, `translateZ(22px)`, and progressive `scaleX(.84)` → `scaleX(.73)` on verso landing inside the narrower left leaf), cast shadows (`bookReceiveFwd`, `bookReceiveBwd`), and specular glints (`bookSheetGlintFwd`, `bookSheetGlintBwd`). Adapted mobile (`<= 767px`, `left: 4px`) with `bookFlipForwardMob` / `bookFlipBackwardMob` (`0deg → -124deg`, `translateZ(14px)`, fading across `70%–100%`) and disabled `#bookSheet` / `.book__receive-shadow` under `prefers-reduced-motion: reduce`.
- **Directional & Interruption-Safe Controller (`script.js`):** Upgraded `initBook()` (`FLIP_MS = 740`) with `applyRole()`, `populatePage()`, `populateSheetFront()`, `syncChrome()`, and `finishFlip()` (cancelling pending timers and committing `committedIdx` on `animationend`, `780ms` timeout fallback, or rapid clicks). Wired across Desktop/Mobile Prev/Next buttons, TOC selection, dots, page-edge clicks, `ArrowLeft`/`ArrowRight` (skipping active form fields), and mobile swipe gestures on `#bookSpread`, keeping all 7 chapters and `YOU ARE HERE` exclusively on Chapter `06` while switching synchronously under `prefersReducedMotion()`.

### B. Executed Verification & Screenshot Audit
- **Static & Git Hygiene Checks:** `node --check script.js` -> PASS (`exit 0`); `git diff --check` -> PASS (`exit 0`, trailing LF/CRLF warnings only on working copy files).
- **Focused Root 3D Page-Turn QA (`qa_root_book_3d.js`): `9 passed, 0 failed` (`exit 0`):**
  1. `Desktop Forward Turn`: `preserve-3d`, `backface-visibility: hidden`, `0.74s` `rotateY` flip & clean settle to `Exploring Blockchain`.
  2. `Desktop Backward Turn`: left-to-right flip & clean settle to Chapter `01`.
  3. `Direct Chapter Selection`: TOC forward & Dot backward trigger directional flips.
  4. `Rapid Repeated Navigation`: burst forward/backward clicks leave zero stuck overlays and exact final states (`burstFwd=06 / 07`, `burstBwd=04 / 07`).
  5. `All 7 Chapters & Keyboard Nav`: `ArrowRight` / `ArrowLeft` work and `YOU ARE HERE` appears exclusively on Chapter `06`.
  6. `Runtime Errors (Desktop)`: `0` console errors, `0` page errors, `0` HTTP errors.
  7. `Mobile (390px)`: single-page Prev/Next + forward/backward touch swipe turns, active opaque mid-flip leaf, and clean Chapter `06` settle.
  8. `Responsive Mid-Flip Overflow`: `0px` horizontal overflow mid-turn across `320`, `375`, `390`, `430`, `767`, `768`, `900`, and `1024px`.
  9. `Reduced Motion`: instant chapter switch with `#bookSheet` disabled (`hidden: true`).
- **Full Dual-Portfolio Regression Suite (`qa_both_v1_v2.js`): `27 passed, 0 failed` (`exit 0`):**
  - Updated root's Chapter `06` backward settle wait in `qa_both_v1_v2.js` from `300ms` to `850ms` to accommodate the `740ms` backward turn; all `27` checks passed across both `/` and `/flex/` (`0` console/page/HTTP errors, `0px` overflow across 10 viewports `320–1920px`).
- **Before / After Screenshots (`qa-artifacts/root-book-3d/`) & Visual Fix:**
  - Initial mobile mid-flip screenshot audit caught `.book__page`'s transparent cascade making `#bookSheetFront` translucent over the underlying page; scoping the reset to `.book__leaf > .book__page` and flattening `.book__leaf--right` resolved it completely before re-running all tests (`9/9` + `27/27`).
  - Baseline: `before-desktop-1440.png`, `before-mobile-390.png`
  - Desktop After: `after-flip-fwd-mid-1440.png`, `after-flip-verso-mid-1440.png`, `after-flip-bwd-mid-1440.png`, `after-settled-ch6-1440.png`, plus `qa-artifacts/milestones-20261224/root-book-ch6-1440.png`
  - Mobile After: `after-mobile-mid-flip-390.png`, `after-mobile-390.png`

**Final Release Readiness Status: `READY FOR LOCAL REVIEW` (No commit, push, or deployment performed)**
