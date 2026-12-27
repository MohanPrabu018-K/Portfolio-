/* Flex (Version 2) — isolated IIFE. Prefix fx everywhere; never touches Version 1. */
(() => {
"use strict";
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- config ---------- */
const FX_PROJECTS = {
  internflow: { title:"InternFlow", live:"", github:"https://github.com/MohanPrabu018-K/Internflow", report:"assets/reports/InternFlow-Project-Report.pdf", reportStatus:"available" },
  taxshield: { title:"TaxShield", live:"", github:"", report:"", reportStatus:"coming-soon" },
  agrosense: { title:"AgroSense AI", live:"", github:"https://github.com/MohanPrabu018-K/Agro-Sense-AI-", report:"assets/reports/AgroSense-AI-Project-Report.pdf", reportStatus:"available" },
  fpp: { title:"FPP", live:"", github:"https://github.com/MohanPrabu018-K/Faculty-Patent-Collection-and-Verification-Portal", report:"assets/reports/FPP-Project-Report.pdf", reportStatus:"available" }
};
const FX_REPORTS = {
  internflow: { title:"InternFlow — Project Report", body:`<p><strong>AI-Powered Internship Recruitment SaaS (Completed).</strong> Next.js + React + TypeScript system managing the full recruitment lifecycle — candidate pipeline, assessments, interviews, offer letters, analytics, and AI-assisted screening over PostgreSQL/Prisma with NextAuth RBAC.</p><ul><li>22 routes · 15 Prisma models · Vitest passing · 0 build errors</li><li>Repository: github.com/MohanPrabu018-K/Internflow</li></ul><p><strong>Full report (PDF):</strong> <a href="assets/reports/InternFlow-Project-Report.pdf" target="_blank" rel="noopener noreferrer">View / download</a></p>` },
  agrosense: { title:"AgroSense AI — Project Report", body:`<p><strong>Agricultural Recommendation System (Completed).</strong> Flask application combining a trained Random Forest crop model (2,200-row dataset, 22 crop classes) with explainable prediction insights and disease screening.</p><ul><li>Dataset, training script, and model metadata in-repo</li><li>Repository: github.com/MohanPrabu018-K/Agro-Sense-AI-</li></ul><p><strong>Full report (PDF):</strong> <a href="assets/reports/AgroSense-AI-Project-Report.pdf" target="_blank" rel="noopener noreferrer">View / download</a></p>` },
  fpp: { title:"FPP — Project Report", body:`<p><strong>Faculty Patent Verification Portal (Currently Building).</strong> FastAPI + PostgreSQL backend running a deterministic 11-step verification pipeline with OCR extraction and human review of uncertain cases. College team project.</p><ul><li>OCR → extraction → verification → duplicate/conflict checks → structured review</li><li>Repository: github.com/MohanPrabu018-K/Faculty-Patent-Collection-and-Verification-Portal</li></ul><p><strong>Full report (PDF):</strong> <a href="assets/reports/FPP-Project-Report.pdf" target="_blank" rel="noopener noreferrer">View / download</a></p>` }
};

/* ---------- split text (hero name, one-time) ---------- */
function fxSplit() {
  const el = $("#fxHeroTitle"); if (!el) return;
  el.setAttribute("aria-label", "Mohan Prabu K");
  if (reduced()) return;
  const lines = el.innerHTML.split(/<br\s*\/?>/i);
  let i = 0;
  el.innerHTML = lines.map(line => line.trim().split(/\s+/).map(w =>
    `<span class="fx-split-word" aria-hidden="true">${[...w].map(c => `<span class="fx-split-mask"><span class="fx-split-char" style="--fx-cd:${i++ * 28}ms">${c}</span></span>`).join("")}</span>`
  ).join(" ")).join("<br>");
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
  setTimeout(() => el.classList.add("is-in"), 900);
}

/* ---------- magnet CTAs (fine pointer only, capped) ---------- */
function fxMagnet() {
  if (reduced() || !fine()) return;
  $$("[data-fx-magnet]").forEach(wrap => {
    const btn = $(".fx-btn", wrap); if (!btn) return;
    wrap.addEventListener("pointermove", e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect(); if (!r.width) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
      btn.style.setProperty("--fx-mag-x", (nx * 3.5).toFixed(2) + "px");
      btn.style.setProperty("--fx-mag-y", (ny * 3.5).toFixed(2) + "px");
    });
    const reset = () => { btn.style.setProperty("--fx-mag-x","0px"); btn.style.setProperty("--fx-mag-y","0px"); };
    wrap.addEventListener("pointerleave", reset); btn.addEventListener("blur", reset);
  });
}

/* ---------- reveal ---------- */
function fxReveal() {
  const els = $$(".fx-reveal");
  if (reduced() || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("visible")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }), { threshold: .01 });
  els.forEach(e => io.observe(e));
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    if (target.classList.contains("fx-reveal")) target.classList.add("visible");
    $$(".fx-reveal", target).forEach(el => el.classList.add("visible"));
  });
}

/* ---------- count up (once) ---------- */
function fxCount() {
  const grid = $("#fxSnapshotGrid"); const counters = $$("[data-fx-count]", grid || document);
  if (!grid || !counters.length || reduced() || !("IntersectionObserver" in window)) return;
  let run = false;
  const io = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting) || run) return; run = true; io.disconnect();
    const t0 = performance.now(), D = 850;
    const step = now => {
      const t = Math.min(1, (now - t0) / D), ease = 1 - Math.pow(1 - t, 3);
      counters.forEach(c => { const tg = parseFloat(c.dataset.target), d = parseInt(c.dataset.decimals || "0", 10); c.textContent = (tg * ease).toFixed(d); });
      if (t < 1) requestAnimationFrame(step);
    }; requestAnimationFrame(step);
  }, { threshold: .3 });
  io.observe(grid);
}

/* ---------- portrait parallax + tilt (independent, interpolated) ---------- */
function fxTilt(el, maxY, maxX) {
  if (!el || reduced() || !fine()) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, running = false, vis = true;
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) start(); }, { threshold: .08 }).observe(el);
  function frame() {
    if (!vis) { running = false; return; }
    cx += (tx - cx) * .12; cy += (ty - cy) * .12;
    if (Math.abs(tx - cx) < .01) cx = tx; if (Math.abs(ty - cy) < .01) cy = ty;
    el.style.transform = (!cx && !cy) ? "" : `translate3d(0,0,0) rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
    if (cx !== tx || cy !== ty) requestAnimationFrame(frame); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
  el.addEventListener("pointermove", e => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    tx = Math.max(-maxY, Math.min(maxY, ((e.clientX - r.left) / r.width - .5) * maxY));
    ty = Math.max(-maxX, Math.min(maxX, -((e.clientY - r.top) / r.height - .5) * maxX));
    start();
  });
  el.addEventListener("pointerleave", () => { tx = 0; ty = 0; start(); });
}
function fxPortraitFx() {
  const scene = $("#fxPortrait"); if (!scene) return;
  fxTilt(scene, 4, 3);
  if (reduced() || !fine()) return;
  const layers = $$("[data-fx-px]", scene); const hero = $("#fx-home");
  hero.addEventListener("pointermove", e => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = scene.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const px = (e.clientX - (r.left + r.width / 2)) / r.width, py = (e.clientY - (r.top + r.height / 2)) / r.height;
    layers.forEach(l => { const f = parseFloat(l.dataset.fxPx || "1"); l.style.translate = `${(px * f * 4).toFixed(1)}px ${(py * f * 3).toFixed(1)}px`; });
  });
  hero.addEventListener("pointerleave", () => layers.forEach(l => l.style.translate = ""));
}
/* generic tilt + independent building tilt (each card owns its state) */
function fxTilts() {
  $$("[data-fx-tilt]").forEach(el => fxTilt(el, Math.min(parseFloat(el.dataset.fxTilt || "3"), 4), 3));
  $$("[data-fx-btilt]").forEach(el => fxTilt(el, 4, 3));
}
/* spotlight */
function fxSpotlight() {
  if (reduced() || !fine()) return;
  $$("[data-fx-spotlight]").forEach(card => {
    card.addEventListener("pointermove", e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--fx-spot-x", (e.clientX - r.left).toFixed(1) + "px");
      card.style.setProperty("--fx-spot-y", (e.clientY - r.top).toFixed(1) + "px");
      card.style.setProperty("--fx-spot-on", "1");
    });
    card.addEventListener("pointerleave", () => card.style.setProperty("--fx-spot-on", "0"));
  });
}

/* ---------- gateways ---------- */
function fxGateways() {
  $$("[data-gateway]").forEach(gw => {
    const btn = $("[data-gateway-toggle]", gw), panel = $(".fx-gateway__panel", gw);
    if (!btn || !panel) return;
    btn.addEventListener("click", () => {
      const open = gw.classList.toggle("is-open");
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace(/open details|close details/, open ? "close details" : "open details"));
      const hint = $(".fx-gateway__hint", btn); if (hint) hint.firstChild.textContent = open ? "Click to close " : "Click to open ";
    });
  });
}

/* ---------- stepper ---------- */
const FX_STAGES = [
  { t:"01 — Understand", l:"Problem, users, constraints", d:"Define operational bottlenecks, user workflows, and realistic scope boundaries upfront — from scattered recruitment spreadsheets in InternFlow to compliance evidence tracking in TaxShield." },
  { t:"02 — Design", l:"Simple, clean UX first", d:"Structure clear information hierarchy, role-gated interfaces, intuitive input flows, and transparent workflow states before introducing backend complexity." },
  { t:"03 — Develop", l:"Frontend, APIs, core logic", d:"Implement clean, modular UI screens, REST API routes, PostgreSQL schemas, and predictive or rule-based logic using React/Next.js, Flutter, FastAPI, Flask, and Python." },
  { t:"04 — Integrate", l:"Full-stack + AI + document workflows", d:"Connect frontend workflows with relational persistence, NextAuth RBAC / JWT auth, OCR extraction pipelines, and explainable ML inference into unified end-to-end systems." },
  { t:"05 — Test", l:"Real cases, edge cases", d:"Validate against authentic input scenarios, invalid uploads, boundary conditions, unit and integration suites (Vitest, pytest), and structured manual review." },
  { t:"06 — Deliver", l:"Ship, measure, iterate", d:"Deploy practical software cleanly with traceable metrics and documentation — from the Employee Barcode Management System in company use at SHE Software Solutions to modular web builds." }
];
function fxStepper() {
  const root = $("#fxStepper"); if (!root) return;
  const tabs = $$('[role="tab"][data-step]', root);
  const panel = $("#fxStepPanel"), kicker = $("#fxStepKicker"), heading = $("#fxStepHeading"), lead = $("#fxStepLead"), detail = $("#fxStepDetail"), bar = $("#fxStepperProgress");
  let idx = 0;
  function select(i, focus = false) {
    idx = Math.max(0, Math.min(FX_STAGES.length - 1, i));
    const s = FX_STAGES[idx];
    tabs.forEach((b, j) => {
      b.classList.toggle("is-active", j === idx); b.classList.toggle("is-complete", j < idx);
      b.setAttribute("aria-selected", String(j === idx)); b.tabIndex = j === idx ? 0 : -1;
      if (j === idx && focus) b.focus();
    });
    if (bar) bar.style.width = (idx / (FX_STAGES.length - 1)) * 100 + "%";
    const apply = () => { kicker.textContent = `Stage ${String(idx + 1).padStart(2, "0")} / 06`; heading.textContent = s.t; lead.textContent = s.l; detail.textContent = s.d; panel.setAttribute("aria-labelledby", `fx-step-${idx}`); };
    if (reduced()) { apply(); return; }
    panel.classList.add("is-switching"); setTimeout(() => { apply(); panel.classList.remove("is-switching"); }, 110);
  }
  tabs.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", e => {
      let n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0; else if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); select(n, true); }
    });
  });
  select(0);
}

/* ---------- journey book ---------- */
const FX_JOURNEY = [
  { title:"The Beginning", role:"B.Tech Artificial Intelligence & Data Science • 2024–2028", body:"R P Sarathy Institute of Technology. Building foundations in programming, data, and systems thinking.", list:[], meta:"CGPA: 8.01 / 10" },
  { title:"Exploring Blockchain", role:"Blockchain Developer Intern • CODTECH IT Solutions", body:"Remote internship focused on smart contracts, DApps, and Web3 workflows.", list:["Smart contract basics","DApp development","Decentralized architecture"], meta:"June 2025 – July 2025" },
  { title:"Building for Industry", role:"Flutter Developer Intern • SHE Software Solutions", body:"Independently designed and built the Employee Barcode Management System / ID Generator with Flutter + Firebase — now in active daily use at the company.", list:["Flutter + Firebase","Employee & intern ID barcode workflow","Active daily company usage"], meta:"02 March 2026 – 31 May 2026" },
  { title:"Taking Leadership", role:"Team Lead Intern • SHE Software Solutions", body:"Promoted on performance during an 8-month continuous internship (02 Mar – 31 Oct 2026). Led interns across 3 projects and received an Experience Certificate and Letter of Recommendation from Founder & CEO Swethaa B.", list:["Promoted from Flutter Intern","Coordinated 3 company projects","Code reviews & delivery tracking","Official Experience Certificate & LOR (Dec 2026)"], meta:"01 June 2026 – 31 October 2026" },
  { title:"Building Products", role:"InternFlow • AgroSense AI", body:"Shipped product-style builds: AI recruitment SaaS and an agricultural recommendation system with explainable insights.", list:["InternFlow — completed","AgroSense AI — completed"], meta:"Product execution" },
  { title:"Current Chapter", role:"FutoGen Technologies • TaxShield • FPP", body:"Joined FutoGen Technologies Private Limited as a Software Developer Intern on 25 November 2026 (Remote), while continuing active product builds.", list:["FutoGen Technologies — Software Developer Intern (Current)","TaxShield — active build","FPP — active build"], meta:"Since 25 Nov 2026 · Active", here:true },
  { title:"What's Next", role:"Full-Stack · Software Dev · Data Analyst · Data Scientist · Financial Analysis · PM", body:"Expanding across core technical domains and early-career opportunities — applying hands-on engineering, product execution, and leadership to real-world challenges.", list:["Full-Stack Development","Software Development","Data Analyst & Data Scientist","Financial Analysis","Product Management"], meta:"Open to Opportunities" }
];
function fxBook() {
  const book = $("#fxBook"), page = $("#fxBookPage"); if (!page) return;
  const kicker = $("#fxBookKicker"), title = $("#fxBookTitle"), role = $("#fxBookRole"), body = $("#fxBookBody"), list = $("#fxBookList"), meta = $("#fxBookMeta"), dotsBox = $("#fxBookDots"), progress = $("#fxBookProgress"), pageNo = $("#fxBookPageNo"), hereEl = $("#fxBookHere"), counter = $("#fxBookCounter");
  const sheet = $("#fxBookSheet"), sheetFront = $("#fxBookSheetFront");
  const toc = $$("#fxBookToc [data-toc]");
  dotsBox.innerHTML = FX_JOURNEY.map((_, i) => `<button type="button" role="tab" aria-label="Go to chapter ${i + 1}" aria-selected="${i === 0}"></button>`).join("");
  const dots = $$("button", dotsBox);
  const FLIP_MS = 740;
  let index = 0;
  let inFlight = null;

  function populatePage(chIdx) {
    const c = FX_JOURNEY[chIdx], ch = String(chIdx + 1).padStart(2, "0");
    kicker.textContent = `Chapter ${ch} / 07`;
    title.textContent = c.title;
    role.textContent = c.role;
    body.textContent = c.body;
    list.innerHTML = "";
    c.list.forEach(item => { const li = document.createElement("li"); li.textContent = item; list.appendChild(li); });
    list.hidden = !c.list.length;
    meta.textContent = c.meta;
    if (pageNo) pageNo.textContent = ch;
    if (hereEl) hereEl.hidden = !c.here;
  }

  function populateSheetFront(chIdx) {
    if (!sheetFront) return;
    const c = FX_JOURNEY[chIdx], ch = String(chIdx + 1).padStart(2, "0");
    sheetFront.innerHTML = "";
    const top = document.createElement("header");
    top.className = "fx-book__top";
    const kp = document.createElement("p");
    kp.textContent = `Chapter ${ch} / 07`;
    top.appendChild(kp);
    if (c.here) {
      const hp = document.createElement("p");
      hp.className = "fx-book__here";
      hp.textContent = "→ You are here";
      top.appendChild(hp);
    }
    const h3 = document.createElement("h3");
    h3.textContent = c.title;
    const rp = document.createElement("p");
    rp.className = "fx-book__role";
    rp.textContent = c.role;
    const bp = document.createElement("p");
    bp.className = "fx-book__body";
    bp.textContent = c.body;
    sheetFront.append(top, h3, rp, bp);
    if (c.list.length) {
      const ul = document.createElement("ul");
      ul.className = "fx-book__list";
      c.list.forEach(item => { const li = document.createElement("li"); li.textContent = item; ul.appendChild(li); });
      sheetFront.appendChild(ul);
    }
    const foot = document.createElement("footer");
    foot.className = "fx-book__pagefoot";
    const mp = document.createElement("p");
    mp.textContent = c.meta;
    const pno = document.createElement("span");
    pno.textContent = ch;
    foot.append(mp, pno);
    sheetFront.appendChild(foot);
  }

  function syncChrome(chIdx) {
    const ch = String(chIdx + 1).padStart(2, "0");
    dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === chIdx)));
    toc.forEach((b, i) => i === chIdx ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    if (progress) progress.style.width = ((chIdx + 1) / FX_JOURNEY.length) * 100 + "%";
    if (counter) counter.textContent = `${ch} / 07`;
  }

  function finishFlip() {
    if (!inFlight) return;
    clearTimeout(inFlight.timer);
    const committedIdx = inFlight.targetIndex;
    inFlight = null;
    if (sheet) {
      sheet.hidden = true;
      sheet.classList.remove("is-forward", "is-backward");
    }
    if (book) book.classList.remove("is-flipping-fwd", "is-flipping-bwd");
    populatePage(committedIdx);
  }

  if (sheet) {
    sheet.addEventListener("animationend", e => {
      if (e.target === sheet) finishFlip();
    });
  }

  function goTo(targetIdx, dir = 1) {
    finishFlip();
    if (targetIdx === index) return;
    const prevIdx = index;
    index = targetIdx;
    syncChrome(index);

    if (reduced() || !sheet || !sheetFront) {
      if (sheet) sheet.hidden = true;
      populatePage(index);
      return;
    }

    if (dir >= 0) {
      populateSheetFront(prevIdx);
      populatePage(index);
    } else {
      populatePage(prevIdx);
      populateSheetFront(index);
    }

    sheet.classList.remove("is-forward", "is-backward");
    if (book) book.classList.remove("is-flipping-fwd", "is-flipping-bwd");
    sheet.hidden = false;
    void sheet.offsetWidth;
    sheet.classList.add(dir >= 0 ? "is-forward" : "is-backward");
    if (book) book.classList.add(dir >= 0 ? "is-flipping-fwd" : "is-flipping-bwd");
    inFlight = { targetIndex: index, timer: setTimeout(finishFlip, FLIP_MS + 40) };
  }

  const next = () => goTo((index + 1) % FX_JOURNEY.length, 1);
  const prev = () => goTo((index - 1 + FX_JOURNEY.length) % FX_JOURNEY.length, -1);
  $("#fxBookNext").addEventListener("click", next); $("#fxBookPrev").addEventListener("click", prev);
  $("#fxBookNextM").addEventListener("click", next); $("#fxBookPrevM").addEventListener("click", prev);
  dots.forEach((d, i) => d.addEventListener("click", () => goTo(i, i >= index ? 1 : -1)));
  toc.forEach(b => b.addEventListener("click", () => { const t = parseInt(b.dataset.toc, 10); goTo(t, t >= index ? 1 : -1); }));
  document.addEventListener("keydown", e => {
    const spread = $("#fxBookSpread"); if (!spread) return;
    const r = spread.getBoundingClientRect();
    if (r.top >= innerHeight || r.bottom <= 0) return;
    if (e.key === "ArrowRight") next(); else if (e.key === "ArrowLeft") prev();
  });
  const surf = $("#fxBookSpread") || page; let sx = null;
  surf.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
  surf.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) (dx < 0 ? next : prev)(); sx = null; }, { passive: true });
  page.addEventListener("click", e => {
    if (e.target.closest("button, a")) return;
    const r = page.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x > .65) next(); else if (x < .35) prev();
  });
  syncChrome(0);
  populatePage(0);
}

/* ---------- nav scrollspy + progress + dock active ---------- */
function fxNav() {
  const header = $("#fxHeader"), links = $$(".fx-nav__link");
  const ids = ["fx-home","fx-about","fx-interests","fx-experience","fx-recognition","fx-projects","fx-skills","fx-journey","fx-contact"];
  const allIds = ["fx-home","fx-about","fx-interests","fx-experience","fx-realworld","fx-recognition","fx-projects","fx-inside","fx-skills","fx-journey","fx-building","fx-ship","fx-opportunities","fx-resume","fx-verify","fx-contact"];
  const secs = ids.map(id => document.getElementById(id)).filter(Boolean);
  const allSecs = allIds.map(id => document.getElementById(id)).filter(Boolean);
  const dockLinks = $$(".fx-dock__item[data-dock]");
  const moreBtn = $("#fxDockMoreBtn"), moreLinks = $$("#fxDockMore a");
  const map = { "fx-home":"home","fx-about":"about","fx-interests":"about","fx-experience":"experience","fx-realworld":"experience","fx-projects":"projects","fx-inside":"projects","fx-skills":"skills","fx-ship":"skills","fx-journey":"journey","fx-contact":"contact" };
  let tick = false;
  function onScroll() {
    const y = scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    let cur = "fx-home"; secs.forEach(s => { if (y >= s.offsetTop - 180) cur = s.id; });
    links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + cur));
    let curAll = "fx-home"; allSecs.forEach(s => { if (y >= s.offsetTop - 200) curAll = s.id; });
    const mapped = map[curAll] || null;
    dockLinks.forEach(d => d.classList.toggle("is-active", d.dataset.dock === mapped));
    if (moreBtn) moreBtn.classList.toggle("is-active", !mapped);
    moreLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + curAll));
    const total = document.documentElement.scrollHeight - innerHeight;
    const prog = $("#fxProgress"); if (prog) prog.style.width = total > 0 ? (y / total) * 100 + "%" : "0%";
    const top = $("#fxTopBtn"); if (top) top.classList.toggle("show", y > 700);
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true });
  onScroll();
  const top = $("#fxTopBtn");
  if (top) top.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }));
}

/* ---------- mobile dock more menu ---------- */
function fxDock() {
  const btn = $("#fxDockMoreBtn"), menu = $("#fxDockMore"), bar = $("#fxDockBar"), dock = $("#fxDock");
  if (!btn || !menu) return;
  const items = $$(".fx-dock__item", bar || dock), mItems = $$("a", menu);
  function setOpen(open, restore = false) {
    menu.hidden = !open; btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close more sections" : "More sections");
    if (!open && restore) btn.focus();
  }
  btn.addEventListener("click", e => { e.stopPropagation(); setOpen(menu.hidden); });
  mItems.forEach((a, i) => {
    a.addEventListener("click", () => setOpen(false));
    a.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); setOpen(false, true); return; }
      let n = null;
      if (e.key === "ArrowDown") n = (i + 1) % mItems.length;
      else if (e.key === "ArrowUp") n = (i - 1 + mItems.length) % mItems.length;
      else if (e.key === "Home") n = 0; else if (e.key === "End") n = mItems.length - 1;
      if (n !== null) { e.preventDefault(); mItems[n].focus(); }
    });
  });
  items.forEach((it, i) => {
    it.addEventListener("keydown", e => {
      let n = null;
      if (e.key === "ArrowRight") n = (i + 1) % items.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + items.length) % items.length;
      if (n !== null) { e.preventDefault(); items[n].focus(); }
    });
    if (it !== btn) it.addEventListener("click", () => { if (!menu.hidden) setOpen(false); });
  });
  document.addEventListener("click", e => { if (!menu.hidden && dock && !dock.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) setOpen(false, true); });
}

/* ---------- project CTAs + modal ---------- */
function fxProjects() {
  Object.entries(FX_PROJECTS).forEach(([key, cfg]) => {
    const live = $(`[data-action="live"][data-project="${key}"]`), git = $(`[data-action="github"][data-project="${key}"]`);
    if (live) {
      if (cfg.live) { const a = document.createElement("a"); a.href = cfg.live; a.target = "_blank"; a.rel = "noopener noreferrer"; a.className = live.className; a.innerHTML = live.innerHTML; live.replaceWith(a); }
      else { live.disabled = true; live.removeAttribute("data-action"); live.innerHTML = `<svg class="fx-ic"><use href="#fx-ext"/></svg> ${key === "fpp" ? "Demo paused" : "Demo unavailable"}`; if (cfg.github && git) git.classList.replace("fx-btn--secondary", "fx-btn--primary"); }
    }
    if (git) {
      if (cfg.github) { const a = document.createElement("a"); a.href = cfg.github; a.target = "_blank"; a.rel = "noopener noreferrer"; a.className = git.className; a.innerHTML = git.innerHTML; a.dataset.fxAction = "github"; git.replaceWith(a); }
      else { git.disabled = true; git.removeAttribute("data-action"); git.innerHTML = `<svg class="fx-ic"><use href="#fx-gh"/></svg> GitHub unavailable`; }
    }
  });
  const modal = $("#fxModal"), mk = $("#fxModalKicker"), mt = $("#fxModalTitle"), mb = $("#fxModalBody");
  let lastFocus = null;
  function open(k, t, html) {
    lastFocus = document.activeElement; mk.textContent = k; mt.textContent = t; mb.innerHTML = html;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    const c = $(".fx-modal__close", modal); if (c) c.focus();
  }
  function close() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-fx-close]")) { close(); return; }
    const btn = e.target.closest('[data-action="report"][data-project]'); if (!btn) return;
    const key = btn.dataset.project, rep = FX_REPORTS[key], cfg = FX_PROJECTS[key];
    if (rep) { open(cfg.title, rep.title, rep.body); return; }
    open(cfg.title, `${cfg.title} — Project Report`, `<p><strong>Report in progress.</strong> The detailed report is currently being prepared and will include problem statement, objectives, architecture, technology stack, workflow, key features, implementation, challenges, results, and future scope.</p>`);
  });
  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      const f = $$('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal).filter(el => el.offsetParent !== null || el === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ---------- deep-link highlight ---------- */
function fxDeepLinks() {
  $$('a[href^="#fx-project-"]').forEach(a => a.addEventListener("click", () => {
    setTimeout(() => {
      const el = document.getElementById(a.getAttribute("href").slice(1)); if (!el) return;
      el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
      el.style.boxShadow = "0 0 0 3px rgba(53,99,233,.4)";
      setTimeout(() => el.style.boxShadow = "", 1600);
    }, 60);
  }));
}

/* ---------- contact (mailto, honest) ---------- */
function fxContact() {
  const form = $("#fxContactForm"); if (!form) return;
  const status = $("#fxFormStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim(), email = String(d.get("email") || "").trim(), msg = String(d.get("message") || "").trim();
    if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || msg.length < 12) {
      status.className = "fx-formstatus is-error"; status.textContent = "Please add your name, a valid email, and a message (12+ characters)."; return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Mohan,\n\n${msg}\n\nFrom: ${name}\n${email}`);
    status.className = "fx-formstatus is-success";
    status.textContent = "Your email draft is ready. Please review and send it from your email application.";
    form.reset();
    location.href = `mailto:mohanprabu1823@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* ---------- LOR Lightbox Modal ---------- */
function fxLorLightbox() {
  const modal = $("#fxLorModal");
  if (!modal) return;
  let lastTrigger = null;

  function openLor(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $(".fx-lightbox__close", modal);
    if (closeBtn) closeBtn.focus();
  }
  function closeLor() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  document.addEventListener("click", e => {
    const openBtn = e.target.closest("[data-fx-open-lor]");
    if (openBtn) { openLor(openBtn); return; }
    if (e.target.closest("[data-fx-close-lor]")) closeLor();
  });

  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") { e.preventDefault(); closeLor(); return; }
    if (e.key === "Tab") {
      const f = $$('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', modal).filter(el => el.offsetParent !== null || el === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fxSplit(); fxMagnet(); fxReveal(); fxCount(); fxPortraitFx(); fxTilts(); fxSpotlight();
  fxGateways(); fxStepper(); fxBook(); fxNav(); fxDock(); fxProjects(); fxLorLightbox(); fxDeepLinks(); fxContact();
});
})();
