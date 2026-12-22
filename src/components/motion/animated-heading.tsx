"use client";

import SplitText from "@/components/SplitText";
import { cn } from "@/lib/utils";

export default function AnimatedHeading({
  text,
  className,
  splitType = "words",
  delay = 28,
  duration = 0.9,
  staggerFrom = "start",
}: {
  text: string;
  className?: string;
  splitType?: "chars" | "words" | "lines";
  delay?: number;
  duration?: number;
  staggerFrom?: "start" | "center" | "end" | "edges" | "random";
}) {
  return (
    <SplitText
      text={text}
      tag="h2"
      splitType={splitType}
      trigger="view"
      effect="rise"
      mask
      delay={delay}
      duration={duration}
      staggerFrom={staggerFrom}
      textAlign="left"
      className={cn("font-display text-ink uppercase", className)}
    />
  );
}
