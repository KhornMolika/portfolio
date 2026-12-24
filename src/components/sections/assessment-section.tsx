import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Burst } from "@/components/brand/monogram";
import { TechRow, type TechKey } from "@/components/brand/tech-logos";
import QuizDemo from "@/components/assessment/quiz-demo";
import AnimatedHeading from "@/components/motion/animated-heading";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const summary = "One reusable engine for courses, surveys, risk checks and live quizzes.";
const description =
  "Multi-tenant NestJS API and Next.js admin frontend: nine question types, real-time sessions, AI grading and OAuth2 security.";
const capabilities = [
  "9 question types · self-paced & real-time",
  "Socket.IO live sessions backed by Redis",
  "OAuth2, Argon2id & multi-provider AI grading",
];
const stack: TechKey[] = [
  "nestjs",
  "typescript",
  "postgresql",
  "redis",
  "socketio",
  "nextjs",
  "docker",
];

export default function AssessmentSection() {
  return (
    <section
      id="work"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <Parallax
        speed={0.35}
        rotate={22}
        className="pointer-events-none absolute top-16 right-[4%] hidden lg:block"
      >
        <Burst className="w-24 text-ink/10" />
      </Parallax>

      <div className="frame section-pad relative">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
              <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
              Featured build
            </p>
            <span
              data-reveal
              className="border-2 border-ink bg-card px-3 py-1.5 text-[0.76rem] font-semibold text-ink shadow-[3px_3px_0_var(--ink)]"
            >
              FinTech Center of GS of FSA · Full-Stack Engineering Intern
            </span>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <AnimatedHeading
                text="Assessment Service"
                className="display-lg text-ink"
                delay={30}
              />
            </div>
            <p
              data-reveal
              className="text-[1.02rem] leading-relaxed font-medium text-ink-soft lg:col-span-4 lg:pb-1.5"
            >
              {summary}
            </p>
          </div>
          <div data-reveal className="ink-rule mt-8" />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <Reveal className="lg:col-span-5">
            <p
              data-reveal
              className="text-[clamp(1.08rem,1.4vw,1.28rem)] leading-[1.55] font-medium text-ink"
            >
              {description}
            </p>

            <ul data-reveal className="mt-6 grid gap-3">
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3 text-[0.96rem] leading-snug text-ink-soft">
                  <span className="mt-[0.42rem] inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-7">
              <TechRow names={stack} size="sm" />
            </div>

            <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg" className="shadow-[4px_4px_0_var(--red)]">
                <Link href="/work/assessment-service">
                  Read case study
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <a
                href="https://github.com/KhornMolika/assessment-service-backend"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-sm text-ink-soft"
              >
                <Github className="size-4 text-ink" aria-hidden="true" />
                API repository
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div data-reveal>
              <QuizDemo />
              <p className="mt-4 flex items-center justify-between gap-2 text-[0.8rem] text-muted">
                <span>Live preview · built from the real question types</span>
                <span className="font-semibold text-red-dark">Try it</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
