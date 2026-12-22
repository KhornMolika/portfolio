"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/motion/reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { ProjectPreview } from "@/components/previews/project-previews";
import { Burst } from "@/components/brand/monogram";
import { Button } from "@/components/ui/button";
import { archiveProjects, featuredProjects, type FeaturedProject } from "@/content/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function WorkCard({
  project,
  className,
}: {
  project: FeaturedProject;
  className?: string;
}) {
  return (
    <SpotlightCard
      spotlightColor="rgba(255, 59, 48, 0.12)"
      intensity={0.8}
      spotlightSize={620}
      softness={0.85}
      borderGlow={0}
      grain={0}
      style={
        {
          "--spotlight-card-surface": "#fbfaf7",
          "--spotlight-card-shadow": "none",
          "--spotlight-card-border": "transparent",
        } as React.CSSProperties
      }
      className={cn(
        "work-card rounded-none! border-2 border-ink bg-card p-0! text-ink [box-shadow:8px_8px_0_#111110!important]",
        className,
      )}
    >
      <div className="relative z-[2] flex h-full flex-col gap-8 p-6 sm:p-8 xl:flex-row xl:items-center xl:gap-12 xl:p-9">
        <div className="flex flex-col xl:w-[41%] xl:flex-none">
          <p className="role-line role-line-red">{project.role}</p>
          <h3 className="display-md mt-4 max-w-[13ch] text-ink">
            {project.title}
          </h3>
          <p className="body-copy mt-5 max-w-[31rem]">{project.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tool) => (
              <span
                key={tool}
                className="border-2 border-ink/20 bg-paper px-2.5 py-1 text-[0.78rem] font-medium text-ink"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.links.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-sm text-ink-soft"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Button
                  key={link.href}
                  asChild
                  className="h-11 px-5 shadow-[4px_4px_0_var(--red)]"
                >
                  <Link href={link.href}>
                    {link.label}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              ),
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <ProjectPreview variant={project.preview} className="w-full" />
          <p className="mt-3 text-[0.78rem] text-muted">
            Interface preview · built from features in the public repository
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function WorkSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1440px) and (prefers-reduced-motion: no-preference)", () => {
      const rail = railRef.current;
      const track = trackRef.current;
      const progress = progressRef.current;
      if (!rail || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: rail,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) gsap.set(progress, { scaleX: Math.max(0.05, self.progress) });
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="selected-work"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <div className="frame pt-20 pb-10 md:pt-28">
        <Reveal>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div data-reveal>
              <p className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block h-0.5 w-8 bg-red" aria-hidden="true" />
                The work
              </p>
              <h2 className="display-lg mt-5 max-w-[10ch]">Selected work</h2>
            </div>
            <div data-reveal className="max-w-md md:pb-1.5">
              <p className="body-copy">
                Three more systems that show how I think across backend services,
                product interfaces and the infrastructure underneath.
              </p>
              <a
                href="https://github.com/KhornMolika?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-4 text-sm font-semibold text-ink"
              >
                Browse all repositories
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Desktop: GSAP pinned horizontal rail */}
      <div ref={railRef} className="work-rail relative h-[100svh] overflow-hidden">
        <div className="flex h-full items-center pt-20 pb-10">
          <div
            ref={trackRef}
            className="work-track flex w-max items-stretch gap-7 will-change-transform"
          >
            {featuredProjects.map((project) => (
              <WorkCard
                key={project.slug}
                project={project}
                className="w-[70vw] max-w-[82rem] shrink-0"
              />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10">
          <div className="frame flex items-center gap-5 text-[0.78rem] font-medium text-ink-soft">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <ArrowDown className="size-3.5 -rotate-90 text-red" aria-hidden="true" />
              Keep scrolling to move through the work
            </span>
            <span className="h-0.5 flex-1 bg-ink/15">
              <span
                ref={progressRef}
                className="block h-0.5 origin-left scale-x-[0.05] bg-red"
              />
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              {featuredProjects.length} projects
            </span>
          </div>
        </div>
      </div>

      {/* Mobile, tablet & reduced motion */}
      <div className="work-fallback">
        <div className="frame space-y-8 pb-14">
          {featuredProjects.map((project) => (
            <WorkCard key={project.slug} project={project} className="w-full" />
          ))}
        </div>
      </div>

      {/* Archive */}
      <div className="frame pb-24 md:pb-32">
        <Reveal>
          <div
            data-reveal
            className="flex flex-col gap-4 border-t-2 border-ink pt-10 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="role-line role-line-red">Archive</p>
              <h3 className="display-md mt-3">More from the workshop</h3>
            </div>
            <Burst className="hidden w-14 text-ink sm:block" />
          </div>

          <ul data-reveal className="mt-8 border-t-2 border-ink">
            {archiveProjects.map((project) => (
              <li key={project.title}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 border-b-2 border-ink/15 py-6 transition-colors duration-200 hover:bg-card md:grid-cols-12 md:items-baseline md:gap-6 md:px-4"
                >
                  <span className="font-display text-[1.35rem] leading-none tracking-[-0.03em] text-ink uppercase transition-colors group-hover:text-red-dark md:col-span-4">
                    {project.title}
                  </span>
                  <span className="text-[0.8rem] font-semibold text-red-dark md:col-span-3">
                    {project.discipline}
                  </span>
                  <span className="text-[0.94rem] leading-relaxed text-ink-soft md:col-span-4">
                    {project.summary}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink md:col-span-1 md:justify-end">
                    <span className="md:sr-only">{project.linkLabel}</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
