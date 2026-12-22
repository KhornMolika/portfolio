"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { TechRow, type TechKey } from "@/components/brand/tech-logos";
import { cn } from "@/lib/utils";

type ExplorerTab = {
  id: string;
  label: string;
  eyebrow: string;
  summary: string;
  points: string[];
  stack: TechKey[];
};

type ExplorerConfig = {
  title: string;
  caption: string;
  tabs: ExplorerTab[];
};

export const CASE_STUDY_EXPLORERS: Record<"assessment" | "super-app" | "hotel", ExplorerConfig> = {
  assessment: {
    title: "How the engine fits together",
    caption: "Pick a layer to see what it does.",
    tabs: [
      {
        id: "api",
        label: "API",
        eyebrow: "Core service",
        summary:
          "A multi-tenant NestJS API for question banks, assessments, attempts, grading and reporting.",
        points: [
          "Request-scoped tenant context and repository-level isolation",
          "Nine question types with mode-aware scoring",
          "OAuth2 client credentials, Argon2id secrets and per-client rate limits",
        ],
        stack: ["nestjs", "typescript", "postgresql", "redis"],
      },
      {
        id: "live",
        label: "Live sessions",
        eyebrow: "Real-time",
        summary:
          "Kahoot-style quiz sessions with shared state and background jobs across API instances.",
        points: [
          "Socket.IO gateway for host and participant events",
          "Redis-backed shared session state",
          "Bull queues for scheduled and deferred work",
        ],
        stack: ["socketio", "redis", "typescript", "docker"],
      },
      {
        id: "ai",
        label: "AI grading",
        eyebrow: "Grading",
        summary:
          "Objective answers are graded deterministically; open-ended responses use a provider-agnostic AI layer.",
        points: [
          "One adapter interface for Gemini, Claude, DeepSeek, Groq or Ollama",
          "Provider selected through environment configuration",
          "Postman and Newman flows for repeatable API checks",
        ],
        stack: ["typescript", "nestjs", "postgresql", "docker"],
      },
      {
        id: "integration",
        label: "Integration",
        eyebrow: "Embedding",
        summary:
          "Other products embed assessment authoring and delivery without rebuilding the engine.",
        points: [
          "Next.js admin with shadcn/ui, exposed as a module-federated remote",
          "REST, Socket.IO and webhook integration paths",
          "Swagger docs and architecture decision records",
        ],
        stack: ["nextjs", "react", "tailwind", "typescript"],
      },
    ],
  },
  "super-app": {
    title: "Follow a mini app through the platform",
    caption: "Five stages from partner submission to release.",
    tabs: [
      {
        id: "submit",
        label: "Submit",
        eyebrow: "Partner portal",
        summary: "Partners register and submit mini apps through the Next.js backoffice.",
        points: [
          "Next.js 16 backoffice with a phone simulator",
          "NestJS gateway records lifecycle state in PostgreSQL",
          "Auth, signing keys and release APIs live in the gateway",
        ],
        stack: ["nextjs", "nestjs", "postgresql", "typescript"],
      },
      {
        id: "validate",
        label: "Validate",
        eyebrow: "Automated review",
        summary: "The gateway asks Jenkins to run validation checks before a build is approved.",
        points: [
          "Security and reachability validation",
          "Webhook callbacks advance lifecycle state",
          "Containerised services for local orchestration",
        ],
        stack: ["jenkins", "nestjs", "docker", "postgresql"],
      },
      {
        id: "test-build",
        label: "Test build",
        eyebrow: "Android build",
        summary: "Approved mini apps move to an automated arm64-v8a Android test build.",
        points: [
          "Fastlane produces the Android APK",
          "Artefacts are pushed to the Nexus apk-test-builds repository",
          "Release artefacts live in a separate Nexus repository",
        ],
        stack: ["jenkins", "flutter", "docker", "nextjs"],
      },
      {
        id: "device-test",
        label: "Device test",
        eyebrow: "Real-device testing",
        summary:
          "Test builds stream to a physical Android phone, with a JS bridge inspector for debugging.",
        points: [
          "Streaming APK download from the backoffice",
          "Inspect biometrics, location and camera bridge calls",
          "Flutter runtime with host–embedded communication",
        ],
        stack: ["flutter", "nextjs", "typescript", "docker"],
      },
      {
        id: "release",
        label: "Release",
        eyebrow: "Distribution",
        summary:
          "Validated builds are promoted while Nexus separates test artefacts from releases.",
        points: [
          "Controlled distribution inside the super-app ecosystem",
          "Research into more independent mini-app release flows",
          "TypeORM and PostgreSQL for lifecycle records",
        ],
        stack: ["nestjs", "postgresql", "jenkins", "docker"],
      },
    ],
  },
  hotel: {
    title: "Three layers, one booking product",
    caption: "Switch between frontend, API and infrastructure.",
    tabs: [
      {
        id: "frontend",
        label: "Frontend",
        eyebrow: "React Router 7",
        summary: "A responsive booking experience for rooms, dates, events and reservations.",
        points: [
          "Home, rooms, reservation, events and contact routes",
          "Tailwind CSS v4 interface with Google sign-in",
          "Axios API layer connecting to the Spring Boot service",
        ],
        stack: ["react", "typescript", "tailwind"],
      },
      {
        id: "api",
        label: "API",
        eyebrow: "Spring Boot · Java 21",
        summary:
          "A secure reservation API for rooms, bookings, reviews, receipts, events and media.",
        points: [
          "JWT and refresh-token authentication",
          "PostgreSQL persistence with Spring Data JPA",
          "OpenAPI documentation with springdoc",
        ],
        stack: ["java", "spring", "postgresql", "docker"],
      },
      {
        id: "infrastructure",
        label: "Infrastructure",
        eyebrow: "K3s · Terraform · Ansible",
        summary:
          "A single-node K3s cluster on Google Cloud, provisioned and configured as code.",
        points: [
          "Terraform provisions the cluster; Ansible configures it",
          "Traefik ingress with automatic HTTPS via Let's Encrypt",
          "GitHub Actions builds and deploys the container image",
        ],
        stack: ["docker", "kubernetes", "terraform", "githubactions"],
      },
    ],
  },
};

export default function CaseStudyExplorer({
  variant,
}: {
  variant: "assessment" | "super-app" | "hotel";
}) {
  const config = CASE_STUDY_EXPLORERS[variant];
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const firstRun = useRef(true);

  const tab = config.tabs[active];

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (!panelRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.38, ease: "power3.out", overwrite: true },
    );
  }, [active]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = config.tabs.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? last : index - 1;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = last;
    else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      setActive(index);
      return;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActive(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="hard-card overflow-hidden">
      <div className="flex flex-col gap-2.5 border-b-2 border-ink bg-card px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-7">
        <div>
          <p className="role-line role-line-red flex items-center gap-2">
            <span className="inline-block size-2 bg-red" aria-hidden="true" />
            Inside the build
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.02] tracking-[-0.03em] text-ink uppercase">
            {config.title}
          </h3>
        </div>
        <p className="max-w-xs text-[0.82rem] leading-snug font-medium text-muted sm:text-right">
          {config.caption}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={`${config.title} layers`}
        className="flex flex-wrap gap-2 border-b-2 border-ink/10 bg-paper px-5 py-3.5 sm:px-7"
      >
        {config.tabs.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`explorer-tab-${variant}-${index}`}
              aria-selected={selected}
              aria-controls={`explorer-panel-${variant}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "inline-flex h-9 items-center border-2 px-3.5 text-[0.82rem] font-semibold transition-all duration-200",
                selected
                  ? "border-ink bg-ink text-paper shadow-[3px_3px_0_var(--red)]"
                  : "border-ink/20 bg-card text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        role="tabpanel"
        id={`explorer-panel-${variant}`}
        aria-labelledby={`explorer-tab-${variant}-${active}`}
        className="grid min-h-[16.5rem] gap-7 bg-card p-5 sm:p-7 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <p className="text-[0.74rem] font-semibold tracking-[0.07em] text-red-dark uppercase">
            {tab.eyebrow}
          </p>
          <p className="mt-2 max-w-2xl text-[1.05rem] leading-relaxed font-medium text-ink">
            {tab.summary}
          </p>
          <ul className="mt-4 space-y-2.5">
            {tab.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[0.94rem] leading-snug text-ink-soft"
              >
                <span className="mt-[0.4rem] inline-block size-2 shrink-0 bg-red" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="border-2 border-ink/10 bg-paper p-4 sm:p-5">
            <p className="text-[0.72rem] font-semibold tracking-[0.07em] text-muted uppercase">
              Stack in this layer
            </p>
            <div className="mt-4">
              <TechRow names={tab.stack} size="md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
