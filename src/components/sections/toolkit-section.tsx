import { Star4 } from "@/components/brand/monogram";
import { TechTile } from "@/components/brand/tech-logos";
import AnimatedHeading from "@/components/motion/animated-heading";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import { skillGroups, toolkit } from "@/content/portfolio";

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <Parallax
        speed={0.3}
        rotate={20}
        scale={0.04}
        className="pointer-events-none absolute top-20 right-[6%] hidden lg:block"
      >
        <Star4 className="w-14 text-red" />
      </Parallax>

      <div className="frame section-pad">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block h-0.5 w-8 bg-red" aria-hidden="true" />
                Toolkit
              </p>
              <div className="mt-5">
                <AnimatedHeading
                  text="What I build with."
                  className="display-lg max-w-[11ch]"
                  delay={30}
                />
              </div>
            </div>
            <p data-reveal className="max-w-xs text-[0.98rem] leading-relaxed font-medium text-ink-soft md:pb-2 md:text-right">
              The right tool for the problem — nothing extra.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-11">
          <div
            data-reveal
            className="grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-6 lg:grid-cols-9"
          >
            {toolkit.technologies.map((name) => (
              <TechTile key={name} name={name} fluid withLabel />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                data-reveal
                className="hard-card p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.12rem] leading-none tracking-[-0.02em] text-ink uppercase">
                    {group.title}
                  </h3>
                  <span className="inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
                </div>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-soft">
                  {group.line}
                </p>
                <p className="mt-3 text-[0.8rem] leading-relaxed font-medium text-muted">
                  {group.tools.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
