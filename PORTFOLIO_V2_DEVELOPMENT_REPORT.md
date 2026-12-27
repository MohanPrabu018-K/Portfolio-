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

---

## 14. Intelligent Authority Colour Transformation — V2 `/flex` Only (26 Dec 2026)

Colour-system-only update. Modified: `flex/css/flex.css` (tokens + component colours) and one colour literal in `flex/js/flex.js` (deep-link highlight `rgba(37,99,235,.4)` → `rgba(53,99,233,.4)`). `flex/index.html` required no colour changes (`theme-color` already `#ffffff`). Root Normal Portfolio (`index.html`, `style.css`, `script.js`) **completely unchanged** — verified by `git diff` showing only `flex/` files. No commit, push, or deployment performed (local visual review only).

### A. Centralized token system (exact palette)

```css
--fx-white:#ffffff;  --fx-navy:#14213d;   --fx-cobalt:#3563e9;
--fx-teal:#16877a;   --fx-gold:#c5a66a;   --fx-slate:#64748b;
--fx-border:#e8ecf3;
```
Legacy aliases repointed: `--fx-bg/--fx-surface/--fx-elev:#ffffff`, `--fx-ink:#14213d`, `--fx-muted:#64748b`, `--fx-accent:#3563e9`. Tints derived from palette colours at low alpha (`--fx-accent-soft:rgba(53,99,233,.07)`, `--fx-accent-border:rgba(53,99,233,.32)`, `--fx-teal-soft/-border`); shadows retinted to navy `rgba(20,33,61,…)` / cobalt `rgba(53,99,233,…)` (no blind replacement inside the Journey Book ivory/brown paper system).

### B. Application highlights

- **Pure white everywhere:** `.fx-section`, `.fx-snapshot`, hero and tinted sections are now solid `#FFFFFF` (tinted sections keep a `Border Grey` top/bottom separator instead of the old `#f8faff` wash); section/component gradients (hero, recognition, featured/SHE cards, resume band, project visuals, portrait arch, gateway stage/door) flattened to solid white or cobalt tint.
- **Hero:** navy name/headings, cobalt `&`/keywords/CTAs, slate body, white secondary CTA with navy border, teal live dots, cobalt-tint arch with cobalt/teal orbs.
- **Snapshot:** navy values, cobalt count-up numbers (`[data-fx-count]`), teal hover.
- **Gateways:** white doors, cobalt handles/numbers/hints; revealed interiors now solid **Midnight Navy** (was blue gradient).
- **Experience/Timeline:** navy headings, cobalt featured year/markers, teal year-list bullets, white cards.
- **Recognition/LOR:** white section, white document frame with slate border + navy shadow; **Champagne Gold seal** (gold pill, navy text/dot) and gold top rule on the Experience Certificate card; cobalt “View Full Letter” button. Actual LOR image/PDF untouched.
- **Projects/Skills/Stepper/Opportunities:** navy headings, cobalt actives/tags/timeline/stepper, teal supporting indicators (flow terminal pill, snapshot hover, dots/bullets).
- **Journey Book:** warm ivory `#fffefa/#fdf6e7` paper, brown hardcover, folio gold-browns and 740ms 3D page-turn **unchanged**; only token-driven accents (role text, `YOU ARE HERE` pill, dots/progress) picked up cobalt automatically.
- **Nav/Dock/Footer:** white surfaces, navy text/icons, cobalt active states, Border Grey separators. Dock labels changed slate → navy per brief.

### C. Accessibility (computed)

Contrast on white: Navy **15.97:1**, Cobalt **5.11:1**, Slate **4.76:1** (all WCAG AA pass for text); Teal **4.39:1** and Gold **2.32:1** are used decoratively only (dots, bullets, borders, tint fills, seal background) — never as body text; seal text is Navy on Gold = **6.87:1**. Semantic success/error colours retained. Focus-visible, keyboard nav, and reduced-motion behaviour unchanged (no JS logic touched except the one colour literal).

### D. QA (executed locally, Chromium, `qa-artifacts/flex-colour-20261226/`)

**All checks passed, 0 failures:** exact token values; every `main section` computed background = pure white `rgb(255,255,255)`; LOR seal gold/navy computed colours; book ivory paper retained + forward 3D turn + Ch.06 `YOU ARE HERE`; gateway open; LOR lightbox open/Escape; mobile Dock visible; **0px horizontal overflow at 320/375/390/430/768/900/1024/1280/1440/1920**; 0 console/page errors; 0 failed local assets. Screenshots: `colour-hero-1440.png`, `colour-recognition-1440.png`, `colour-recognition-390.png`, `colour-gateways-1440.png`, `colour-projects-1440.png`, `colour-book-ch6-1440.png`, `colour-mobile-390.png` — visually compared against the previously deployed V2 (tinted sections, `#2563eb` blue accents, blue-gradient gateway interiors, navy/amber LOR seal, ivory-tinted LOR frame): new look is uniformly pure white with navy typography, cobalt interaction, restrained teal, and gold reserved for recognition.

**Colour Transformation Status: `READY FOR VISUAL REVIEW` (local only — no commit, push, or deployment)**

---

## 15. Royal Blue × Crimson Palette — V2 `/flex` Only (27 Dec 2026)

Colour refinement replacing the §14 Intelligent Authority palette. Modified: `flex/css/flex.css` (tokens + component colours), one colour literal in `flex/js/flex.js` (deep-link highlight → `rgba(36,71,168,.4)`). `flex/index.html` unchanged (theme-color already `#ffffff`). Root Normal Portfolio completely unchanged (`git diff` on root files/assets empty). No commit, push, or deployment.

### A. Exact tokens

```css
--fx-white:#ffffff;      --fx-royal-blue:#2447a8;  --fx-crimson:#c73550;
--fx-navy:#172554;       --fx-slate:#64748b;       --fx-border:#e8ecf3;
--fx-accent:#2447a8;     /* alias → Royal Blue */
--fx-accent-soft:rgba(36,71,168,.07);  --fx-accent-border:rgba(36,71,168,.32);
--fx-crimson-soft:rgba(199,53,80,.09); --fx-crimson-border:rgba(199,53,80,.45);
```
Old cobalt/teal/gold tokens and literals (`#3563e9`, `#16877a`, `#c5a66a`, `#14213d`) fully removed; shadows retinted to navy `rgba(23,37,84,…)` / royal `rgba(36,71,168,…)` / crimson `rgba(199,53,80,…)` (Journey Book ivory/brown paper system untouched).

### B. Application

- **Royal Blue:** primary buttons (white text; hover darkens to Midnight Navy), active nav/dock/stepper states, links, tags, snapshot numerals, timeline featured year, portrait arch tint, logo mark.
- **Secondary buttons:** white background, Royal Blue border + text, Royal tint hover.
- **Crimson (selective):** live/status dots, snapshot-card hover tint, timeline list bullets, real-world flow terminal pill, portrait teal-orb→crimson tint, certificate card top rule, and the **LOR seal** (crimson pill, white text/dot) — all small badges/indicators, never large fills.
- **Midnight Navy:** headings, strong text, hero name, gateway interiors (solid navy behind white doors), barcode bars.
- **Cool Grey/Border Grey:** supporting text, separators, card borders. All section backgrounds remain solid `#FFFFFF`.
- **Journey Book:** ivory paper, brown hardcover, folio detailing, 740ms 3D turns, and Ch.06-only `YOU ARE HERE` preserved; token-driven accents (role line, badge, dots, progress) now resolve to Royal Blue.
- **Bug fixed during QA:** `.fx-body a{color:inherit}` (0,1,1) outranked single-class `.fx-btn--*` colour rules, rendering anchor-button text navy (invisible on royal). Button colour rules raised to `.fx-body .fx-btn--primary/--secondary/--ghost/--link` specificity — verified computed white-on-royal and royal-on-white.

### C. Contrast (computed, on white)

Royal Blue **8.26:1** · Crimson **5.18:1** · Midnight Navy **14.69:1** · Cool Grey **4.76:1** — all WCAG AA pass for text; crimson is additionally reserved for badges/indicators per brief. Semantic success/error colours retained.

### D. QA (executed locally, Chromium, `qa-artifacts/flex-royal-20261227/`)

**All checks passed, 0 failures:** exact token values; every section pure white; primary button royal/white and secondary white/royal computed styles; crimson LOR seal; gateway open; book ivory + forward/backward 3D turns + Ch.06 `YOU ARE HERE`; LOR lightbox open/Escape; certificate/resume/report PDFs HTTP 200; contact validation; mobile Dock; reduced-motion instant book turn; **0px horizontal overflow at 320/375/390/430/768/1024/1280/1440/1920**; 0 console/page errors; 0 failed local assets. Screenshots: `royal-hero-1440.png`, `royal-recognition-1440.png`, `royal-gateways-1440.png`, `royal-projects-1440.png`, `royal-book-ch6-1440.png`, `royal-mobile-390.png`.

**Royal Blue × Crimson Status: `READY FOR VISUAL REVIEW` (local only — no commit, push, or deployment)**

---

## 16. Restoration of Intelligent Authority Palette — V2 `/flex` Only (27 Dec 2026)

Per explicit instruction, the Royal Blue × Crimson experiment (§15) was **fully reverted** to the previous approved Intelligent Authority palette. Modified: `flex/css/flex.css`, one colour literal in `flex/js/flex.js` (`rgba(36,71,168,.4)` → `rgba(53,99,233,.4)`). Root Normal Portfolio untouched; no commit, push, or deployment.

- **Tokens restored exactly:** `--fx-white:#ffffff; --fx-navy:#14213d; --fx-cobalt:#3563e9; --fx-teal:#16877a; --fx-gold:#c5a66a; --fx-slate:#64748b; --fx-border:#e8ecf3` (plus Dec 26 aliases/tints/shadows). Verified zero remnants of `#2447A8/#C73550/#172554`, `royal/crimson` token names, or their RGBA forms in `flex/index.html`, `flex/css/flex.css`, `flex/js/flex.js`.
- **Components restored:** Cobalt primary buttons/actives/tags/stepper, navy-outlined secondary buttons, teal live dots/timeline bullets/flow terminal/snapshot hover, **Champagne Gold LOR seal** (gold pill, navy text) + gold certificate rule, navy gateway interiors and barcode, cobalt-tint portrait arch with cobalt/teal orbs. All section backgrounds remain solid `#FFFFFF`; Journey Book warm ivory paper + 3D page-turn unchanged.
- **Exactness note:** the Dec 27 button-specificity change was also reverted, restoring the Dec 26 appearance pixel-for-pixel (including navy button text on cobalt as seen in the Dec 26 screenshots). No visual improvements were layered on top.
- **QA (executed locally, Chromium):** reran the §14 suite — **all checks passed, 0 failures**: exact token values; all section backgrounds pure white; gold/navy LOR seal computed colours; gateway open; book ivory + forward 3D turn + Ch.06 `YOU ARE HERE`; LOR lightbox open/Escape; mobile Dock; **0px horizontal overflow at 320/375/390/430/768/900/1024/1280/1440/1920**; 0 console/page errors; 0 failed local assets. Screenshots regenerated in `qa-artifacts/flex-colour-20261226/` and visually matched against the Dec 26 originals (hero, recognition, gateways, projects, book, mobile).

**Restoration Status: `READY FOR VISUAL REVIEW` (local only — no commit, push, or deployment)**

---

## 17. V2 Promotion to Root + `/flex` Reserved for V3 (27 Dec 2026)

Local migration only — **no commit, push, or deployment**. Cloudflare configuration untouched (Workers static assets from repo root serve `/` and subdirectories as before).

- **Pre-migration backup (outside asset root):** `C:\Users\mohan\AppData\Local\Temp\opencode\portfolio-premigration-20261227-144533` — 116 files (complete pre-migration root portfolio, `/flex/` V2, all assets incl. private originals, QA artifacts, reports, `.gitignore`) with `MANIFEST-SHA256.txt`; root and flex `index.html` hashes verified identical to sources.
- **Migrated to root (exact V2 source, Intelligent Authority palette):** `flex/index.html` → `index.html`, `flex/css/flex.css` → `css/flex.css`, `flex/js/flex.js` → `js/flex.js` (CSS/JS byte-identical copies, hash-verified). All V2 assets were already byte-identical at root `assets/` (portrait cutout/photo, LOR WebP, Experience Certificate PDF, resume PDF, 3 project reports — SHA-256 verified pairwise), so no asset content changed.
- **Path updates (validated per reference, no blind replacement):** removed `<base href="/flex/">`; canonical and `og:url` → site root; `og:image` → `/assets/images/…`; `<title>` suffix “— Flex” removed. All other references were already root-relative (`css/flex.css`, `js/flex.js`, `assets/…`, `#fx-…` anchors, JS report paths) and resolve unchanged from `/`. No `/flex/` references remain in root HTML/CSS/JS. Visible copy preserved verbatim (incl. footer “Flex edition” line).
- **Superseded root files removed after backup:** old Normal `style.css`, `script.js` (V2 uses `css/`+`js/`). Preserved intentionally: root `assets/` extras (V1 SVGs, resume HTML/DOCX, `.gitkeep`s), both MD reports, `qa-artifacts/` (all collections), `.gitignore`, and local-only `assets/Archivements/` originals (incl. FutoGen offer letter — never referenced by any page, verified by scan).
- **`/flex/` emptied** only after root QA passed: removed `flex/index.html`, `flex/css/`, `flex/js/`, `flex/assets/`; left `flex/.gitkeep` reserving the clean V3 workspace. Locally `GET /flex/` no longer serves any portfolio (directory listing only; Cloudflare will 404 with no index).
- **QA (executed locally, Chromium, `qa-artifacts/migration-20261227-1449/`): all checks passed, 0 failures** — exact Intelligent Authority tokens; all sections pure white; gold LOR seal; gateway open; book ivory + forward 3D turn + Ch.06 `YOU ARE HERE`; LOR lightbox open/Escape; mobile Dock; **0px horizontal overflow at 320/375/390/430/768/900/1024/1280/1440/1920**; 0 console/page errors; 0 failed local assets. Explicit probes: `/css/flex.css`, `/js/flex.js`, portrait, LOR WebP, certificate PDF, resume PDF, and all 3 project-report PDFs return HTTP 200 from root. Migrated-root hero screenshot visually identical to approved V2 (`qa-artifacts/flex-colour-20261226/colour-hero-1440.png`).

**Migration Status: `READY FOR APPROVAL` (local only — awaiting explicit approval before GitHub push / production deployment)**
