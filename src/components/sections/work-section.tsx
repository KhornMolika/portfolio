"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import AnimatedHeading from "@/components/motion/animated-heading";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import SpotlightCard from "@/components/SpotlightCard";
import TiltedCard from "@/components/TiltedCard";
import { ProjectPreview } from "@/components/previews/project-previews";
import { Burst } from "@/components/brand/monogram";
import { TechRow } from "@/components/brand/tech-logos";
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
      spotlightColor="rgba(138, 168, 50, 0.16)"
      intensity={0.85}
      spotlightSize={620}
      softness={0.85}
      borderGlow={0}
      grain={0}
      style={
        {
          "--spotlight-card-surface": "#fffdeb",
          "--spotlight-card-shadow": "none",
          "--spotlight-card-border": "transparent",
        } as React.CSSProperties
      }
      className={cn(
        "work-card rounded-none! border-2 border-ink bg-card p-0! text-ink transition-transform duration-300 [box-shadow:8px_8px_0_#331915!important] hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative z-[2] flex h-full flex-col gap-7 p-6 sm:p-8 xl:flex-row xl:items-center xl:gap-12 xl:p-9">
        <div className="flex flex-col xl:w-[41%] xl:flex-none">
          <p className="role-line role-line-red">{project.role}</p>
          <h3 className="display-md mt-3 max-w-[13ch] text-ink">
            {project.title}
          </h3>
          <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-relaxed text-ink-soft">
            {project.summary}
          </p>

          <div className="mt-6">
            <TechRow names={project.stack} size="sm" />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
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
          <TiltedCard
            autoHeight
            containerWidth="100%"
            className="w-full"
            rotateAmplitude={4.5}
            scaleOnHover={1.008}
            perspective={1200}
            smoothness={0.72}
            glare={0.08}
            glareColor="#dce8b0"
            shadow={0}
            parallax={0.45}
            radius={0}
            showTooltip={false}
            gyroscope={false}
            floating={false}
            intro={false}
          >
            <ProjectPreview variant={project.preview} className="w-full" />
          </TiltedCard>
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
            <div>
              <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block h-0.5 w-8 bg-red" aria-hidden="true" />
                The work
              </p>
              <div className="mt-5">
                <AnimatedHeading
                  text="Selected work"
                  className="display-lg max-w-[10ch]"
                  delay={30}
                />
              </div>
            </div>
            <div data-reveal className="max-w-sm md:pb-1.5">
              <p className="body-copy">
                Backend services, product interfaces and the infrastructure underneath.
              </p>
              <a
                href="https://github.com/KhornMolika?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-4 text-sm font-semibold text-ink"
              >
                All repositories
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
              <ArrowDown className="size-3.5 -rotate-90 text-red-dark" aria-hidden="true" />
              Scroll to explore
            </span>
            <span className="h-0.5 flex-1 bg-ink/15">
              <span
                ref={progressRef}
                className="block h-0.5 origin-left scale-x-[0.05] bg-red"
              />
            </span>
            <span className="whitespace-nowrap">{featuredProjects.length} projects</span>
          </div>
        </div>
      </div>

      {/* Mobile, tablet & reduced motion */}
      <div className="work-fallback">
        <div className="frame space-y-8 pb-14">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} selector="" y={28} delay={index * 0.04}>
              <WorkCard project={project} className="w-full" />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Archive */}
      <div className="frame pb-24 md:pb-32">
        <Reveal>
          <div className="flex flex-col gap-4 border-t-2 border-ink pt-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p data-reveal className="role-line role-line-red">
                Archive
              </p>
              <div className="mt-3">
                <AnimatedHeading
                  text="More from the workshop"
                  className="display-md max-w-[13ch]"
                  delay={20}
                />
              </div>
            </div>
            <Parallax speed={0.25} rotate={18} className="hidden sm:block">
              <Burst className="w-14 text-ink" />
            </Parallax>
          </div>

          <ul data-reveal className="mt-8 border-t-2 border-ink">
            {archiveProjects.map((project) => (
              <li key={project.title}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-3 border-b-2 border-ink/15 py-5 transition-colors duration-200 hover:bg-card md:grid-cols-12 md:items-center md:gap-5 md:px-4"
                >
                  <span className="font-display text-[1.25rem] leading-none tracking-[-0.03em] text-ink uppercase transition-colors group-hover:text-red-dark md:col-span-4">
                    {project.title}
                  </span>
                  <span className="text-[0.92rem] leading-snug text-ink-soft md:col-span-5">
                    {project.summary}
                  </span>
                  <span className="md:col-span-2">
                    <TechRow names={project.stack} size="xs" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink md:col-span-1 md:justify-end">
                    <span className="sr-only">{project.linkLabel}</span>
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
