"use client";

import { useEffect, useRef } from "react";
import { norwester, orewa } from "@/app/fonts";
import { assetPath } from "@/lib/assetPath";
import styles from "./OrganizersCarousel.module.css";

export const THIRD_YEAR_MEMBERS = [
  { name: "Abhinav Mishra", tag: "ORGANIZER", image: "/images/team/third_year/Abhinav Mishra.webp", focusX: 0.5, focusY: 0.25, zoom: 1.0 },
  { name: "Aditya Kumar", tag: "ORGANIZER", image: "/images/team/third_year/Aditya Kumar.webp", focusX: 0.45, focusY: 0.15, zoom: 1.0 },
  { name: "Archita Agrawal", tag: "ORGANIZER", image: "/images/team/third_year/Archita Agrawal.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Arpit Tyagi", tag: "ORGANIZER", image: "/images/team/third_year/Arpit Tyagi.webp", focusX: 0.5, focusY: 0.08, zoom: 1.0 },
  { name: "Arya Thakur", tag: "ORGANIZER", image: "/images/team/third_year/Arya Thakur.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Gauri Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Gauri Sharma.webp", focusX: 0.5, focusY: 0.56, zoom: 1.55 },
  { name: "Kaustav Rana", tag: "ORGANIZER", image: "/images/team/third_year/Kaustav Rana.webp", focusX: 0.46, focusY: 0.22, zoom: 1.0 },
  { name: "Manan Gupta", tag: "ORGANIZER", image: "/images/team/third_year/Manan Gupta.webp", focusX: 0.5, focusY: 0.55, zoom: 1.32 },
  { name: "Medha Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Medha Sharma.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Nishita Gupta", tag: "ORGANIZER", image: "/images/team/third_year/Nishita Gupta.webp", focusX: 0.5, focusY: 0.26, zoom: 1.0 },
  { name: "Peeyush Gautam", tag: "ORGANIZER", image: "/images/team/third_year/Peeyush Gautam.webp", focusX: 0.5, focusY: 0.34, zoom: 1.0 },
  { name: "Prakul Chandra", tag: "ORGANIZER", image: "/images/team/third_year/Prakul Chandra.webp", focusX: 0.5, focusY: 0.6, zoom: 1.15 },
  { name: "Pratham Lodha", tag: "ORGANIZER", image: "/images/team/third_year/Pratham Lodha.webp", focusX: 0.62, focusY: 0.94, zoom: 1.85 },
  { name: "Pyla Avaneesh", tag: "ORGANIZER", image: "/images/team/third_year/Pyla Avaneesh.webp", focusX: 0.52, focusY: 0.28, zoom: 1.0 },
  { name: "Rijul Rangta", tag: "ORGANIZER", image: "/images/team/third_year/Rijul Rangta.webp", focusX: 0.5, focusY: 0.65, zoom: 1.25 },
  { name: "Ronak Dotasara", tag: "ORGANIZER", image: "/images/team/third_year/Ronak Dotasara.webp", focusX: 0.46, focusY: 0.44, zoom: 1.1 },
  { name: "Vaishali Bhatt", tag: "ORGANIZER", image: "/images/team/third_year/Vaishali Bhatt.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Vaishnavi Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Vaishnavi Sharma.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Vanni Chauhan", tag: "ORGANIZER", image: "/images/team/third_year/Vanni Chauhan.webp", focusX: 0.5, focusY: 0.85, zoom: 1.5 },
  { name: "Vanya Sharma", tag: "ORGANIZER", image: "/images/team/third_year/Vanya Sharma.webp", focusX: 0.5, focusY: 0.54, zoom: 1.25 },
  { name: "Vidhi Chadha", tag: "ORGANIZER", image: "/images/team/third_year/Vidhi Chadha.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Vyom Pant", tag: "ORGANIZER", image: "/images/team/third_year/Vyom Pant.webp", focusX: 0.5, focusY: 0.0, zoom: 1.0 },
  { name: "Yash Verma", tag: "ORGANIZER", image: "/images/team/third_year/Yash Verma.webp", focusX: 0.5, focusY: 0.92, zoom: 1.45 },
  { name: "Harsh Verma", tag: "ORGANIZER", image: "/images/team/third_year/harsh-verma.webp", focusX: 0.5, focusY: 0.72, zoom: 1.35 },
  { name: "Shreya", tag: "ORGANIZER", image: "/images/team/third_year/shreya.webp", focusX: 0.5, focusY: 0.05, zoom: 1.0 },
];

export const SECOND_YEAR_MEMBERS = [
  { name: "Aditya Kumar", tag: "ORGANIZER", image: "/images/team/second_year/Aditya Kumar.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Ajay Vyas", tag: "ORGANIZER", image: "/images/team/second_year/Ajay Vyas.webp", focusX: 0.5, focusY: 0.25, zoom: 1.0 },
  { name: "Ananya Rana", tag: "ORGANIZER", image: "/images/team/second_year/Ananya Rana.webp", focusX: 0.5, focusY: 0.48, zoom: 1.25 },
  { name: "Anshika", tag: "ORGANIZER", image: "/images/team/second_year/Anshika.webp", focusX: 0.5, focusY: 0.04, zoom: 1.0 },
  { name: "Ashmit", tag: "ORGANIZER", image: "/images/team/second_year/Ashmit.webp", focusX: 0.5, focusY: 0.08, zoom: 1.0 },
  { name: "Harshal Sapra", tag: "ORGANIZER", image: "/images/team/second_year/Harshal Sapra.webp", focusX: 0.5, focusY: 0.15, zoom: 1.0 },
  { name: "Khushbu Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Khushbu Sharma.webp", focusX: 0.5, focusY: 0.42, zoom: 1.18 },
  { name: "Magizhan", tag: "ORGANIZER", image: "/images/team/second_year/Magizhan.webp", focusX: 0.5, focusY: 0.2, zoom: 1.0 },
  { name: "Manvitha", tag: "ORGANIZER", image: "/images/team/second_year/Manvitha.webp", focusX: 0.5, focusY: 0.24, zoom: 1.0 },
  { name: "Mayank Suryavanshi", tag: "ORGANIZER", image: "/images/team/second_year/Mayank Suryavanshi.webp", focusX: 0.5, focusY: 0.14, zoom: 1.0 },
  { name: "Neha", tag: "ORGANIZER", image: "/images/team/second_year/Neha.webp", focusX: 0.5, focusY: 0.0, zoom: 1.0 },
  { name: "Nishank", tag: "ORGANIZER", image: "/images/team/second_year/Nishank.webp", focusX: 0.5, focusY: 0.22, zoom: 1.0 },
  { name: "Paarth Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Paarth Sharma.webp", focusX: 0.5, focusY: 0.06, zoom: 1.0 },
  { name: "Parth Sandhu", tag: "ORGANIZER", image: "/images/team/second_year/Parth Sandhu.webp", focusX: 0.44, focusY: 0.22, zoom: 1.0 },
  { name: "Parth Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Parth Sharma.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Piyush", tag: "ORGANIZER", image: "/images/team/second_year/Piyush.webp", focusX: 0.5, focusY: 0.6, zoom: 1.25 },
  { name: "Prishu", tag: "ORGANIZER", image: "/images/team/second_year/Prishu.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Sangram", tag: "ORGANIZER", image: "/images/team/second_year/Sangram.webp", focusX: 0.5, focusY: 0.24, zoom: 1.0 },
  { name: "Shivam Kishor", tag: "ORGANIZER", image: "/images/team/second_year/Shivam Kishor.webp", focusX: 0.5, focusY: 0.85, zoom: 1.38 },
  { name: "Shivansh Sharma", tag: "ORGANIZER", image: "/images/team/second_year/Shivansh Sharma.webp", focusX: 0.5, focusY: 0.12, zoom: 1.0 },
  { name: "Sumit Verma", tag: "ORGANIZER", image: "/images/team/second_year/Sumit Verma.webp", focusX: 0.5, focusY: 0.15, zoom: 1.0 },
  { name: "Vaibhav Kewalramani", tag: "ORGANIZER", image: "/images/team/second_year/Vaibhav Kewalramani.webp", focusX: 0.5, focusY: 0.18, zoom: 1.0 },
  { name: "Vansh Thakur", tag: "ORGANIZER", image: "/images/team/second_year/Vansh Thakur.webp", focusX: 0.5, focusY: 0.54, zoom: 1.2 },
];

// Ordered explicitly so 3rd Year plays first (indices 0..24), followed sequentially by 2nd Year (indices 25..47)
export const TEAM_MEMBERS = [...THIRD_YEAR_MEMBERS, ...SECOND_YEAR_MEMBERS];

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Spawn anchors sampled from the left & right cherry blossom canopies in dojo-sakura-bg.webp
const PETAL_SPAWNS = [
  [8.5, 12.0, 12.8],  [16.8, 18.1, 14.2], [5.5, 19.5, 9.6],   [21.2, 25.9, 13.4],
  [19.7, 33.7, 15.2], [11.5, 29.0, 11.4], [25.6, 42.8, 13.0], [15.4, 44.1, 10.6],
  [25.6, 48.0, 12.4], [17.6, 46.7, 9.2],  [23.4, 51.9, 11.8], [19.0, 54.4, 9.8],
  [96.2, 18.7, -13.2],[79.5, 25.2, -11.4],[88.5, 22.5, -14.8],[85.3, 30.4, -12.0],
  [74.4, 31.7, -13.6],[77.3, 35.6, -15.2],[81.7, 39.4, -12.4],[92.6, 40.7, -11.8],
  [75.8, 39.4, -13.9],[80.2, 51.1, -10.5],[72.9, 52.4, -12.6],[85.3, 53.7, -14.1],
];

const BG_IMG_ASPECT = 1920 / 1080;

function syncPetalSpawns(sectionEl, layerEl) {
  if (!sectionEl || !layerEl) return;
  const W = sectionEl.clientWidth;
  const H = sectionEl.clientHeight;
  if (!W || !H) return;

  const bgW = W * 1.04;
  const bgH = H * 1.04;
  let drawW;
  let drawH;
  if (bgW / bgH > BG_IMG_ASPECT) {
    drawW = bgW;
    drawH = bgW / BG_IMG_ASPECT;
  } else {
    drawH = bgH;
    drawW = bgH * BG_IMG_ASPECT;
  }
  const originX = (bgW - drawW) * 0.5 - W * 0.02;
  const originY = (bgH - drawH) * 0.48 - H * 0.02;

  const children = layerEl.children;
  for (let i = 0; i < children.length && i < PETAL_SPAWNS.length; i++) {
    const [uPct, vPct, driftVw] = PETAL_SPAWNS[i];
    const px = originX + (uPct / 100) * drawW;
    const py = originY + (vPct / 100) * drawH;
    const leftPct = (px / W) * 100;
    const topPct = (py / H) * 100;
    const el = children[i];
    if ((leftPct < -10 || leftPct > 110 || topPct < -4 || topPct > 86) && (W >= 900 || i % 3 !== 0)) {
      el.style.display = "none";
      continue;
    }
    const clampedLeft =
      W < 900
        ? leftPct < 0
          ? 4 + ((i * 5.3) % 18)
          : leftPct > 100
          ? 78 + ((i * 5.7) % 18)
          : leftPct
        : leftPct;
    const clampedTop = W < 900 ? Math.max(8, Math.min(44, topPct)) : topPct;
    el.style.display = "";
    el.style.left = `${clampedLeft.toFixed(2)}%`;
    el.style.top = `${clampedTop.toFixed(2)}%`;
    el.style.setProperty("--petal-fall", `${Math.max(38, 104 - clampedTop).toFixed(1)}vh`);
    const scaleX = W < 768 ? 0.65 : 1;
    el.style.setProperty("--petal-drift", `${(driftVw * scaleX).toFixed(1)}vw`);
  }
}

function buildPetals() {
  const rand = createSeededRandom(20260909);
  return PETAL_SPAWNS.map(([leftPct, topPct, driftVw], idx) => {
    const size = 8.5 + rand() * 5.5;
    const fallVh = Math.max(46, 104 - topPct);
    const duration = (9.5 + (fallVh / 95) * 6.5 + rand() * 2.5).toFixed(2);
    return {
      "--petal-left": `${leftPct.toFixed(1)}%`,
      "--petal-top": `${topPct.toFixed(1)}%`,
      "--petal-size": `${size.toFixed(2)}px`,
      "--petal-opacity": (0.72 + rand() * 0.22).toFixed(3),
      "--petal-duration": `${duration}s`,
      "--petal-delay": `${(-((idx * 1.43 + rand() * 1.2) % 16)).toFixed(2)}s`,
      "--petal-drift": `${driftVw.toFixed(1)}vw`,
      "--petal-fall": `${fallVh.toFixed(1)}vh`,
      "--petal-rotation": `${(rand() * 360).toFixed(2)}deg`,
    };
  });
}

const PETALS = buildPetals();

function OrganizerCard({ member }) {
  const imgSrc = member.image.startsWith("/")
    ? encodeURI(assetPath(member.image))
    : member.image;
  const fx = Math.round((member.focusX ?? 0.5) * 100);
  const fy = Math.round((member.focusY ?? 0.22) * 100);
  const zoom = member.zoom ?? 1.0;

  return (
    <article className={styles.card}>
      {/* eslint-disable-next-line @next/next/no-img-element -- uses per-member focal crop */}
      <img
        src={imgSrc}
        alt={member.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={styles.cardImage}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        style={{
          objectPosition: `${fx}% ${fy}%`,
          transform: zoom !== 1 ? `scale(${zoom})` : undefined,
          transformOrigin: `${fx}% ${fy}%`,
        }}
      />
      <div className={styles.cardScrim} aria-hidden="true" />
      <div className={styles.cardGlow} aria-hidden="true" />
      <div className={styles.cardMeta}>
        <span className={styles.cardAccentBar} aria-hidden="true" />
        <div className={styles.cardText}>
          <span className={styles.cardTag}>{member.tag || "ORGANIZER"}</span>
          <h3 className={styles.cardName}>{member.name}</h3>
        </div>
      </div>
    </article>
  );
}

function CarouselRow({ members, label, ariaLabel, driftSpeed = 0.36 }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || !members.length) return undefined;

    let disposed = false;
    let rafId = 0;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let loopWidth = 1;
    let stepPx = 260;
    let offsetPx = 0;
    let targetOffset = null;
    let velocityPx = 0;
    let isDragging = false;
    let isHovered = false;
    let lastPointerX = 0;
    let lastPointerT = 0;
    let pauseUntil = 0;

    const measure = () => {
      const firstCard = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "20") || 20;
      const cardW = firstCard ? firstCard.getBoundingClientRect().width : 240;
      stepPx = Math.max(160, cardW + gap);
      loopWidth = Math.max(1, track.scrollWidth / 2);
      offsetPx = ((offsetPx % loopWidth) + loopWidth) % loopWidth;
    };

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    measure();

    const onEnter = () => { isHovered = true; };
    const onLeave = () => { isHovered = false; };
    const onDown = (e) => {
      isDragging = true;
      targetOffset = null;
      velocityPx = 0;
      lastPointerX = e.clientX;
      lastPointerT = performance.now();
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      const dt = Math.max(8, now - lastPointerT) / 1000;
      offsetPx -= dx;
      velocityPx = -dx / dt;
      lastPointerX = e.clientX;
      lastPointerT = now;
    };
    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      pauseUntil = performance.now() + 1800;
    };
    const onWheel = (e) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontal) return;
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();
      targetOffset = null;
      velocityPx += delta * 2.2;
      pauseUntil = performance.now() + 1800;
    };
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        targetOffset = (targetOffset ?? offsetPx) + stepPx;
        velocityPx = 0;
        pauseUntil = performance.now() + 2200;
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        targetOffset = (targetOffset ?? offsetPx) - stepPx;
        velocityPx = 0;
        pauseUntil = performance.now() + 2200;
      }
    };

    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("keydown", onKeyDown);

    const driftPxPerSec = driftSpeed * 115;
    let prevTime = performance.now();
    function tick(now) {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      if (!isDragging) {
        if (targetOffset !== null) {
          const diff = targetOffset - offsetPx;
          offsetPx += diff * Math.min(1, dt * 8.5);
          if (Math.abs(diff) < 0.5) {
            offsetPx = targetOffset;
            targetOffset = null;
          }
        } else if (Math.abs(velocityPx) > 1.5) {
          offsetPx += velocityPx * dt;
          velocityPx *= Math.exp(-5.2 * dt);
        } else {
          velocityPx = 0;
          if (!motionQuery.matches && !isHovered && now >= pauseUntil) {
            offsetPx += driftPxPerSec * dt;
          }
        }
      }

      if (loopWidth > 1) {
        offsetPx = ((offsetPx % loopWidth) + loopWidth) % loopWidth;
        if (targetOffset !== null) {
          const wrappedDiff = offsetPx - (((targetOffset % loopWidth) + loopWidth) % loopWidth);
          if (Math.abs(wrappedDiff) > loopWidth * 0.5) {
            targetOffset = ((targetOffset % loopWidth) + loopWidth) % loopWidth;
          }
        }
      }

      track.style.transform = `translate3d(${(-offsetPx).toFixed(2)}px, 0, 0)`;
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("keydown", onKeyDown);
    };
  }, [members, driftSpeed]);

  if (!members.length) return null;

  return (
    <div className={styles.rowGroup}>
      {label ? <p className={styles.rowLabel}>{label}</p> : null}
      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
      >
        <div ref={trackRef} className={styles.sliderTrack}>
          {members.map((member) => (
            <OrganizerCard key={member.name} member={member} />
          ))}
          <div className={styles.cloneGroup} aria-hidden="true">
            {members.map((member) => (
              <OrganizerCard key={`${member.name}-clone`} member={member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrganizersCarousel({
  heading = "MEET THE ORGANIZERS",
  subtitle = "",
  backgroundSrc = "/images/organizers/dojo-sakura-bg.webp",
  secondYearMembers = SECOND_YEAR_MEMBERS,
  thirdYearMembers = THIRD_YEAR_MEMBERS,
  members,
}) {
  const sectionRef = useRef(null);
  const petalLayerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const petalLayer = petalLayerRef.current;
    if (!section || !petalLayer) return undefined;

    const sync = () => syncPetalSpawns(section, petalLayer);
    const ro = new ResizeObserver(sync);
    ro.observe(section);
    sync();

    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="organizers"
      className={`${styles.section} ${orewa.variable} ${norwester.variable}`}
      aria-label="Organizers Showcase"
    >
      <div
        className={styles.byobuBg}
        style={
          backgroundSrc
            ? { backgroundImage: `url("${assetPath(backgroundSrc)}")` }
            : undefined
        }
        aria-hidden="true"
      />
      <div className={styles.vignetteScrim} aria-hidden="true" />
      <div className={styles.mistLayer} aria-hidden="true" />

      <div ref={petalLayerRef} className={styles.particleLayer} aria-hidden="true">
        {PETALS.map((style, idx) => (
          <span key={`petal-${idx}`} className={styles.petal} style={style} />
        ))}
      </div>

      <header className={styles.header}>
        <p className={styles.eyebrow}>THE DOJO MASTERS</p>
        <h2 className={styles.title}>{heading}</h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </header>

      <div className={styles.rowsStack}>
        {members ? (
          <CarouselRow
            members={members}
            ariaLabel="Curved Organizers Cards"
          />
        ) : (
          <>
            <CarouselRow
              members={thirdYearMembers}
              label="3RD YEAR"
              ariaLabel="3rd Year Organizers"
              driftSpeed={0.38}
            />
            <CarouselRow
              members={secondYearMembers}
              label="2ND YEAR"
              ariaLabel="2nd Year Organizers"
              driftSpeed={0.34}
            />
          </>
        )}
      </div>
    </section>
  );
}
