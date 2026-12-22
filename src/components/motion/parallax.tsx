"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Parallax({
  children,
  className,
  speed = 0.14,
  rotate = 0,
  scale = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Vertical travel in viewport units, split around the resting position. */
  speed?: number;
  /** Optional gentle rotation in degrees, split around the resting position. */
  rotate?: number;
  /** Optional subtle scale change. */
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current;
        if (!el) return;

        gsap.fromTo(
          el,
          {
            yPercent: -speed * 100,
            rotate: -rotate,
            scale: 1 - scale,
          },
          {
            yPercent: speed * 100,
            rotate,
            scale: 1 + scale,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
