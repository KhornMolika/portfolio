"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "@/components/SplitText";
import Magnet from "@/components/Magnet";
import Parallax from "@/components/motion/parallax";
import { ArrowDoodle, Star4 } from "@/components/brand/monogram";
import { Button } from "@/components/ui/button";
import { hero, siteConfig } from "@/content/portfolio";
import { scrollToSection } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const handles = [
  "-top-[7px] -left-[7px]",
  "-top-[7px] -right-[7px]",
  "-bottom-[7px] -left-[7px]",
  "-bottom-[7px] -right-[7px]",
];

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const helloRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (topRef.current) {
          gsap.from(topRef.current, {
            y: -14,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
          });
        }
        if (photoRef.current) {
          gsap.from(photoRef.current, {
            y: 34,
            opacity: 0,
            duration: 1.05,
            ease: "power3.out",
            delay: 0.2,
          });
        }
        if (helloRef.current) {
          gsap.from(helloRef.current.querySelectorAll("[data-hello]"), {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.35,
          });
        }
        if (arrowRef.current) {
          const paths = arrowRef.current.querySelectorAll("path");
          gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.from(arrowRef.current, {
            opacity: 0,
            duration: 0.3,
            delay: 0.78,
            ease: "power1.out",
          });
          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 0.65,
            ease: "power2.inOut",
            stagger: 0.12,
            delay: 0.8,
          });
        }
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const wrap = photoRef.current;
          const card = tiltRef.current;

          if (wrap) {
            gsap.to(wrap, {
              yPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top 70%",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          if (!wrap || !card) return;

          gsap.set(card, { transformPerspective: 900, transformOrigin: "50% 50%" });
          const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
          const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });

          const onMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            const rect = wrap.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            rotateX(-y * 7);
            rotateY(x * 9);
          };

          const onLeave = () => {
            rotateX(0);
            rotateY(0);
          };

          wrap.addEventListener("pointermove", onMove);
          wrap.addEventListener("pointerleave", onLeave);

          return () => {
            wrap.removeEventListener("pointermove", onMove);
            wrap.removeEventListener("pointerleave", onLeave);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-24 lg:pt-28"
    >
      <div className="frame">
        <div
          ref={topRef}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.74rem] font-semibold tracking-[0.085em] text-ink uppercase"
        >
          <p className="flex items-start gap-2">
            <span className="mt-[0.28rem] inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
            <span>Khorn Molika · Full-Stack Developer</span>
          </p>
          <p className="text-ink-soft">Phnom Penh, KH · 2026</p>
        </div>

        <div className="relative mt-6 pb-3 lg:mt-8">
          <Parallax
            speed={0.5}
            rotate={20}
            scale={0.05}
            className="pointer-events-none absolute top-[14%] right-[1.5%] hidden lg:block"
          >
            <Star4 className="w-7 text-red" />
          </Parallax>
          <h1 className="relative text-center">
            <span className="sr-only">Khorn Molika: </span>
            <span aria-hidden="true" className="block">
              <SplitText
                text="PORTFOLIO"
                tag="span"
                splitType="chars"
                trigger="load"
                effect="rise"
                mask
                delay={38}
                duration={1.05}
                textAlign="center"
                className="block w-full font-display text-[clamp(3.2rem,15vw,14.6rem)] leading-[0.84] tracking-[-0.05em] whitespace-nowrap text-ink uppercase"
              />
            </span>
          </h1>
          <p className="mt-4 text-center text-[0.76rem] font-semibold tracking-[0.1em] text-muted uppercase lg:mt-5">
            Secure systems · Polished interfaces
          </p>
        </div>
      </div>

      <div id="about" className="frame relative scroll-mt-24 pt-14 pb-20 lg:pt-24 lg:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Photo card */}
          <div ref={photoRef} className="relative order-1 lg:col-span-5">
            <figure className="relative mx-auto w-full max-w-[330px] rotate-[-1.2deg] sm:max-w-[350px] lg:mx-0 lg:max-w-[390px] xl:max-w-[460px]">
              <div
                ref={tiltRef}
                className="relative border-2 border-red bg-card p-3 shadow-[8px_8px_0_var(--ink)] will-change-transform"
              >
                {handles.map((position) => (
                  <span
                    key={position}
                    aria-hidden="true"
                    className={cn("selection-handle", position)}
                  />
                ))}

                <div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-paper-2">
                  <Image
                    src="/images/portrait-avatar.png"
                    alt="Khorn Molika, full-stack developer at the FinTech Center of GS of FSA"
                    fill
                    priority
                    sizes="(min-width: 1280px) 460px, (min-width: 1024px) 390px, (min-width: 640px) 350px, 88vw"
                    className="object-contain object-bottom px-2 pt-4 drop-shadow-[0_6px_10px_rgba(51,25,21,0.14)]"
                  />
                </div>

                <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 text-[0.76rem] font-semibold text-ink">
                  <span>Khorn Molika</span>
                  <span className="text-muted">Full-stack developer</span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Intro */}
          <div ref={helloRef} className="relative order-2 lg:col-span-6 lg:col-start-7 lg:pl-4 xl:pl-8">
            <div
              ref={arrowRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -left-[clamp(5.5rem,10.5vw,10rem)] hidden w-[clamp(4rem,5.4vw,5.75rem)] -translate-y-1/2 text-ink xl:block"
            >
              <ArrowDoodle className="w-full" />
            </div>

            <p data-hello className="role-line role-line-red flex items-center gap-2.5">
              <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
              {hero.roleLine}
            </p>

            <h2 data-hello className="display-lg mt-5 text-ink">
              Hello
            </h2>

            <p
              data-hello
              className="mt-6 max-w-[24ch] text-[clamp(1.35rem,2.05vw,1.85rem)] leading-[1.38] font-medium tracking-[-0.015em] text-ink"
            >
              {hero.intro}
            </p>

            <div data-hello className="mt-9 flex flex-wrap items-center gap-3.5">
              <Magnet
                padding={44}
                magnetStrength={5}
                maxOffset={9}
                wrapperClassName="inline-block"
              >
                <Button
                  size="lg"
                  className="h-12 px-6 shadow-[4px_4px_0_var(--red)]"
                  onClick={() => scrollToSection("#work")}
                >
                  Explore work
                  <ArrowDown className="size-4" aria-hidden="true" />
                </Button>
              </Magnet>

              <a
                href={siteConfig.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 border-2 border-ink bg-card px-4 text-[0.88rem] font-semibold text-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-amber"
              >
                <Download className="size-4" aria-hidden="true" />
                Résumé
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
