"use client";

import SplitText from "@/components/SplitText";

export default function FooterWordmark() {
  return (
    <p aria-hidden="true" className="select-none pt-2 pb-2 text-center">
      <SplitText
        text="KHORN MOLIKA"
        tag="span"
        splitType="words"
        trigger="view"
        effect="rise"
        mask
        threshold={0.01}
        rootMargin="0px"
        delay={26}
        duration={0.95}
        staggerFrom="center"
        textAlign="center"
        className="inline-block font-display text-[clamp(2.15rem,10.4vw,10.5rem)] leading-[0.8] font-normal tracking-[-0.055em] whitespace-nowrap text-paper uppercase"
      />
    </p>
  );
}
