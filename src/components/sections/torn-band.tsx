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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { scale: 0.985 },
            {
              scale: 1,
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
        const words = gsap.utils.toArray<HTMLElement>("[data-wordmark-word]", root.current);
        words.forEach((word, index) => {
          const direction = index === 0 ? 1 : -1;
          gsap.fromTo(
            word,
            { xPercent: -0.9 * direction },
            {
              xPercent: 0.9 * direction,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="statement" aria-label="Khorn Molika statement portrait" className="relative scroll-mt-20">
      <TornEdge className="relative z-10 -mb-px" />

      <div className="relative overflow-hidden bg-ink text-paper">
        <div className="relative h-[530px] overflow-hidden sm:h-[570px] md:h-[640px] lg:h-[620px] xl:h-[670px]">
          <div className="relative z-10 mx-auto grid h-full w-full max-w-[1500px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] grid-rows-[auto_1fr] items-center gap-x-4 px-5 pt-8 sm:px-8 sm:pt-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-1 lg:gap-x-0 lg:px-6 lg:pt-0">
            <span
              data-wordmark-word
              aria-hidden="true"
              className="justify-self-start font-display text-[clamp(2.2rem,11.4vw,5.6rem)] leading-none tracking-[-0.05em] text-paper uppercase will-change-transform lg:col-start-1 lg:row-start-1 lg:text-[clamp(4.25rem,10.4vw,9.75rem)]"
            >
              Khorn
            </span>
            <span
              data-wordmark-word
              aria-hidden="true"
              className="justify-self-end font-display text-[clamp(2.2rem,11.4vw,5.6rem)] leading-none tracking-[-0.05em] text-paper uppercase will-change-transform lg:col-start-3 lg:row-start-1 lg:text-[clamp(4.25rem,10.4vw,9.75rem)]"
            >
              Molika
            </span>

            <div
              ref={portraitRef}
              className="col-span-2 row-start-2 flex items-end justify-center self-end will-change-transform lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:h-full"
            >
              <Image
                src="/images/portrait-avatar.png"
                alt="Khorn Molika, full-stack developer at the FinTech Center of GS of FSA"
                width={784}
                height={842}
                sizes="(min-width: 1280px) 568px, (min-width: 1024px) 503px, (min-width: 768px) 466px, (min-width: 640px) 400px, 94vw"
                className="red-outline h-[390px] w-auto max-w-full object-contain object-bottom select-none sm:h-[430px] md:h-[500px] lg:h-[540px] lg:translate-y-[22px] xl:h-[610px] xl:translate-y-[30px]"
              />
            </div>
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
