"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Same sticky-section reveal as Panel, but for non-card content (Hero = left,
// Final CTA = center/fade-only).
export default function SlideIn({
  from = "left",
  className = "",
  children,
}: {
  from?: "left" | "right" | "center";
  className?: string;
  children: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;
    const x = from === "left" ? -60 : from === "right" ? 60 : 0;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, x },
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
  }, [from]);

  const justify =
    from === "center"
      ? "justify-center"
      : from === "right"
        ? "justify-end"
        : "justify-start";

  return (
    <section ref={sectionRef} className="relative h-screen">
      <div className="sticky top-1/2 -translate-y-1/2 px-6 md:px-12">
        <div className="mx-auto w-full max-w-xl">
          <div className={`flex ${justify}`}>
            <div ref={contentRef} className={className}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
