"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Each panel owns a 100vh section. The card is sticky-centered and fades +
// slides in/out as the SECTION passes the viewport center.
export default function Panel({
  side,
  title,
  eyebrow,
  icon,
  children,
}: {
  side: "left" | "right";
  title: string;
  eyebrow?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isLeft = side === "left";

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, x: isLeft ? -60 : 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top center",
            end: "bottom center",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, section);
    return () => ctx.revert();
  }, [isLeft]);

  return (
    <section ref={sectionRef} className="relative h-screen">
      <div className="sticky top-1/2 -translate-y-1/2 px-6 md:px-12">
        <div className="mx-auto w-full max-w-xl">
          <div className={`flex ${isLeft ? "justify-start" : "justify-end"}`}>
            <div
              ref={cardRef}
              className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
            >
              {icon && (
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-copper/15 text-copper">
                  {icon}
                </div>
              )}
              {eyebrow && (
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                  {eyebrow}
                </p>
              )}
              <h2 className="mt-2 text-[28px] font-bold text-ink">{title}</h2>
              <div className="mt-3 text-[15px] leading-[1.6] text-ink/65">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
