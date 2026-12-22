import { Star4 } from "@/components/brand/monogram";
import Reveal from "@/components/motion/reveal";
import { about, skillGroups } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const toolTiles = [
  { code: "TS", name: "TypeScript", bg: "bg-[#2f5bff] text-white" },
  { code: "Re", name: "React", bg: "bg-[#7cdcf5] text-ink" },
  { code: "Ne", name: "NestJS", bg: "bg-[#e0234e] text-white" },
  { code: "Dj", name: "Django", bg: "bg-[#0c4b33] text-[#a3ef78]" },
  { code: "Py", name: "Python", bg: "bg-[#ffd43b] text-ink" },
  { code: "Sp", name: "Spring", bg: "bg-[#6db33f] text-ink" },
  { code: "Fl", name: "Flutter", bg: "bg-[#0b69b5] text-white" },
  { code: "Kt", name: "Kotlin", bg: "bg-[#7f52ff] text-white" },
  { code: "Pg", name: "Postgres", bg: "bg-[#274b78] text-[#c7dcff]" },
  { code: "Dk", name: "Docker", bg: "bg-[#1d63ed] text-white" },
  { code: "K8", name: "K3s", bg: "bg-[#3b62d9] text-white" },
  { code: "Tf", name: "Terraform", bg: "bg-[#7b42bc] text-white" },
];

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <Star4 className="pointer-events-none absolute top-20 right-[6%] hidden w-14 text-red lg:block" />

      <div className="frame section-pad">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div data-reveal>
              <p className="role-line role-line-red flex items-center gap-2.5">
                <span className="inline-block h-0.5 w-8 bg-red" aria-hidden="true" />
                Toolkit
              </p>
              <h2 className="display-lg mt-5 max-w-[11ch]">What I build with.</h2>
            </div>
            <p data-reveal className="body-copy max-w-md md:pb-1.5">
              Tools are only useful when they serve the product. These are the ones
              I reach for — grouped by the problems they solve, with the work that
              proves them.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div
            data-reveal
            className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12"
          >
            {toolTiles.map((tile) => (
              <div key={tile.code} className="min-w-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex aspect-square w-full items-center justify-center rounded-2xl font-display text-[clamp(1.1rem,1.7vw,1.7rem)] leading-none tracking-[-0.04em] shadow-[4px_4px_0_var(--ink)]",
                    tile.bg,
                  )}
                >
                  {tile.code}
                </span>
                <span className="mt-2 block text-center text-[0.78rem] font-semibold text-ink">
                  {tile.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                data-reveal
                className="hard-card flex flex-col p-6 transition-transform duration-200 hover:-translate-y-1 md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display-sm max-w-[12ch]">{group.title}</h3>
                  <span className="mt-1 inline-block size-3 shrink-0 bg-red" aria-hidden="true" />
                </div>
                <p className="mt-4 text-[0.97rem] leading-relaxed text-ink-soft">
                  {group.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border-2 border-ink/20 bg-paper px-2.5 py-1 text-[0.8rem] font-medium text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="mt-6 flex items-start gap-2 border-t-2 border-ink/10 pt-4 text-[0.82rem] leading-snug font-medium text-ink-soft">
                  <span className="mt-[0.42rem] inline-block size-2 shrink-0 bg-red" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-ink">In practice:</span> {group.proof}
                  </span>
                </p>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="mt-10 flex flex-col gap-3 border-t-2 border-ink pt-5 text-sm leading-relaxed text-ink-soft md:flex-row md:items-center md:justify-between"
          >
            <p>
              <span className="font-semibold text-ink">Beyond tools:</span>{" "}
              {about.workingStyle}
            </p>
            <p className="shrink-0">
              <span className="font-semibold text-ink">Languages:</span> {about.languages}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
