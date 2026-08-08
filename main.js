gsap.registerPlugin(ScrollTrigger, ScrollSmoother, DrawSVGPlugin, MorphSVGPlugin);

/* ---------------------------------------------------
   0. GENERATE COLLECTION CARDS + SHELF CARS
--------------------------------------------------- */
const CAR_SVG = `<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg" fill="none">
  <path d="M8 40 C8 30 16 30 24 26 L40 14 C46 10 54 8 62 8 L86 8 C94 8 100 14 104 22 L112 26 C116 27 116 34 116 38 L116 42 C116 45 113 46 110 46 L100 46 C100 38 93 32 85 32 C77 32 70 38 70 46 L46 46 C46 38 39 32 31 32 C23 32 16 38 16 46 L12 46 C9 46 8 44 8 42 Z" fill="currentColor"/>
  <circle cx="31" cy="46" r="10" fill="#14141a" stroke="currentColor" stroke-width="3"/>
  <circle cx="85" cy="46" r="10" fill="#14141a" stroke="currentColor" stroke-width="3"/>
</svg>`;

const COLLECTION = [
  {name:"Nightshade GT", series:"Speed Circuit", color:"#ff4213", year:"2024"},
  {name:"Volt Runner", series:"Electro Line", color:"#1f8bff", year:"2023"},
  {name:"Canyon Comet", series:"Dune Series", color:"#ffd400", year:"2022"},
  {name:"Iron Coyote", series:"Redline Redux", color:"#ff8a3d", year:"2021"},
  {name:"Static Fox", series:"HW Garage", color:"#9b6bff", year:"2024"},
  {name:"Ridgeback 340", series:"Off-Track", color:"#1fd0a1", year:"2020"},
  {name:"Ember Wedge", series:"Flame Division", color:"#ff4213", year:"2023"},
  {name:"Quartz Drifter", series:"Track Stars", color:"#1f8bff", year:"2022"},
  {name:"Talon SR", series:"Speed Circuit", color:"#ffd400", year:"2024"},
  {name:"Basalt Prowler", series:"Dune Series", color:"#ff8a3d", year:"2021"},
  {name:"Circuit Wraith", series:"Electro Line", color:"#9b6bff", year:"2023"},
  {name:"Rustbelt Mule", series:"HW Garage", color:"#1fd0a1", year:"2020"},
];

const gridEl = document.getElementById("carGrid");
COLLECTION.forEach((c, i) => {
  gridEl.insertAdjacentHTML("beforeend", `
    <div class="car-card reveal" style="--card-glow:${c.color}">
      <div class="card-plate"><span>NO. ${String(i+1).padStart(3,"0")}</span><span>${c.series}</span></div>
      <div class="card-icon" data-speed="${(0.06 + (i % 3) * 0.05).toFixed(2)}">${CAR_SVG}</div>
      <div class="card-name">${c.name}</div>
      <div class="card-series">${c.series}</div>
      <div class="card-foot"><span class="swatch"></span><span class="card-year mono">${c.year}</span></div>
    </div>
  `);
});

const shelfEl = document.getElementById("shelf");
const SHELF_COLORS = ["#ff4213","#1f8bff","#ffd400","#ff8a3d","#9b6bff","#1fd0a1","#ff4213","#1f8bff","#ffd400","#ff8a3d"];
SHELF_COLORS.forEach((col, i) => {
  shelfEl.insertAdjacentHTML("beforeend", `
    <div class="shelf-car" style="left:${6 + i * 9.4}%; color:${col};">${CAR_SVG}</div>
  `);
});


/* ---------------------------------------------------
   1. SCROLL SMOOTHER
--------------------------------------------------- */
let smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.2,
  effects: true,
  smoothTouch: 0.1
});

/* smooth in-page nav links */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    smoother.scrollTo(a.getAttribute("href"), true, "top top");
  });
});

/* ---------------------------------------------------
   2. HERO LOAD SEQUENCE — DrawSVG + character reveals
--------------------------------------------------- */

/* split each hero-title line into individual character spans */
function splitChars(lineEl) {
  const inner = lineEl.querySelector("span");
  const text = inner.textContent;
  inner.remove();
  const chars = [];
  [...text].forEach(ch => {
    const span = document.createElement("span");
    span.className = "char";
    span.textContent = ch === " " ? "\u00A0" : ch;
    lineEl.appendChild(span);
    chars.push(span);
  });
  return chars;
}

gsap.set(["#skid-path-1", "#skid-path-2"], { drawSVG: "0%" });

const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

// Get the two lines separately
const hotWheelsLine = document.querySelector(".hero-title .line:first-child");
const collectionLine = document.querySelector(".hero-title .line.accent");
const hotWheelsChars = splitChars(hotWheelsLine);
const collectionChars = splitChars(collectionLine);

heroTl
  .to("#skid-path-1", { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" })
  .to("#skid-path-2", { drawSVG: "100%", duration: 1.4, ease: "power2.inOut" }, "-=1.3")
  .from(".eyebrow", { opacity: 0, y: 10, duration: 0.5 }, "-=1.2")
  // Typewriter effect for HOT WHEELS - smooth left-to-right reveal
  .to(hotWheelsChars, {
    opacity: 1,
    x: 0,
    duration: 0.08,
    stagger: 0.05,
    ease: "power1.out"
  }, "-=0.8")
  // Flip animation for COLLECTION - each character flips in from bottom
  .from(collectionChars, {
    opacity: 0,
    rotationX: -90,
    y: 30,
    duration: 0.5,
    stagger: 0.03,
    ease: "back.out(1.7)"
  }, "-=0.3")
  .from(".hero-sub", { opacity: 0, y: 16, duration: 0.6 }, "-=0.3")
  .from(".hero-cta .btn", { opacity: 0, y: 14, stagger: 0.1, duration: 0.5 }, "-=0.4")
  .from(".plate-badge", { opacity: 0, scale: 0.85, stagger: 0.07, duration: 0.4 }, "-=0.3")
  .from(".scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.3")
  .from([".hero-blob"], { opacity: 0, scale: 0.7, duration: 1.2, stagger: 0.1 }, "-=1.4")
  .add(startAmbientMotion, "-=0.3");

gsap.to(".scroll-cue svg", { y: 5, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });

/* ---------------------------------------------------
   2b. AMBIENT / RANDOM LOOPING MOTION — makes text feel alive
--------------------------------------------------- */
function wobble(el, { x = 8, y = 8, rot = 3, min = 1.6, max = 3.4 } = {}) {
  gsap.to(el, {
    x: () => gsap.utils.random(-x, x),
    y: () => gsap.utils.random(-y, y),
    rotation: () => gsap.utils.random(-rot, rot),
    duration: () => gsap.utils.random(min, max),
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: () => gsap.utils.random(0, 1.2)
  });
}

function startAmbientMotion() {
  /* hero title letters drift independently, forever - use new char arrays */
  [...hotWheelsChars, ...collectionChars].forEach(ch => wobble(ch, { x: 4, y: 7, rot: 4, min: 1.8, max: 3.2 }));

  /* small ui furniture gets a subtle life-like float */
  gsap.utils.toArray(".plate-badge").forEach(el => wobble(el, { x: 5, y: 6, rot: 1.5, min: 2.2, max: 3.6 }));
  wobble(".eyebrow", { x: 4, y: 5, rot: 0.6, min: 2.6, max: 3.8 });
  gsap.utils.toArray(".section-tag").forEach(el => wobble(el, { x: 3, y: 5, rot: 1, min: 2.4, max: 3.6 }));
  gsap.utils.toArray(".nav-logo").forEach(el => wobble(el, { x: 2, y: 3, rot: 0.4, min: 3, max: 4.5 }));

  /* ambient blobs breathe + drift */
  gsap.utils.toArray(".hero-blob").forEach((el, i) => {
    gsap.to(el, {
      x: () => gsap.utils.random(-40, 40),
      y: () => gsap.utils.random(-30, 30),
      scale: () => gsap.utils.random(0.9, 1.15),
      duration: () => gsap.utils.random(6, 10),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.4
    });
  });
}

/* ---------------------------------------------------
   2c. CURSOR-FOLLOW GLOW (hero)
--------------------------------------------------- */
const heroEl = document.getElementById("hero");
const glowEl = document.getElementById("cursorGlow");
const glowX = gsap.quickTo(glowEl, "x", { duration: 0.6, ease: "power3.out" });
const glowY = gsap.quickTo(glowEl, "y", { duration: 0.6, ease: "power3.out" });
heroEl.addEventListener("pointermove", e => {
  const rect = heroEl.getBoundingClientRect();
  glowX(e.clientX - rect.left);
  glowY(e.clientY - rect.top);
});

/* ---------------------------------------------------
   2d. SCROLL PARALLAX — any element with [data-speed]
--------------------------------------------------- */
gsap.utils.toArray("[data-speed]").forEach(el => {
  const speed = parseFloat(el.dataset.speed);
  const section = el.closest("section, header, footer") || el.parentElement;
  gsap.to(el, {
    yPercent: -speed * 100,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.6
    }
  });
});

/* subtle parallax lift for whole sections as they pass through (skip the pinned one) */
gsap.utils.toArray(".section:not(#featured)").forEach(sec => {
  gsap.fromTo(sec, { yPercent: 3 }, {
    yPercent: -3,
    ease: "none",
    scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.8 }
  });
});

/* ---------------------------------------------------
   3. STATS COUNTERS — ScrollTrigger
--------------------------------------------------- */
gsap.utils.toArray(".stat .num em").forEach(el => {
  const target = parseInt(el.dataset.count, 10);
  const counter = { val: 0 };
  ScrollTrigger.create({
    trigger: el,
    start: "top 85%",
    once: true,
    onEnter: () => {
      gsap.to(counter, {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => { el.textContent = Math.round(counter.val); }
      });
    }
  });
});

gsap.from(".stat", {
  scrollTrigger: { trigger: ".stats", start: "top 85%" },
  opacity: 0, y: 24, stagger: 0.1, duration: 0.7, ease: "power3.out"
});

/* ---------------------------------------------------
   4. COLLECTION GRID — batched ScrollTrigger reveal
--------------------------------------------------- */
ScrollTrigger.batch(".car-card", {
  start: "top 88%",
  onEnter: batch => gsap.to(batch, {
    opacity: 1, y: 0, scale: 1, stagger: 0.09, duration: 0.7, ease: "power3.out", overwrite: true
  })
});
gsap.set(".car-card", { opacity: 0, y: 50, scale: 0.96 });

/* Shelf images - no GSAP animation, already visible via CSS */

gsap.from("#collection .section-head > *", {
  scrollTrigger: { trigger: "#collection", start: "top 80%" },
  opacity: 0, y: 20, stagger: 0.1, duration: 0.6, ease: "power2.out"
});

/* 3D tilt on hover + idle icon bob, once cards exist */
gsap.utils.toArray(".car-card").forEach((card, i) => {
  const icon = card.querySelector(".card-icon");
  gsap.to(icon, {
    y: -5,
    duration: gsap.utils.random(1.8, 2.6),
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: i * 0.08
  });

  const rotX = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
  const rotY = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });

  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotY(px * 14);
    rotX(-py * 14);
  });
  card.addEventListener("pointerleave", () => { rotX(0); rotY(0); });
});

/* ---------------------------------------------------
   5. DIVIDER TRACK — scrubbed DrawSVG
--------------------------------------------------- */
gsap.set("#divider-path", { drawSVG: "0%" });
gsap.to("#divider-path", {
  drawSVG: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: ".divider",
    start: "top 90%",
    end: "bottom 60%",
    scrub: 0.6
  }
});

/* ---------------------------------------------------
   6. FEATURED — MorphSVG pinned & scrubbed
--------------------------------------------------- */
const stageLabels = ["Stage 01 — The Wheel", "Stage 02 — The Flame", "Stage 03 — The Bolt"];
const stageLabelEl = document.getElementById("stageLabel");

const morphTl = gsap.timeline({
  scrollTrigger: {
    trigger: "#featured",
    start: "top top",
    end: "+=180%",
    scrub: 1,
    pin: true,
    onUpdate: self => {
      const p = self.progress;
      const idx = p < 0.34 ? 0 : p < 0.7 ? 1 : 2;
      stageLabelEl.textContent = stageLabels[idx];
    }
  }
});

morphTl
  .to("#morph-shape", { morphSVG: "#shape-flame", duration: 1, ease: "power1.inOut" })
  .to("#morph-shape", { rotation: 8, transformOrigin: "50% 50%", duration: 1 }, "<")
  .to("#morph-shape", { morphSVG: "#shape-bolt", duration: 1, ease: "power1.inOut" })
  .to("#morph-shape", { rotation: -6, transformOrigin: "50% 50%", duration: 1 }, "<")
  .to("#morph-shape", { morphSVG: "#shape-wheel", duration: 1, ease: "power1.inOut" })
  .to("#morph-shape", { rotation: 0, transformOrigin: "50% 50%", duration: 1 }, "<");

gsap.to("#morph-shape", { rotation: "+=360", transformOrigin:"50% 50%", duration: 14, repeat: -1, ease: "none" });

/* refresh ScrollTrigger once everything (fonts/layout) has settled */
ScrollTrigger.refresh();
window.addEventListener("load", () => ScrollTrigger.refresh());