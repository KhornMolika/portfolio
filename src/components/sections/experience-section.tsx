import { ArrowUpRight, Download } from "lucide-react";
import { Star4 } from "@/components/brand/monogram";
import AnimatedHeading from "@/components/motion/animated-heading";
import Reveal from "@/components/motion/reveal";
import { education, experience, siteConfig } from "@/content/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <div className="frame section-pad">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
                Background
              </p>
              <div className="mt-5">
                <AnimatedHeading
                  text="The path so far."
                  className="display-lg max-w-[11ch]"
                  delay={30}
                />
              </div>
            </div>
            <p data-reveal className="max-w-xs text-[0.98rem] leading-relaxed font-medium text-ink-soft md:pb-2 md:text-right">
              Electronics → computer science → cybersecurity → FinTech.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <Reveal className="lg:col-span-6">
            <div data-reveal className="flex items-center justify-between gap-4 border-b-2 border-ink pb-4">
              <h3 className="display-md">Experience</h3>
              <Star4 className="size-7 text-red" />
            </div>

            <ol>
              {experience.map((item) => (
                <li
                  key={`${item.role}-${item.organization}`}
                  data-reveal
                  className="grid grid-cols-1 gap-2 border-b-2 border-ink/15 py-6 sm:grid-cols-[6.5rem_1fr] sm:gap-5"
                >
                  <span className="pt-0.5 text-[0.8rem] font-semibold tracking-[0.03em] text-red-dark uppercase">
                    {item.period}
                  </span>
                  <div>
                    <h4 className="font-display text-[1.25rem] leading-[1.08] tracking-[-0.025em] text-ink uppercase">
                      {item.role}
                    </h4>
                    <p className="mt-1.5 text-[0.9rem] font-semibold text-ink">
                      {item.organization}
                    </p>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div data-reveal className="mt-7">
              <a
                href={siteConfig.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 border-2 border-ink bg-ink px-5 text-sm font-semibold text-paper shadow-[4px_4px_0_var(--red)] transition-all duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-red-dark hover:text-white"
              >
                <Download className="size-4" aria-hidden="true" />
                Full résumé
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <div data-reveal className="flex items-center justify-between gap-4 border-b-2 border-ink pb-4">
              <h3 className="display-md">Education</h3>
              <Star4 className="size-7 text-ink" />
            </div>

            <ol>
              {education.map((item) => (
                <li
                  key={item.qualification}
                  data-reveal
                  className="grid grid-cols-1 gap-2 border-b-2 border-ink/15 py-6 sm:grid-cols-[6.5rem_1fr] sm:gap-5"
                >
                  <span className="pt-1 text-[0.8rem] font-semibold tracking-[0.03em] text-red-dark uppercase">
                    {item.period}
                  </span>
                  <div>
                    <h4 className="font-display text-[1.12rem] leading-[1.15] tracking-[-0.02em] text-ink uppercase">
                      {item.qualification}
                    </h4>
                    <p className="mt-1.5 text-[0.9rem] leading-snug font-semibold text-ink">
                      {item.institution}
                    </p>
                    {item.note ? (
                      <p className="mt-2 inline-flex bg-ink px-2.5 py-1 text-[0.76rem] font-medium text-paper">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
