"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  className?: string;
  selector?: string;
  y?: number;
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
};

/**
 * Staggered entrance for a group of elements on first view.
 * Content stays visible when JavaScript or motion is disabled.
 */
export default function Reveal({
  children,
  className,
  selector = "[data-reveal]",
  y = 28,
  delay = 0,
  stagger = 0.08,
  duration = 0.9,
  start = "top 82%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = ref.current;
        if (!root) return;
        const targets = selector
          ? Array.from(root.querySelectorAll<HTMLElement>(selector))
          : [root];
        if (!targets.length) return;

        gsap.from(targets, {
          y,
          opacity: 0,
          duration,
          ease: "power3.out",
          stagger,
          delay,
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
        });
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
