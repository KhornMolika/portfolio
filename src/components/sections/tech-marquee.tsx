"use client";

import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { Star4 } from "@/components/brand/monogram";
import { TECHNOLOGIES, type TechKey } from "@/components/brand/tech-logos";
import { cn } from "@/lib/utils";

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

const logos: LogoItem[] = items.map(({ key, color }) => {
  const spec = TECHNOLOGIES[key];
  const Icon = spec.icon;
  return {
    title: spec.label,
    ariaLabel: spec.label,
    node: (
      <span className="flex items-center gap-2.5 pl-7">
        <Icon className={cn("size-6 shrink-0", color)} aria-hidden="true" />
        <span className="font-display text-[1.02rem] leading-none tracking-[-0.02em] text-ink uppercase">
          {spec.label}
        </span>
        <Star4 className="ml-6 size-3.5 shrink-0 text-red" />
      </span>
    ),
  };
});

export default function TechMarquee() {
  return (
    <section
      aria-label="Core technologies"
      className="relative overflow-hidden border-y-2 border-ink bg-card py-3.5"
    >
      <LogoLoop
        logos={logos}
        speed={70}
        direction="left"
        logoHeight={26}
        gap={0}
        pauseOnHover
        hoverSpeed={10}
        fadeOut
        fadeOutColor="#fbfaf7"
        fadeOutWidth={0.07}
        scaleOnHover={false}
        draggable={false}
        intro={false}
        ariaLabel="Core technologies"
      />
    </section>
  );
}
