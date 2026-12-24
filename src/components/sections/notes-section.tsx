import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimatedHeading from "@/components/motion/animated-heading";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import { Star4 } from "@/components/brand/monogram";
import { notes } from "@/content/notes";

export default function NotesSection() {
  return (
    <section
      id="notes"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-card text-ink"
    >
      <Parallax
        speed={0.3}
        rotate={22}
        scale={0.05}
        className="pointer-events-none absolute top-16 right-[5%] hidden lg:block"
      >
        <Star4 className="w-14 text-red" />
      </Parallax>

      <div className="frame section-pad">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
                Notes
              </p>
              <div className="mt-5">
                <AnimatedHeading
                  text="Notes from the build."
                  className="display-lg max-w-[11ch]"
                  delay={30}
                />
              </div>
            </div>
            <p data-reveal className="max-w-xs text-[0.98rem] leading-relaxed font-medium text-ink-soft md:pb-2 md:text-right">
              Short engineering notes on secure platforms, integrations and FinTech delivery.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid gap-5 md:grid-cols-3">
            {notes.map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}`}
                data-reveal
                className="hard-card group flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[0.72rem] font-semibold tracking-[0.07em] text-red-dark uppercase">
                  {note.label}
                </p>
                <h3 className="mt-3 font-display text-[1.32rem] leading-[1.08] tracking-[-0.025em] text-ink uppercase">
                  {note.title}
                </h3>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">
                  {note.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t-2 border-ink/10 pt-5">
                  <span className="text-[0.76rem] font-semibold text-muted">
                    {note.readingTime}
                  </span>
                  <ArrowUpRight
                    className="size-5 text-red-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
