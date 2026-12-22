"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "@/components/SplitText";
import Magnet from "@/components/Magnet";
import { ArrowDoodle, Burst, Star4 } from "@/components/brand/monogram";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/portfolio";
import { scrollToSection } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skillTiles = [
  { code: "TS", name: "TypeScript", bg: "bg-[#2f5bff]", fg: "text-white" },
  { code: "Re", name: "React", bg: "bg-[#7cdcf5]", fg: "text-ink" },
  { code: "Ne", name: "NestJS", bg: "bg-[#e0234e]", fg: "text-white" },
  { code: "Dj", name: "Django", bg: "bg-[#0c4b33]", fg: "text-[#a3ef78]" },
  { code: "Pg", name: "Postgres", bg: "bg-[#274b78]", fg: "text-[#c7dcff]" },
  { code: "Fl", name: "Flutter", bg: "bg-[#0b69b5]", fg: "text-white" },
  { code: "K8", name: "K3s", bg: "bg-[#3b62d9]", fg: "text-white" },
  { code: "Py", name: "Python", bg: "bg-[#ffd43b]", fg: "text-ink" },
];

const quickExperience = [
  {
    role: "Software Development Intern",
    org: "FinTech Development Office",
    period: "Internship",
    note: "Reusable assessment service for learning, risk checks and live quizzes.",
  },
  {
    role: "Volunteer Field Team",
    org: "ABU ROBOCON Competition",
    period: "2023",
    note: "Managed practice fields and coordinated competition schedules.",
  },
];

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
            rotate: -4,
            duration: 1.05,
            ease: "power3.out",
            delay: 0.2,
          });
        }
        if (helloRef.current) {
          const items = helloRef.current.querySelectorAll("[data-hello]");
          gsap.from(items, {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.075,
            delay: 0.35,
          });
        }
        if (sideRef.current) {
          const items = sideRef.current.querySelectorAll("[data-side]");
          gsap.from(items, {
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
          if (photoRef.current) {
            gsap.to(photoRef.current, {
              yPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: photoRef.current,
                start: "top 70%",
                end: "bottom top",
                scrub: true,
              },
            });
          }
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
          <Star4 className="absolute top-[18%] right-[3%] hidden w-8 text-red lg:block" />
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
          <p className="mt-3 text-center text-[0.78rem] font-semibold tracking-[0.12em] text-muted uppercase lg:mt-4">
            Secure systems · Polished interfaces
          </p>
        </div>
      </div>

      <div
        id="about"
        className="frame relative scroll-mt-24 pt-10 pb-16 lg:pt-14 lg:pb-24"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-7 xl:gap-10">
          {/* Photo card */}
          <div ref={photoRef} className="relative order-1 lg:col-span-4">
            <figure className="relative mx-auto w-full max-w-[330px] rotate-[-1.4deg] sm:max-w-[360px] lg:mx-0 lg:max-w-[350px]">
              <div className="relative border-2 border-red bg-card p-3 shadow-[8px_8px_0_var(--ink)]">
                {handles.map((position) => (
                  <span
                    key={position}
                    aria-hidden="true"
                    className={cn("selection-handle", position)}
                  />
                ))}

                <div className="paper-subtle relative aspect-[4/5] overflow-hidden border border-ink/10">
                  <Image
                    src="/images/portrait-emerald.png"
                    alt="Khorn Molika — software developer and FinTech intern"
                    fill
                    priority
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 360px, 90vw"
                    className="object-contain object-bottom px-2 pt-4"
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
              className="pointer-events-none absolute -right-2 bottom-8 hidden w-16 rotate-[18deg] text-ink lg:block xl:w-20"
            >
              <ArrowDoodle className="w-full" />
            </div>
          </div>

          {/* HELLO */}
          <div ref={helloRef} className="order-2 lg:col-span-4">
            <div data-hello className="flex items-end justify-between gap-4">
              <h2 className="display-lg text-ink">Hello</h2>
              <span className="mb-1.5 hidden font-display text-[1.9rem] leading-none text-red sm:block lg:hidden xl:block">
                ✳
              </span>
            </div>

            <p
              data-hello
              className="mt-5 text-[1.04rem] leading-relaxed font-medium text-ink sm:text-[1.1rem]"
            >
              I&apos;m Khorn Molika — a software developer and FinTech intern. I
              build secure, reusable backend systems and interfaces that feel
              effortless.
            </p>

            <p data-hello className="mt-3.5 text-[0.95rem] leading-relaxed text-muted">
              Studying Computer Science &amp; Engineering at ACLEDA University of
              Business and Cyber Security at TUX Global Institute. Currently a
              Software Development Intern at the FinTech Development Office.
            </p>

            <div data-hello className="mt-6 flex flex-wrap items-center gap-3.5">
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
                  Explore selected work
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

            <p
              data-hello
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8rem] font-medium text-ink-soft"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-red" aria-hidden="true" />
                Phnom Penh, Cambodia
              </span>
              <span className="text-muted">Khmer · English</span>
            </p>
          </div>

          {/* Skills + quick experience */}
          <div ref={sideRef} className="order-3 lg:col-span-4">
            <div data-side className="flex items-end justify-between gap-4">
              <h2 className="display-md text-ink">Skills</h2>
              <span className="mb-1 text-[0.76rem] font-semibold tracking-[0.08em] text-muted uppercase">
                Daily toolkit
              </span>
            </div>

            <div
              data-side
              className="mt-4 grid grid-cols-4 gap-x-2.5 gap-y-3 sm:max-w-md lg:max-w-none"
            >
              {skillTiles.map((tile) => (
                <div key={tile.code} title={tile.name}>
                  <span
                    className={cn(
                      "flex aspect-square w-full items-center justify-center rounded-xl font-display text-[0.95rem] leading-none shadow-[2px_2px_0_var(--ink)]",
                      tile.bg,
                      tile.fg,
                    )}
                    aria-hidden="true"
                  >
                    {tile.code}
                  </span>
                  <span className="mt-1.5 block text-center text-[0.68rem] font-semibold tracking-[0.02em] text-ink-soft">
                    {tile.name}
                  </span>
                </div>
              ))}
            </div>

            <div data-side className="mt-8 flex items-end justify-between gap-4">
              <h2 className="display-md text-ink">Experience</h2>
            </div>

            <ul data-side className="mt-4">
              {quickExperience.map((item, index) => (
                <li
                  key={item.role}
                  className={cn(
                    "py-3.5",
                    index === 0 ? "pt-0" : "border-t border-ink/15",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[0.95rem] leading-snug font-semibold text-ink">
                      {item.role}
                    </p>
                    <span className="shrink-0 text-[0.74rem] font-medium text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[0.85rem] font-medium text-red-dark">
                    {item.org}
                  </p>
                  <p className="mt-1.5 text-[0.85rem] leading-snug text-ink-soft">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
