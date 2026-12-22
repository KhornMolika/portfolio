"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Star4 } from "@/components/brand/monogram";
import { TECHNOLOGIES, type TechKey } from "@/components/brand/tech-logos";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const items: { key: TechKey; color: string }[] = [
  { key: "typescript", color: "text-[#3178c6]" },
  { key: "react", color: "text-[#149eca]" },
  { key: "nestjs", color: "text-[#e0234e]" },
  { key: "django", color: "text-[#1f7a53]" },
  { key: "postgresql", color: "text-[#336791]" },
  { key: "flutter", color: "text-[#02569b]" },
  { key: "kubernetes", color: "text-[#326ce5]" },
  { key: "docker", color: "text-[#1d63ed]" },
  { key: "redis", color: "text-[#d9362b]" },
  { key: "python", color: "text-[#3776ab]" },
];

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map(({ key, color }) => {
        const spec = TECHNOLOGIES[key];
        const Icon = spec.icon;
        return (
          <span key={key} className="flex shrink-0 items-center">
            <span className="mx-6 flex items-center gap-2.5">
              <Icon className={cn("size-6 shrink-0", color)} aria-hidden="true" />
              <span className="font-display text-[1.02rem] leading-none tracking-[-0.02em] text-ink uppercase">
                {spec.label}
              </span>
            </span>
            <Star4 className="size-3.5 shrink-0 text-red" />
          </span>
        );
      })}
    </div>
  );
}

export default function TechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      });

      const slow = () => gsap.to(tween, { timeScale: 0.2, duration: 0.45, overwrite: true });
      const play = () => gsap.to(tween, { timeScale: 1, duration: 0.45, overwrite: true });

      viewport.addEventListener("pointerenter", slow);
      viewport.addEventListener("pointerleave", play);

      return () => {
        tween.kill();
        viewport.removeEventListener("pointerenter", slow);
        viewport.removeEventListener("pointerleave", play);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      aria-label="Core technologies"
      className="relative overflow-hidden border-y-2 border-ink bg-card py-4 motion-reduce:hidden"
    >
      <div ref={viewportRef} className="overflow-hidden">
        <div ref={trackRef} className="flex w-max will-change-transform">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-card to-transparent" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-card to-transparent" aria-hidden="true" />
    </section>
  );
}
