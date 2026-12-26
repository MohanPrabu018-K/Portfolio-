"use strict";

/* ============================================================
   CENTRAL PROJECT CONFIGURATION — edit only here later
   To add a real link: replace "" with the URL.
   reportStatus: "coming-soon" | "available"
============================================================ */
const projects = {
  internflow: {
    title: "InternFlow",
    status: "completed",
    liveDemo: "",
    github: "https://github.com/MohanPrabu018-K/Internflow",
    report: "assets/reports/InternFlow-Project-Report.pdf",
    reportStatus: "available"
  },
  taxshield: {
    title: "TaxShield",
    status: "building",
    liveDemo: "",
    github: "",
    report: "",
    reportStatus: "coming-soon"
  },
  agrosense: {
    title: "AgroSense AI",
    status: "completed",
    liveDemo: "",
    github: "https://github.com/MohanPrabu018-K/Agro-Sense-AI-",
    report: "assets/reports/AgroSense-AI-Project-Report.pdf",
    reportStatus: "available"
  },
  fpp: {
    title: "Faculty Patent Verification Portal",
    shortTitle: "FPP",
    status: "building",
    liveDemo: "",
    github: "https://github.com/MohanPrabu018-K/Faculty-Patent-Collection-and-Verification-Portal",
    report: "assets/reports/FPP-Project-Report.pdf",
    reportStatus: "available"
  }
};
const projectLinks = projects; // alias required by spec

const projectReports = {
  internflow: {
    title: "InternFlow — Project Report",
    status: "available",
    content: `<p><strong>AI-Powered Internship Recruitment SaaS (Completed).</strong> Production-ready Next.js 15 + React 19 + TypeScript system managing the full recruitment lifecycle — 7-stage Kanban pipeline, candidate management, assessments, interviews, offer letters, email center, analytics, and 10 AI services — over PostgreSQL/Prisma with NextAuth.js RBAC.</p><ul><li>22 routes, 0 TypeScript errors, 0 ESLint errors; Vitest suite passing</li><li>15 Prisma models, seed data, DEPLOYMENT.md included</li><li>Repository: https://github.com/MohanPrabu018-K/Internflow</li></ul><div class="report-scope"><strong>Full professional report (PDF):</strong> <a href="assets/reports/InternFlow-Project-Report.pdf" target="_blank" rel="noopener noreferrer">Download / view the complete report</a></div>`
  },
  taxshield: {
    title: "TaxShield — Project Report",
    status: "coming-soon",
    content: ""
  },
  agrosense: {
    title: "AgroSense AI — Project Report",
    status: "available",
    content: `<p><strong>Agricultural Recommendation System (Completed).</strong> Flask web application combining a trained Random Forest crop model (2,200-row dataset, 22 crop classes), rule-based fertilizer planning, heuristic leaf-image disease screening, authentication, prediction history, PDF reports, and an admin dashboard.</p><ul><li>Dataset + training script + model artifact + metadata all in-repo (MIT)</li><li>Verified flows: auth, all three predictors, invalid-image rejection, PDF export</li><li>Repository: https://github.com/MohanPrabu018-K/Agro-Sense-AI-</li></ul><div class="report-scope"><strong>Full professional report (PDF):</strong> <a href="assets/reports/AgroSense-AI-Project-Report.pdf" target="_blank" rel="noopener noreferrer">Download / view the complete report</a></div>`
  },
  fpp: {
    title: "FPP — Project Report",
    status: "available",
    content: `<p><strong>Faculty Patent Verification Portal — FPP (Currently Building).</strong> Institutional portal collecting and verifying faculty patents/designs: FastAPI + PostgreSQL backend running a deterministic 11-step document verification pipeline (classification, QR, OCR extraction, verification, identity, duplicate, conflict, association, quality, analytics) with a React + TypeScript frontend and human review of uncertain cases. College team project.</p><ul><li>Free-first: no Docker, no paid APIs; local-first OCR with graceful fallback</li><li>Repository: https://github.com/MohanPrabu018-K/Faculty-Patent-Collection-and-Verification-Portal</li></ul><div class="report-scope"><strong>Full professional report (PDF):</strong> <a href="assets/reports/FPP-Project-Report.pdf" target="_blank" rel="noopener noreferrer">Download / view the complete report</a></div>`
  }
};

const REPORT_OUTLINE = [
  "Problem Statement", "Objectives", "Architecture", "Technology Stack",
  "System Workflow", "Key Features", "Implementation", "Challenges", "Results", "Future Scope"
];

/* Journey chapters — single source for book */
const JOURNEY = [
  {
    title: "The Beginning",
    role: "B.Tech Artificial Intelligence & Data Science • 2024–2028",
    body: "R P Sarathy Institute of Technology. Building foundations in programming, data, and systems thinking.",
    list: [],
    meta: "CGPA: 8.01 / 10"
  },
  {
    title: "Exploring Blockchain",
    role: "Blockchain Developer Intern • CODTECH IT Solutions",
    body: "Remote internship focused on smart contracts, DApps, and Web3 workflows.",
    list: ["Smart contract basics", "DApp development", "Decentralized architecture"],
    meta: "June 2025 – July 2025"
  },
  {
    title: "Building for Industry",
    role: "Flutter Developer Intern • SHE Software Solutions",
    body: "Independently designed and built the Employee Barcode Management System / ID Generator with Flutter + Firebase — now in active daily use at the company.",
    list: ["Flutter + Firebase", "Employee & intern ID barcode workflow", "Active daily company usage"],
    meta: "02 March 2026 – 31 May 2026"
  },
  {
    title: "Taking Leadership",
    role: "Team Lead Intern • SHE Software Solutions",
    body: "Promoted on performance during an 8-month continuous internship (02 Mar – 31 Oct 2026). Led interns across 3 projects and received an Experience Certificate and Letter of Recommendation from Founder & CEO Swethaa B.",
    list: ["Promoted from Flutter Intern", "Coordinated 3 company projects", "Code reviews & delivery tracking", "Official Experience Certificate & LOR (Dec 2026)"],
    meta: "01 June 2026 – 31 October 2026"
  },
  {
    title: "Building Products",
    role: "InternFlow • AgroSense AI",
    body: "Shipped product-style builds: AI recruitment SaaS and an agricultural recommendation system with explainable insights.",
    list: ["InternFlow — completed", "AgroSense AI — completed"],
    meta: "Product execution"
  },
  {
    title: "Current Chapter",
    role: "FutoGen Technologies • TaxShield • FPP",
    body: "Joined FutoGen Technologies Private Limited as a Software Developer Intern on 25 November 2026 (Remote), while continuing active product builds.",
    list: ["FutoGen Technologies — Software Developer Intern (Current)", "TaxShield — active build", "FPP — active build"],
    meta: "Since 25 Nov 2026 · Active",
    here: true
  },
  {
    title: "What's Next",
    role: "Full-Stack · Software Dev · Data Analyst · Data Scientist · Financial Analysis · PM",
    body: "Expanding across core technical domains and early-career opportunities — applying hands-on engineering, product execution, and leadership to real-world challenges.",
    list: ["Full-Stack Development", "Software Development", "Data Analyst & Data Scientist", "Financial Analysis", "Product Management"],
    meta: "Open to Opportunities"
  }
];

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Subtle ambient particles (very low opacity) ---------- */
function initAmbient() {
  const canvas = $("#ambientCanvas");
  if (!canvas || prefersReducedMotion()) return;
  const ctx = canvas.getContext("2d");
  let w, h, pts = [];
  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const n = Math.min(36, Math.floor((w * h) / 45000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18
    }));
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  const reduced = () => document.hidden || !visible;
  (function loop() {
    requestAnimationFrame(loop);
    if (reduced()) return;
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(29,78,216,0.10)";
      ctx.fill();
    });
    ctx.strokeStyle = "rgba(29,78,216,0.06)";
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        if (dx * dx + dy * dy < 130 * 130) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
  })();
}

/* ---------- Hero Split Text (one-time accessible character entrance) ---------- */
function initSplitText() {
  const el = $("#heroTitle[data-split-text]");
  if (!el) return;
  const fullText = el.textContent.replace(/\s+/g, " ").trim();
  if (!fullText) return;
  el.setAttribute("aria-label", "Mohan Prabu K");
  if (prefersReducedMotion()) return;

  const lines = el.innerHTML.split(/<br\s*\/?>/i);
  let charIdx = 0;
  const htmlLines = lines.map((line) => {
    const clean = line.trim();
    const words = clean.split(/\s+/);
    return words.map((word) => {
      const chars = [...word].map((ch) => {
        const delay = charIdx * 26;
        charIdx += 1;
        return `<span class="split-mask" aria-hidden="true"><span class="split-char" style="--char-delay:${delay}ms">${ch}</span></span>`;
      }).join("");
      return `<span class="split-word" aria-hidden="true">${chars}</span>`;
    }).join(" ");
  });

  el.innerHTML = htmlLines.join("<br>");
  el.classList.add("is-split-ready");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => el.classList.add("is-split-in"));
  });
  setTimeout(() => el.classList.add("is-split-in"), 900);
}

/* ---------- Subtle Magnet CTA Buttons (desktop fine-pointer only) ---------- */
function initMagnet() {
  const wraps = $$("[data-magnet]");
  if (!wraps.length || prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const MAX_SHIFT = 3.5;
  wraps.forEach((wrap) => {
    const btn = $(".btn", wrap);
    if (!btn) return;
    wrap.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      btn.style.setProperty("--mag-x", `${(nx * MAX_SHIFT).toFixed(2)}px`);
      btn.style.setProperty("--mag-y", `${(ny * MAX_SHIFT).toFixed(2)}px`);
    });
    const reset = () => {
      btn.style.setProperty("--mag-x", "0px");
      btn.style.setProperty("--mag-y", "0px");
    };
    wrap.addEventListener("pointerleave", reset);
    btn.addEventListener("blur", reset);
  });
}

/* ---------- Recruiter Snapshot Count Up (one-time IntersectionObserver) ---------- */
function initCountUp() {
  const section = $("#snapshot");
  const counters = $$("[data-count-up]", section || document);
  if (!section || !counters.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

  let hasRun = false;
  const animate = () => {
    if (hasRun) return;
    hasRun = true;
    const DURATION = 820;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const val = target * eased;
        el.textContent = t >= 1 ? target.toFixed(decimals) : val.toFixed(decimals);
      });
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      animate();
    }
  }, { threshold: 0.25 });
  io.observe(section);
}

/* ---------- Light-Mode Spotlight Cards (pointer-fine desktop only) ---------- */
function initSpotlightCards() {
  const cards = $$(".card--spotlight[data-spotlight]");
  if (!cards.length || prefersReducedMotion()) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty("--spot-y", `${(e.clientY - r.top).toFixed(1)}px`);
      card.style.setProperty("--spot-active", "1");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--spot-active", "0");
    });
  });
}

/* ---------- How I Ship Interactive Stepper ---------- */
const SHIP_STAGES = [
  {
    badge: "01",
    title: "01 — Understand",
    lead: "Problem, users, constraints",
    detail: "Define operational bottlenecks, user workflows, and realistic scope boundaries upfront — from scattered recruitment spreadsheets in InternFlow to compliance evidence tracking in TaxShield."
  },
  {
    badge: "02",
    title: "02 — Design",
    lead: "Simple, clean UX first",
    detail: "Structure clear information hierarchy, role-gated interfaces, intuitive input flows, and transparent workflow states before introducing backend complexity."
  },
  {
    badge: "03",
    title: "03 — Develop",
    lead: "Frontend, APIs, core logic",
    detail: "Implement clean, modular UI screens, REST API routes, PostgreSQL schemas, and predictive or rule-based logic using React/Next.js, Flutter, FastAPI, Flask, and Python."
  },
  {
    badge: "04",
    title: "04 — Integrate",
    lead: "Full-stack + AI + document workflows",
    detail: "Connect frontend workflows with relational persistence, NextAuth RBAC / JWT auth, OCR extraction pipelines, and explainable ML inference into unified end-to-end systems."
  },
  {
    badge: "05",
    title: "05 — Test",
    lead: "Real cases, edge cases",
    detail: "Validate against authentic input scenarios, invalid uploads, boundary conditions, unit and integration suites (Vitest, pytest), and structured manual review."
  },
  {
    badge: "06",
    title: "06 — Deliver",
    lead: "Ship, measure, iterate",
    detail: "Deploy practical software cleanly with traceable metrics and documentation — from the Employee Barcode Management System in company use at SHE Software Solutions to modular web builds."
  }
];

function initShipStepper() {
  const root = $("#shipStepper");
  if (!root) return;
  const tabs = $$('[role="tab"][data-step]', root);
  const progress = $("#stepperProgress");
  const panel = $("#shipPanel");
  const kicker = $("#stepperKicker");
  const heading = $("#stepperHeading");
  const lead = $("#stepperLead");
  const detail = $("#stepperDetail");
  if (!tabs.length || !panel) return;

  let activeIndex = 0;

  function selectStep(idx, moveFocus = false) {
    const safeIdx = Math.max(0, Math.min(SHIP_STAGES.length - 1, idx));
    activeIndex = safeIdx;
    const stage = SHIP_STAGES[safeIdx];

    tabs.forEach((btn, i) => {
      const isActive = i === safeIdx;
      const isComplete = i < safeIdx;
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("is-complete", isComplete);
      btn.setAttribute("aria-selected", String(isActive));
      btn.setAttribute("tabindex", isActive ? "0" : "-1");
      if (isActive && moveFocus) btn.focus();
    });

    if (progress) {
      const pct = SHIP_STAGES.length > 1 ? (safeIdx / (SHIP_STAGES.length - 1)) * 100 : 0;
      root.style.setProperty("--step-progress", `${pct}%`);
    }

    const updatePanelText = () => {
      if (kicker) kicker.textContent = `Stage ${stage.badge} / ${String(SHIP_STAGES.length).padStart(2, "0")}`;
      if (heading) heading.textContent = stage.title;
      if (lead) lead.textContent = stage.lead;
      if (detail) detail.textContent = stage.detail;
      panel.setAttribute("aria-labelledby", `step-tab-${safeIdx}`);
    };

    if (prefersReducedMotion()) {
      updatePanelText();
      return;
    }

    panel.classList.add("is-switching");
    setTimeout(() => {
      updatePanelText();
      panel.classList.remove("is-switching");
    }, 110);
  }

  tabs.forEach((btn, i) => {
    btn.addEventListener("click", () => selectStep(i, false));
    btn.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (activeIndex + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (activeIndex - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        selectStep(nextIdx, true);
      }
    });
  });

  selectStep(0, false);
}

/* ---------- Nav + Mobile Dock + Unified Scrollspy ---------- */
function initNav() {
  const header = $("#header");
  const links = $$(".nav__link");
  const navSections = ["home", "about", "interests", "experience", "recognition", "projects", "skills", "journey", "opportunities", "contact", "resume"]
    .map((id) => document.getElementById(id)).filter(Boolean);
  const allSections = ["home", "about", "interests", "experience", "realworld", "recognition", "projects", "inside", "skills", "journey", "building", "ship", "opportunities", "resume", "verify", "contact"]
    .map((id) => document.getElementById(id)).filter(Boolean);

  const dockLinks = $$(".dock-item[data-dock-link]");
  const dockMoreBtn = $("#dockMoreBtn");
  const dockPopoverLinks = $$(".dock-popover__item");
  const dockMap = {
    home: "home",
    about: "about",
    interests: "about",
    experience: "experience",
    projects: "projects",
    skills: "skills",
    ship: "skills",
    journey: "journey",
    contact: "contact"
  };

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 24);

    let currentNav = "home";
    navSections.forEach((s) => { if (y >= s.offsetTop - 160) currentNav = s.id; });
    links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${currentNav}`));

    let currentAll = "home";
    allSections.forEach((s) => { if (y >= s.offsetTop - 180) currentAll = s.id; });
    const mappedDock = dockMap[currentAll] || null;
    dockLinks.forEach((d) => d.classList.toggle("is-active", d.dataset.dockLink === mappedDock));
    const isMoreSection = !mappedDock || currentAll === "interests";
    if (dockMoreBtn) dockMoreBtn.classList.toggle("is-active", !mappedDock);
    dockPopoverLinks.forEach((a) => a.classList.toggle("is-active", isMoreSection && a.getAttribute("href") === `#${currentAll}`));

    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progressEl = $("#scrollProgress");
    if (progressEl) progressEl.style.width = total > 0 ? `${(y / total) * 100}%` : "0%";
    const topBtn = $("#backToTop");
    if (topBtn) topBtn.classList.toggle("show", y > 700);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const topBtn = $("#backToTop");
  if (topBtn) {
    topBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }));
  }
}

/* ---------- Mobile Bottom Dock Navigation ---------- */
function initMobileDock() {
  const dock = $("#mobileDock");
  if (!dock) return;
  const bar = $(".dock-bar", dock);
  const moreBtn = $("#dockMoreBtn");
  const menu = $("#dockMoreMenu");
  const barItems = bar ? $$(".dock-item", bar) : [];
  const menuItems = menu ? $$(".dock-popover__item", menu) : [];

  function setMenuOpen(open, restoreFocus = false) {
    if (!moreBtn || !menu) return;
    menu.hidden = !open;
    moreBtn.setAttribute("aria-expanded", String(open));
    moreBtn.setAttribute("aria-label", open ? "Close more sections" : "More sections");
    if (!open && restoreFocus) moreBtn.focus();
  }

  if (moreBtn && menu) {
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      setMenuOpen(willOpen, false);
    });

    menuItems.forEach((item, idx) => {
      item.addEventListener("click", () => setMenuOpen(false, false));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          setMenuOpen(false, true);
          return;
        }
        let next = null;
        if (e.key === "ArrowDown") next = (idx + 1) % menuItems.length;
        else if (e.key === "ArrowUp") next = (idx - 1 + menuItems.length) % menuItems.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = menuItems.length - 1;
        if (next !== null) {
          e.preventDefault();
          menuItems[next].focus();
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!menu.hidden && !dock.contains(e.target)) setMenuOpen(false, false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        e.preventDefault();
        setMenuOpen(false, true);
      }
    });
  }

  barItems.forEach((item, idx) => {
    item.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (idx + 1) % barItems.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + barItems.length) % barItems.length;
      if (next !== null) {
        e.preventDefault();
        barItems[next].focus();
      }
    });
    if (item !== moreBtn && menu) {
      item.addEventListener("click", () => {
        if (!menu.hidden) setMenuOpen(false, false);
      });
    }
  });

  // Optional gentle icon magnification ONLY on fine desktop pointers (disabled on touch devices)
  if (bar && !prefersReducedMotion() && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    bar.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const target = e.target.closest(".dock-item");
      const activeIdx = barItems.indexOf(target);
      barItems.forEach((el, i) => {
        const icon = el.querySelector("svg");
        if (!icon) return;
        const dist = activeIdx === -1 ? 9 : Math.abs(i - activeIdx);
        const scale = dist === 0 ? 1.16 : dist === 1 ? 1.07 : 1;
        icon.style.transform = scale === 1 ? "" : `scale(${scale})`;
      });
    });
    bar.addEventListener("pointerleave", () => {
      barItems.forEach((el) => {
        const icon = el.querySelector("svg");
        if (icon) icon.style.transform = "";
      });
    });
  }
}

/* ---------- Reveal on scroll (IntersectionObserver) ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.01 });
  els.forEach((e) => io.observe(e));

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    if (target.classList.contains("reveal")) target.classList.add("visible");
    $$(".reveal", target).forEach((el) => el.classList.add("visible"));
  });
}

/* ---------- Photo subtle parallax ---------- */
function initPhotoParallax() {
  const frame = $("#photoFrame");
  if (!frame || prefersReducedMotion()) return;
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const r = frame.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const offset = (r.top + r.height / 2 - center) / window.innerHeight;
      frame.style.transform = `translateY(${(offset * -14).toFixed(1)}px) translateZ(15px)`;
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- Hero portrait differential parallax ----------
   Layers carry data-px factors (grid 1x → detail 4x). Uses the individual
   `translate` property so CSS translateZ depth is never overridden.
   Stage rotation stays with the generic tilt system; text never moves. */
function initPortraitParallax() {
  const scene = $("#photoTilt");
  const hero = $("#home");
  if (!scene || !hero) return;
  if (prefersReducedMotion()) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const layers = $$("[data-px]", scene);
  if (!layers.length) return;
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = scene.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const px = (e.clientX - (r.left + r.width / 2)) / r.width;
    const py = (e.clientY - (r.top + r.height / 2)) / r.height;
    layers.forEach((l) => {
      const f = parseFloat(l.dataset.px || "1");
      l.style.translate = `${(px * f * 4).toFixed(1)}px ${(py * f * 3).toFixed(1)}px`;
    });
  });
  hero.addEventListener("pointerleave", () => {
    layers.forEach((l) => { l.style.translate = ""; });
  });
}

/* ---------- Journey book ---------- */
function initBook() {
  const page = $("#bookPage");
  if (!page) return;
  const bookEl = $("#book"),
    spread = $("#bookSpread") || $(".book__spread") || page,
    sheet = $("#bookSheet"),
    sheetFront = $("#bookSheetFront");
  const kicker = $("#bookKicker"), title = $("#bookTitle"),
    role = $("#bookRole"), body = $("#bookBody"),
    list = $("#bookList"), meta = $("#bookMeta"),
    dots = $("#bookDots"), progress = $("#bookProgress"),
    pageNo = $("#bookPageNo"), hereEl = $("#bookHere"),
    counter = $("#bookCounter");
  const tocBtns = $$("#bookToc [data-toc]");

  dots.innerHTML = JOURNEY.map((_, i) =>
    `<button type="button" role="tab" aria-label="Go to chapter ${i + 1}" aria-selected="${i === 0}"></button>`).join("");
  const dotBtns = $$("button", dots);

  const FLIP_MS = 740;
  let index = 0;
  let inFlight = null;

  function applyRole(roleEl, raw) {
    const parts = raw.split(" • ");
    if (parts.length === 2 && !parts[0].includes("InternFlow") && !parts[0].includes("TaxShield")) {
      roleEl.innerHTML = "";
      const main = document.createElement("span");
      main.className = "role-main";
      main.textContent = parts[0];
      const org = document.createElement("span");
      org.className = "role-org";
      org.textContent = parts[1];
      roleEl.append(main, org);
    } else {
      roleEl.textContent = raw;
    }
  }

  function populatePage(chIdx) {
    const c = JOURNEY[chIdx];
    const chStr = String(chIdx + 1).padStart(2, "0");
    const totalStr = String(JOURNEY.length).padStart(2, "0");
    kicker.textContent = `Chapter ${chStr} / ${totalStr}`;
    title.textContent = c.title;
    applyRole(role, c.role);
    body.textContent = c.body;
    list.innerHTML = "";
    c.list.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    list.hidden = c.list.length === 0;
    meta.textContent = c.meta;
    if (pageNo) pageNo.textContent = chStr;
    if (hereEl) hereEl.hidden = !c.here;
    if (bookEl) bookEl.classList.toggle("book--current", !!c.here);
  }

  function populateSheetFront(chIdx) {
    if (!sheetFront) return;
    const c = JOURNEY[chIdx];
    const chStr = String(chIdx + 1).padStart(2, "0");
    const totalStr = String(JOURNEY.length).padStart(2, "0");
    sheetFront.innerHTML = "";

    const top = document.createElement("header");
    top.className = "book__page-top";
    const kp = document.createElement("p");
    kp.className = "book__chapter";
    kp.textContent = `Chapter ${chStr} / ${totalStr}`;
    top.appendChild(kp);
    if (c.here) {
      const hp = document.createElement("p");
      hp.className = "book__here";
      hp.textContent = "→ You are here";
      top.appendChild(hp);
    }

    const h3 = document.createElement("h3");
    h3.textContent = c.title;
    const rp = document.createElement("p");
    rp.className = "book__role";
    applyRole(rp, c.role);
    const bp = document.createElement("p");
    bp.className = "book__body";
    bp.textContent = c.body;
    sheetFront.append(top, h3, rp, bp);

    if (c.list.length) {
      const ul = document.createElement("ul");
      ul.className = "book__list";
      c.list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      sheetFront.appendChild(ul);
    }

    const foot = document.createElement("footer");
    foot.className = "book__page-foot";
    const mp = document.createElement("p");
    mp.className = "book__meta";
    mp.textContent = c.meta;
    const pno = document.createElement("span");
    pno.className = "book__page-no";
    pno.textContent = chStr;
    foot.append(mp, pno);
    sheetFront.appendChild(foot);
  }

  function syncChrome(chIdx) {
    const chStr = String(chIdx + 1).padStart(2, "0");
    dotBtns.forEach((d, i) => d.setAttribute("aria-selected", String(i === chIdx)));
    tocBtns.forEach((b, i) => {
      if (i === chIdx) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    if (progress) progress.style.width = `${((chIdx + 1) / JOURNEY.length) * 100}%`;
    if (counter) counter.textContent = `${chStr} / ${String(JOURNEY.length).padStart(2, "0")}`;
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
    if (bookEl) bookEl.classList.remove("is-flipping-fwd", "is-flipping-bwd");
    populatePage(committedIdx);
  }

  if (sheet) {
    sheet.addEventListener("animationend", (e) => {
      if (e.target === sheet) finishFlip();
    });
  }

  function goTo(targetIdx, dir = 1) {
    finishFlip();
    if (targetIdx === index) return;
    const prevIdx = index;
    index = targetIdx;
    syncChrome(index);

    if (prefersReducedMotion() || !sheet || !sheetFront) {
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
    if (bookEl) bookEl.classList.remove("is-flipping-fwd", "is-flipping-bwd");
    sheet.hidden = false;
    void sheet.offsetWidth;
    sheet.classList.add(dir >= 0 ? "is-forward" : "is-backward");
    if (bookEl) bookEl.classList.add(dir >= 0 ? "is-flipping-fwd" : "is-flipping-bwd");
    inFlight = { targetIndex: index, timer: setTimeout(finishFlip, FLIP_MS + 40) };
  }

  const next = () => goTo((index + 1) % JOURNEY.length, 1);
  const prev = () => goTo((index - 1 + JOURNEY.length) % JOURNEY.length, -1);

  $("#bookNext").addEventListener("click", next);
  $("#bookPrev").addEventListener("click", prev);
  const nextM = $("#bookNextM"), prevM = $("#bookPrevM");
  if (nextM) nextM.addEventListener("click", next);
  if (prevM) prevM.addEventListener("click", prev);
  dotBtns.forEach((d, i) => d.addEventListener("click", () => goTo(i, i >= index ? 1 : -1)));
  tocBtns.forEach((b) => b.addEventListener("click", () => {
    const targetIdx = parseInt(b.dataset.toc || "0", 10);
    goTo(targetIdx, targetIdx >= index ? 1 : -1);
  }));
  document.addEventListener("keydown", (e) => {
    const active = document.activeElement && document.activeElement.tagName;
    if (active === "INPUT" || active === "TEXTAREA" || active === "SELECT") return;
    const r = spread.getBoundingClientRect();
    const inView = r.top < window.innerHeight && r.bottom > 0;
    if (!inView) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });
  let sx = null;
  spread.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  spread.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    sx = null;
  }, { passive: true });
  page.addEventListener("click", (e) => {
    if (e.target.closest("button, a")) return;
    const r = page.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x > 0.65) next();
    else if (x < 0.35) prev();
  });
  syncChrome(0);
  populatePage(0);
}

/* ---------- Professional minimal 3D tilt: interpolated, capped, pointer-only ---------- */
function initTilt3D() {
  const els = $$("[data-tilt-3d]");
  if (!els.length) return;
  // Disable on touch, coarse pointers, or reduced motion
  if (prefersReducedMotion()) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  els.forEach((el) => {
    const maxY = Math.min(parseFloat(el.dataset.tiltMax || "4"), 5); // rotateY cap (hero 5)
    const maxX = Math.min(parseFloat(el.dataset.tiltX || el.dataset.tiltMax || "4"), 4); // rotateX cap 4
    const shadow = el.querySelector("#photoShadow, .photo-shadow");
    let visible = true;
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }, { threshold: 0.1 });
    io.observe(el);

    function frame() {
      if (!visible) { running = false; return; } // suspend off-screen; IO resumes
      // smooth interpolation — no snapping
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01) {
        cx = tx; cy = ty;
      }
      el.style.transform = (cx === 0 && cy === 0)
        ? ""
        : `translate3d(0,0,0) rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
      if (shadow) {
        // dynamic shadow moves opposite the pointer
        shadow.style.transform = `translateX(${(-cx * 3).toFixed(1)}px)`;
        shadow.style.opacity = cx === 0 && cy === 0 ? "" : "0.85";
      }
      if (cx !== tx || cy !== ty) {
        requestAnimationFrame(frame);
      } else {
        running = false;
      }
    }
    function start() {
      if (running) return;
      running = true;
      requestAnimationFrame(frame);
    }

    el.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tx = Math.max(-maxY, Math.min(maxY, px * maxY));
      ty = Math.max(-maxX, Math.min(maxX, -py * maxX));
      start();
    });
    el.addEventListener("pointerleave", () => {
      tx = 0; ty = 0;
      start();
    });
  });
}

/* ---------- Currently Building: independent per-card 3D scenes ----------
   Each card owns its perspective (CSS), layers (CSS) and ALL pointer state
   (this closure). No shared container listeners, no global transform state:
   hovering TaxShield can never move FPP and vice versa. */
function initBuildingTilt() {
  const cards = $$("[data-btilt]");
  if (!cards.length) return;
  if (prefersReducedMotion()) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const MAX_Y = 4; // rotateY cap
  const MAX_X = 3; // rotateX cap

  cards.forEach((card) => {
    // per-card state — never shared, never global
    let pointerX = 0, pointerY = 0;
    let targetRX = 0, targetRY = 0;
    let currentRX = 0, currentRY = 0;
    let hovering = false, visible = true, running = false;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && hovering) start();
    }, { threshold: 0.1 });
    io.observe(card);

    function frame() {
      if (!visible) { running = false; return; } // suspend off-screen; IO resumes
      currentRX += (targetRX - currentRX) * 0.14;
      currentRY += (targetRY - currentRY) * 0.14;
      if (Math.abs(targetRX - currentRX) < 0.01) currentRX = targetRX;
      if (Math.abs(targetRY - currentRY) < 0.01) currentRY = targetRY;
      card.style.transform = (currentRX === 0 && currentRY === 0 && !hovering)
        ? ""
        : `translate3d(0,0,0) rotateX(${currentRX.toFixed(2)}deg) rotateY(${currentRY.toFixed(2)}deg)`;
      card.classList.toggle("tilting", hovering);
      if (((currentRX !== targetRX || currentRY !== targetRY) || hovering) && visible) {
        requestAnimationFrame(frame);
      } else {
        running = false;
        if (!hovering) { card.style.transform = ""; card.classList.remove("tilting"); }
      }
    }
    function start() {
      if (running) return;
      running = true;
      requestAnimationFrame(frame);
    }

    card.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      pointerX = (e.clientX - r.left) / r.width - 0.5;
      pointerY = (e.clientY - r.top) / r.height - 0.5;
      targetRY = Math.max(-MAX_Y, Math.min(MAX_Y, pointerX * MAX_Y));
      targetRX = Math.max(-MAX_X, Math.min(MAX_X, -pointerY * MAX_X));
      hovering = true;
      start();
    });
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      hovering = true;
      start();
    });
    card.addEventListener("pointerleave", () => {
      // only this card returns to neutral — the other card is untouched
      hovering = false;
      targetRX = 0; targetRY = 0;
      pointerX = 0; pointerY = 0;
      start();
    });
  });
}

/* ---------- Placeholder / report modal ---------- */
function initProjectModals() {
  const modal = $("#infoModal");
  const kicker = $("#infoKicker"), title = $("#infoTitle"), body = $("#infoBody");
  let lastFocus = null;

  function open(k, t, html) {
    lastFocus = document.activeElement;
    kicker.textContent = k;
    title.textContent = t;
    body.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $(".modal__close", modal);
    if (closeBtn) closeBtn.focus();
  }
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-info]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) { close(); return; }
    if (e.key === "Tab" && modal.classList.contains("open")) {
      const focusable = modal.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !modal.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !modal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Report buttons only: live/GitHub CTAs are real links or disabled states (see initProjectCTAs)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="report"][data-project]');
    if (!btn) return;
    const key = btn.dataset.project;
    const cfg = projects[key];
    if (!cfg) return;
    const name = cfg.shortTitle || cfg.title;
    const rep = projectReports[key];
    if (rep && (rep.status === "available" || rep.content)) {
      open(name, rep.title, `<div>${rep.content}</div>`);
      return;
    }
    if (cfg.report) { window.open(cfg.report, "_blank", "noopener,noreferrer"); return; }
    open(name, `${name} — Project Report`,
      `<p><strong>Report in progress.</strong> The detailed project report is currently being prepared.</p>
       <p>It will include:</p>
       <ul>${REPORT_OUTLINE.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>`);
  });
}

/* ---------- Project CTAs: real links only, honest disabled states ----------
   URLs come from `projects`. Missing URL = visibly disabled button, never a
   fake link or a misleading modal. FPP demo is paused until redeployed. */
function initProjectCTAs() {
  const demoLabel = (key) => (key === "fpp" ? "Demo paused" : "Demo unavailable");
  Object.keys(projects).forEach((key) => {
    const cfg = projects[key];
    const liveBtn = document.querySelector(`[data-action="live"][data-project="${key}"]`);
    const gitBtn = document.querySelector(`[data-action="github"][data-project="${key}"]`);
    if (liveBtn) {
      if (cfg.liveDemo) {
        const a = document.createElement("a");
        a.href = cfg.liveDemo;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = liveBtn.className;
        a.innerHTML = liveBtn.innerHTML;
        liveBtn.replaceWith(a);
      } else {
        liveBtn.disabled = true;
        liveBtn.removeAttribute("data-action");
        liveBtn.innerHTML = `<i class="bx bx-link-external" aria-hidden="true"></i> ${demoLabel(key)}`;
        if (cfg.github && gitBtn) {
          gitBtn.classList.remove("btn--secondary");
          gitBtn.classList.add("btn--primary");
        }
      }
    }
    if (gitBtn) {
      if (cfg.github) {
        const a = document.createElement("a");
        a.href = cfg.github;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = gitBtn.className;
        a.innerHTML = gitBtn.innerHTML;
        gitBtn.replaceWith(a);
      } else {
        gitBtn.disabled = true;
        gitBtn.removeAttribute("data-action");
        gitBtn.innerHTML = `<i class="bx bxl-github" aria-hidden="true"></i> GitHub unavailable`;
      }
    }
  });
}

/* ---------- Hero proof line (computed from project config) ---------- */
function initHeroProof() {
  const el = $("#heroProof");
  if (!el) return;
  const keys = Object.keys(projects);
  const done = keys.filter((k) => projects[k].status === "completed").length;
  const active = keys.length - done;
  el.innerHTML = `<strong>Company-used system</strong> · ${done} completed builds · ${active} active builds`;
}

/* ---------- Deep links: building cards + architecture links ---------- */
function initDeepLinks() {
  // deep-link from Currently Building cards + architecture links
  const highlight = (el) => {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
    el.style.boxShadow = "0 0 0 3px rgba(29,78,216,.35)";
    setTimeout(() => { el.style.boxShadow = ""; }, 1600);
  };
  $$("[data-goto-project]").forEach((a) => a.addEventListener("click", () => {
    const id = `project-${a.dataset.gotoProject}`;
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) highlight(el);
    }, 50);
  }));
  // architecture deep links (Inside the Build → project cards)
  $$('a.arch-link[href^="#"], a[href^="#project-"]').forEach((a) => a.addEventListener("click", () => {
    const id = a.getAttribute("href").slice(1);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) highlight(el);
    }, 450);
  }));
}

/* ---------- LOR full-letter lightbox ---------- */
function initLorModal() {
  const modal = $("#lorModal");
  if (!modal) return;
  let lastTrigger = null;

  function openLor(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $(".lor-modal__close", modal);
    if (closeBtn) closeBtn.focus();
  }
  function closeLor() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-lor]");
    if (openBtn) { openLor(openBtn); return; }
    if (e.target.closest("[data-close-lor]")) closeLor();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") { e.preventDefault(); closeLor(); return; }
    if (e.key === "Tab") {
      const focusable = modal.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !modal.contains(document.activeElement)) {
          e.preventDefault(); last.focus();
        }
      } else if (document.activeElement === last || !modal.contains(document.activeElement)) {
        e.preventDefault(); first.focus();
      }
    }
  });
}

/* ---------- Contact form (mailto, no fake backend) ---------- */
function initContact() {
  const form = $("#contactForm");
  if (!form) return;
  const status = $("#formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 12) {
      status.className = "form-status is-error";
      status.textContent = "Please add your name, a valid email, and a message (12+ characters).";
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Mohan,\n\n${message}\n\nFrom: ${name}\n${email}`);
    window.location.href = `mailto:mohanprabu1823@gmail.com?subject=${subject}&body=${body}`;
    status.className = "form-status is-success";
    status.textContent = "Your email draft is ready. Please review and send it from your email application.";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAmbient();
  initSplitText();
  initMagnet();
  initCountUp();
  initSpotlightCards();
  initShipStepper();
  initNav();
  initMobileDock();
  initReveal();
  initPhotoParallax();
  initPortraitParallax();
  initTilt3D();
  initBuildingTilt();
  initBook();
  initProjectCTAs();
  initProjectModals();
  initLorModal();
  initDeepLinks();
  initHeroProof();
  initContact();
});
