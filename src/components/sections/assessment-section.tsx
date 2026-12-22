import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Burst } from "@/components/brand/monogram";
import QuizDemo from "@/components/assessment/quiz-demo";
import Reveal from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const content = {
  role: "FinTech Development Office · Software Development Intern",
  title: "Assessment Service",
  summary: "One reusable assessment engine for courses, surveys, risk checks and live quizzes.",
  paragraphs: [
    "I built the multi-tenant NestJS API behind a shared assessment platform: nine question types, real-time quiz sessions, AI-assisted grading, webhook events, OAuth2 client credentials and Redis-backed rate limits.",
    "The Next.js frontend is exposed as a module-federated micro-frontend, so other products can embed authoring and delivery without rebuilding the engine.",
  ],
  capabilities: [
    "9 question types with flexible scoring and partial credit",
    "Real-time, Kahoot-style sessions over WebSockets",
    "Provider-agnostic AI grading: Gemini, Claude, DeepSeek, Groq or Ollama",
    "Multi-tenant isolation, OAuth2, Argon2id and Redis rate limits",
  ],
  stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "Socket.IO", "Next.js", "Module Federation", "Docker"],
};

export default function AssessmentSection() {
  return (
    <section
      id="work"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <Burst className="pointer-events-none absolute top-16 right-[4%] hidden w-24 text-ink/10 lg:block" />

      <div className="frame section-pad relative">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
              <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
              Featured build · {content.role}
            </p>
            <span
              data-reveal
              className="border-2 border-ink bg-card px-3 py-1.5 text-[0.76rem] font-semibold text-ink shadow-[3px_3px_0_var(--ink)]"
            >
              Internship project
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 data-reveal className="display-lg text-ink lg:col-span-8">
              Assessment Service
            </h2>
            <p
              data-reveal
              className="text-[1.05rem] leading-relaxed font-medium text-ink-soft lg:col-span-4 lg:pb-1.5 lg:text-[1.12rem]"
            >
              {content.summary}
            </p>
          </div>
          <div data-reveal className="ink-rule mt-8" />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="space-y-5">
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  className={
                    index === 0
                      ? "text-[clamp(1.08rem,1.4vw,1.3rem)] leading-[1.55] font-medium text-ink"
                      : "body-copy"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <ul data-reveal className="article-list mt-8">
              {content.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>

            <div data-reveal className="mt-8 flex flex-wrap gap-2">
              {content.stack.map((tool) => (
                <span
                  key={tool}
                  className="border-2 border-ink bg-card px-2.5 py-1 text-[0.78rem] font-medium text-ink shadow-[2px_2px_0_var(--ink)]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div data-reveal className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg" className="shadow-[4px_4px_0_var(--red)]">
                <Link href="/work/assessment-service">
                  Read the case study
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
              <a
                href="https://github.com/KhornMolika/assessment-service"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-sm text-ink-soft"
              >
                Frontend repository
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div data-reveal>
              <QuizDemo />
              <p className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.8rem] text-muted">
                <span>
                  Interface preview · built from the service&apos;s real question types,
                  auth model and realtime stack.
                </span>
                <span className="font-semibold text-red-dark">Interactive</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
