"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "@/components/SplitText";
import Magnet from "@/components/Magnet";
import { ArrowDoodle, Burst, Star4 } from "@/components/brand/monogram";
import { TechTile } from "@/components/brand/tech-logos";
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
  "left-1/2 -top-[7px] -translate-x-1/2",
  "left-1/2 -bottom-[7px] -translate-x-1/2",
  "-left-[7px] top-1/2 -translate-y-1/2",
  "-right-[7px] top-1/2 -translate-y-1/2",
];

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const helloRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const doodleRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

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
            stagger: 0.07,
            delay: 0.35,
          });
        }
        if (sideRef.current) {
          gsap.from(sideRef.current.querySelectorAll("[data-side]"), {
            y: 22,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.055,
            delay: 0.45,
          });
        }
        if (doodleRef.current) {
          gsap.from(doodleRef.current, {
            opacity: 0,
            x: 16,
            y: -10,
            duration: 0.8,
            ease: "power2.out",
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
            rotateX(-y * 9);
            rotateY(x * 11);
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
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.76rem] font-semibold tracking-[0.085em] text-ink uppercase"
        >
          <p className="flex items-start gap-2">
            <span className="mt-[0.3rem] inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
            <span>Khorn Molika — Software developer / FinTech intern</span>
          </p>
          <p className="text-ink-soft">Phnom Penh, KH · 2026</p>
        </div>

        <div className="relative mt-5 pb-2 lg:mt-7">
          <Burst className="absolute top-1/2 left-[2%] hidden w-10 -translate-y-1/2 rotate-12 text-ink lg:block" />
          <Star4 className="absolute top-[12%] right-[2%] hidden w-8 text-red lg:block" />
          <h1 className="relative text-center">
            <span className="sr-only">Khorn Molika — </span>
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
                className="block w-full font-display text-[clamp(3.3rem,14.2vw,14rem)] leading-[0.82] font-normal tracking-[-0.055em] whitespace-nowrap text-ink uppercase"
              />
            </span>
          </h1>
          <p className="mt-3 text-center text-[0.78rem] font-semibold tracking-[0.1em] text-muted uppercase lg:mt-4">
            Secure systems · Polished interfaces
          </p>
        </div>
      </div>

      <div id="about" className="frame relative scroll-mt-24 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-7 xl:gap-10">
          {/* Photo card */}
          <div ref={photoRef} className="relative order-1 lg:col-span-4">
            <figure className="relative mx-auto w-full max-w-[330px] rotate-[-1.4deg] sm:max-w-[350px] lg:mx-0 lg:max-w-[350px]">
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

                <div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-[#dedad0]">
                  <Image
                    src="/images/portrait-avatar.png"
                    alt="Khorn Molika — software developer and FinTech intern"
                    fill
                    priority
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 350px, 90vw"
                    className="object-contain object-bottom px-2 pt-4 drop-shadow-[0_6px_10px_rgba(17,17,16,0.12)]"
                  />
                  <span className="absolute top-3 left-3 bg-ink px-2 py-1 text-[0.66rem] font-semibold tracking-[0.08em] text-paper uppercase">
                    Phnom Penh · KH
                  </span>
                </div>

                <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 text-[0.76rem] font-semibold text-ink">
                  <span>Khorn Molika</span>
                  <span className="text-muted">Software developer</span>
                </figcaption>
              </div>

              <span
                aria-hidden="true"
                className="paper-tape -top-4 left-1/2 -translate-x-1/2 -rotate-3"
              />
            </figure>

            <div
              ref={doodleRef}
              className="pointer-events-none absolute -right-2 bottom-10 hidden w-16 rotate-[18deg] text-ink lg:block xl:w-20"
            >
              <ArrowDoodle className="w-full" />
            </div>
          </div>

          {/* HELLO */}
          <div ref={helloRef} className="order-2 lg:col-span-4">
            <div data-hello className="flex items-end justify-between gap-4">
              <h2 className="display-lg text-ink">Hello</h2>
              <Star4 className="mb-2 hidden size-7 text-red sm:block lg:hidden xl:block" />
            </div>

            <p
              data-hello
              className="mt-5 text-[clamp(1.2rem,1.7vw,1.45rem)] leading-[1.4] font-medium tracking-[-0.01em] text-ink"
            >
              {hero.intro}
            </p>

            <p data-hello className="mt-3 text-[0.92rem] leading-relaxed text-muted">
              FinTech Development Office · ACLEDA University of Business
            </p>

            <div data-hello className="mt-7 flex flex-wrap items-center gap-3.5">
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

          {/* Skills + quick experience */}
          <div ref={sideRef} className="order-3 lg:col-span-4">
            <div data-side className="flex items-end justify-between gap-4">
              <h2 className="display-md text-ink">Skills</h2>
            </div>

            <div
              data-side
              className="mt-4 grid grid-cols-4 gap-x-3 gap-y-3 sm:max-w-md lg:max-w-none"
            >
              {hero.skills.map((name) => (
                <TechTile key={name} name={name} fluid withLabel />
              ))}
            </div>

            <div data-side className="mt-8">
              <h2 className="display-md text-ink">Experience</h2>
            </div>

            <ul data-side className="mt-4">
              {hero.quickExperience.map((item, index) => (
                <li
                  key={item.role}
                  className={cn(
                    "flex items-start justify-between gap-4 py-3.5",
                    index === 0 ? "pt-0" : "border-t border-ink/15",
                  )}
                >
                  <div>
                    <p className="text-[0.95rem] leading-snug font-semibold text-ink">
                      {item.role}
                    </p>
                    <p className="mt-0.5 text-[0.85rem] text-muted">{item.org}</p>
                  </div>
                  <span className="shrink-0 pt-0.5 text-[0.76rem] font-medium text-red-dark">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
