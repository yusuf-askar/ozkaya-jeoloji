"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LoadingScreen from "./LoadingScreen";
import Logo from "./Logo";

gsap.registerPlugin(ScrollTrigger);

// Raw-Three.js building canvas, loaded client-only (no SSR, no R3F).
const BuildingScene = dynamic(() => import("./BuildingScene"), { ssr: false });

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const IconLayers = (
  <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
    <path d="M3 7c3-2 6-2 9 0s6 2 9 0" />
    <path d="M3 12c3-2 6-2 9 0s6 2 9 0" />
    <path d="M3 17c3-2 6-2 9 0s6 2 9 0" />
  </svg>
);
const IconDrill = (
  <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
    <rect x="9" y="2" width="6" height="13" rx="1" />
    <path d="M9 7h6M9 11h6" />
    <path d="M10 15l2 6 2-6" />
  </svg>
);
const IconBuilding = (
  <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
    <path d="M3 21h18" />
    <path d="M5 21V6l7-3 7 3v15" />
    <path d="M9 21v-5h6v5" />
  </svg>
);

// Outer wrapper = fixed + vertically centered on the left (NO transform that
// GSAP would fight). Inner ref = the element GSAP fades / slides on x.
const WRAP =
  "fixed left-[5vw] top-1/2 z-20 w-[88vw] max-w-[420px] -translate-y-1/2";
const CARD =
  "w-full rounded-2xl bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)]";
const ICON =
  "mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-copper/15 text-copper";
const EYEBROW =
  "text-[11px] font-semibold uppercase tracking-[0.18em] text-copper";
const TITLE = "mt-2 text-[28px] font-bold text-ink";
const BODY = "mt-3 text-[15px] leading-[1.6] text-ink/65";

export default function ScrollStory() {
  const [ready, setReady] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);
  const card5Ref = useRef<HTMLDivElement>(null);

  // Lock scroll until the model is loaded.
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    if (ready) requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  // One card visible at a time: fixed cards, fade/slide driven by body scroll.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeIn = (el: Element | null) =>
        el &&
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 0.5,
          pointerEvents: "auto",
          overwrite: true,
        });
      const fadeOut = (el: Element | null, x: number) =>
        el &&
        gsap.to(el, {
          opacity: 0,
          x,
          duration: 0.5,
          pointerEvents: "none",
          overwrite: true,
        });

      // Initial state: hero visible, all cards hidden + offset.
      const cards = [
        card1Ref.current,
        card2Ref.current,
        card3Ref.current,
        card4Ref.current,
        card5Ref.current,
      ];
      const xs = [-60, 60, -60, 60, 0];
      gsap.set(heroRef.current, { opacity: 1, x: 0 });
      cards.forEach((c, i) =>
        gsap.set(c, { opacity: 0, x: xs[i], pointerEvents: "none" })
      );

      // Each card owns exactly 20% of scroll progress. Card 5 (CTA) lands at
      // progress 1.0 — i.e. exactly when the building is 100% assembled.
      const ranges = [
        [0.0, 0.2], // Card 1: Jeoloji Etüdü
        [0.2, 0.4], // Card 2: Zemin İncelemesi
        [0.4, 0.6], // Card 3: İnşaat
        [0.6, 0.8], // Card 4: Stats
        [0.8, 1.0], // Card 5: CTA - appears exactly when building completes
      ];

      // ONE ScrollTrigger spanning the whole page; its progress 0..1 matches
      // the building's own scroll progress. Only the active card is shown.
      let current: Element | null = heroRef.current;
      let currentX = 0;
      const setActive = (el: Element | null, x: number) => {
        if (el === current) return;
        fadeOut(current, currentX);
        fadeIn(el);
        current = el;
        currentX = x;
      };

      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.01) {
            setActive(heroRef.current, 0); // hero at the very top
            return;
          }
          let idx = ranges.findIndex(([a, b]) => p >= a && p < b);
          if (idx === -1) idx = ranges.length - 1; // p === 1.0 -> last card
          setActive(cards[idx], xs[idx]);
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <LoadingScreen visible={!ready} />

      {/* FIXED building canvas (untouched). */}
      <BuildingScene onReady={() => setReady(true)} />

      {/* ---- Fixed overlays: only ONE visible at a time ---- */}

      {/* Hero (no card) */}
      <div className={`${WRAP} max-w-xl`}>
        <div ref={heroRef}>
          <Logo className="h-12 w-auto" />
          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tightest leading-[1.05] text-ink">
            Özkaya Jeoloji İnşaat
          </h1>
          <p className="mt-5 max-w-md text-base md:text-lg leading-relaxed text-ink/65">
            Jeoloji etüdünden anahtar teslim inşaata — sağlam zemin, sağlam yapı.
          </p>
          <span className="mt-10 inline-flex flex-col text-[10px] font-semibold uppercase tracking-[0.35em] text-ink/55">
            Kaydırarak İnşa Edin
            <span className="mt-2 h-3 w-3 rotate-45 border-b-2 border-r-2 border-copper" />
          </span>
        </div>
      </div>

      {/* Card 1 — Jeoloji Etüdü */}
      <div className={WRAP}>
        <div ref={card1Ref} className={CARD}>
          <div className={ICON}>{IconLayers}</div>
          <p className={EYEBROW}>HİZMET 01</p>
          <h2 className={TITLE}>Jeoloji Etüdü</h2>
          <div className={BODY}>
            Yapınızın güvenliği toprağın bilinmesiyle başlar.
          </div>
        </div>
      </div>

      {/* Card 2 — Zemin İncelemesi */}
      <div className={WRAP}>
        <div ref={card2Ref} className={CARD}>
          <div className={ICON}>{IconDrill}</div>
          <p className={EYEBROW}>HİZMET 02</p>
          <h2 className={TITLE}>Zemin İncelemesi</h2>
          <div className={BODY}>
            Sondaj ve deneylerle zeminin taşıma kapasitesini belirliyoruz.
          </div>
        </div>
      </div>

      {/* Card 3 — İnşaat */}
      <div className={WRAP}>
        <div ref={card3Ref} className={CARD}>
          <div className={ICON}>{IconBuilding}</div>
          <p className={EYEBROW}>HİZMET 03</p>
          <h2 className={TITLE}>İnşaat</h2>
          <div className={BODY}>
            Temel etüdünden anahtar teslime güvenli yapılar.
          </div>
        </div>
      </div>

      {/* Card 4 — Stats */}
      <div className={WRAP}>
        <div ref={card4Ref} className={CARD}>
          <p className={EYEBROW}>Hakkımızda</p>
          <h2 className={TITLE}>20+ Yıl Deneyim</h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-ink/70">
            <span className="text-copper">500+ Proje</span>
            <span className="text-ink/30">·</span>
            <span>Türkiye Geneli</span>
            <span className="text-ink/30">·</span>
            <span>İskenderun</span>
          </div>
        </div>
      </div>

      {/* Card 5 — CTA (fade only) */}
      <div className={WRAP}>
        <div ref={card5Ref} className={CARD}>
          <h2 className="text-[28px] font-extrabold tracking-tight leading-tight text-ink">
            Projenizi Birlikte İnşa Edelim
          </h2>
          <Link
            href="/iletisim"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-copper/90 hover:shadow-[0_16px_34px_-12px_rgba(196,120,74,0.75)] active:scale-[0.98]"
          >
            Bize Ulaşın
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* 600vh scroll track gives the page its height. */}
      <div aria-hidden className="h-[600vh] w-full" />
    </>
  );
}
