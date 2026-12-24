"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Burst, Star4, TornEdge } from "@/components/brand/monogram";
import Parallax from "@/components/motion/parallax";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TornBand() {
  const root = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { yPercent: 12, scale: 0.96 },
            {
              yPercent: -3,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
        if (wordRef.current) {
          gsap.fromTo(
            wordRef.current,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="statement" aria-label="Khorn Molika statement portrait" className="relative scroll-mt-20">
      <TornEdge className="relative z-10 -mb-px" />

      <div className="relative overflow-hidden bg-ink text-paper">
        <div className="relative h-[480px] overflow-hidden sm:h-[560px] md:h-[640px]">
          <p
            ref={wordRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0 text-center font-display text-[22vw] leading-[0.8] tracking-[-0.055em] text-paper uppercase will-change-transform md:flex-row md:gap-6 md:text-[10.8vw] md:leading-none md:whitespace-nowrap"
          >
            <span>Khorn</span>
            <span>Molika</span>
          </p>

          <div
            ref={portraitRef}
            className="absolute inset-x-0 bottom-0 z-10 flex justify-center will-change-transform"
          >
            <Image
              src="/images/portrait-avatar.png"
              alt="Khorn Molika, full-stack developer at the FinTech Center of GS of FSA"
              width={784}
              height={842}
              sizes="(min-width: 768px) 620px, 92vw"
              className="red-outline h-[470px] w-auto max-w-[94vw] object-contain object-bottom select-none sm:h-[550px] md:h-[630px]"
            />
          </div>

          <Parallax
            speed={0.45}
            rotate={22}
            className="pointer-events-none absolute top-[19%] right-[7%] z-20 hidden md:block"
          >
            <Burst className="w-14 text-paper md:w-16" />
          </Parallax>
          <Parallax
            speed={0.65}
            rotate={28}
            className="pointer-events-none absolute top-[34%] right-[15%] z-20 hidden md:block"
          >
            <Star4 className="w-7 text-red" />
          </Parallax>
          <Parallax
            speed={0.35}
            rotate={-18}
            className="pointer-events-none absolute bottom-[25%] left-[6%] z-20 hidden md:block"
          >
            <Burst className="w-10 text-paper" />
          </Parallax>
          <Parallax
            speed={0.55}
            rotate={-24}
            className="pointer-events-none absolute top-[22%] left-[11%] z-20 hidden md:block"
          >
            <Star4 className="w-6 text-red" />
          </Parallax>

        </div>
      </div>

      <TornEdge flip className="relative z-10 -mt-px" />
    </section>
  );
}
