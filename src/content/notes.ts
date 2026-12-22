import type { TechKey } from "@/components/brand/tech-logos";

export type NoteSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Note = {
  slug: string;
  label: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  stack: TechKey[];
  sections: NoteSection[];
  relatedCaseStudy?: { href: string; label: string };
};

export const notes: Note[] = [
  {
    slug: "multi-tenant-assessment-api",
    label: "Engineering note · Security",
    title: "Designing a multi-tenant assessment API",
    excerpt:
      "What went into a reusable assessment service: tenant isolation, OAuth2 client credentials, Argon2id and Redis-backed rate limits.",
    date: "December 2026",
    readingTime: "3 min read",
    stack: ["nestjs", "typescript", "postgresql", "redis", "nextjs"],
    sections: [
      {
        heading: "One engine, many products",
        paragraphs: [
          "The FinTech Center needed assessment capability that different products could reuse: e-learning modules, surveys, technology risk assessments and live quizzes. Rebuilding question authoring, delivery and grading in every product would have duplicated logic and weakened security.",
          "The answer was a reusable NestJS API with a Next.js admin frontend exposed as a module-federated remote.",
        ],
      },
      {
        heading: "Isolation before features",
        paragraphs: [
          "In a multi-tenant assessment service, isolation cannot be an afterthought. Tenant context is carried through each request and enforced where data is read or written, so one partner client cannot see another's assessments, questions or results.",
        ],
        bullets: [
          "OAuth2 client credentials for machine-to-machine access",
          "Argon2id hashing for client secrets",
          "Redis-backed rate limits per client",
          "Request-scoped tenant context with repository-level isolation",
          "Webhook events so host products can react to lifecycle changes",
        ],
      },
      {
        heading: "Leaving room for AI grading",
        paragraphs: [
          "Objective question types stay deterministic. Open-ended answers go through one provider-agnostic grading interface with adapters for Gemini, Claude, DeepSeek, Groq and Ollama, so the platform can change providers without changing its API contract.",
          "Live sessions run over Socket.IO with Redis backing shared state. Documentation lives next to the code: Swagger for endpoints, architecture decision records for the trade-offs, and a Postman collection for repeatable checks.",
        ],
      },
    ],
    relatedCaseStudy: { href: "/work/assessment-service", label: "Assessment Service case study" },
  },
  {
    slug: "super-app-mini-app-release-pipeline",
    label: "Engineering note · FinTech",
    title: "Inside a Super App mini-app release pipeline",
    excerpt:
      "From partner submission to an installable Android test build: Jenkins, Fastlane, Nexus and a JavaScript bridge inspector.",
    date: "December 2026",
    readingTime: "3 min read",
    stack: ["nestjs", "nextjs", "flutter", "postgresql", "jenkins", "docker"],
    sections: [
      {
        heading: "The release problem",
        paragraphs: [
          "Super apps become more useful when partners can publish their own mini apps inside them. Open distribution creates risk: how do you validate third-party code, build it safely, test it on real devices and release it without a manual gatekeeper?",
          "The FSA Super App Integration Platform explores a governed lifecycle that moves a mini app from submission to a controlled release.",
        ],
      },
      {
        heading: "The pipeline",
        bullets: [
          "A Next.js backoffice handles partner registration, submission and review.",
          "A NestJS gateway tracks lifecycle state in PostgreSQL and exposes auth, signing keys and release APIs.",
          "Jenkins runs validation checks and triggers multi-architecture Android test builds.",
          "Fastlane produces an arm64-v8a APK, stored in a Nexus test repository separate from releases.",
          "Webhook callbacks advance the lifecycle when a build completes.",
          "The backoffice streams the APK to a physical phone and exposes a phone simulator plus JS bridge inspector.",
        ],
      },
      {
        heading: "Testing the bridge",
        paragraphs: [
          "A mini app has to talk to the host. The Flutter runtime explores bridge capabilities such as biometrics, geolocation and camera access, while the inspector makes those integrations easier to debug before a build reaches a device.",
          "The work I enjoy most is researching architectures that let mini apps be developed, tested and released more independently from the main Super App without losing the platform's security guarantees.",
        ],
      },
    ],
    relatedCaseStudy: { href: "/work/fsa-super-app", label: "FSA Super App case study" },
  },
  {
    slug: "security-defaults-for-internal-services",
    label: "Engineering note · Security",
    title: "Security defaults I reach for in internal services",
    excerpt:
      "Practical habits from building FinTech software: short-lived tokens, hashed secrets, tenant boundaries and boring rate limits.",
    date: "December 2026",
    readingTime: "3 min read",
    stack: ["typescript", "nestjs", "postgresql", "redis", "docker"],
    sections: [
      {
        heading: "Start with identity",
        paragraphs: [
          "Before writing business logic, decide who calls the service and how that identity is proved. For machine-to-machine access I reach for OAuth2 client credentials with short-lived access tokens. For user-facing integrations, JWT verification through JWKS keeps token validation consistent across services.",
        ],
      },
      {
        heading: "Protect the boring parts",
        bullets: [
          "Hash client secrets with Argon2id. Never store or log them in plain text.",
          "Rate-limit per client in Redis so one integration cannot exhaust shared capacity.",
          "Propagate tenant context explicitly and enforce it at the data-access layer.",
          "Keep service credentials and signing keys in environment configuration, never in source.",
          "Write down security decisions in ADRs so future changes understand the trade-offs.",
        ],
      },
      {
        heading: "Security is a product habit",
        paragraphs: [
          "My cybersecurity track at TUX Global Institute and SOC labs through LetsDefend reinforce the same idea: secure software comes from small defaults repeated consistently. That means least privilege, clear boundaries, tested failure paths and documentation that stays close to the code.",
          "I try to bring that mindset to every layer, from API contracts and database access to deployment configuration and the interfaces people use every day.",
        ],
      },
    ],
    relatedCaseStudy: { href: "/work/assessment-service", label: "Assessment Service case study" },
  },
];

export const notesOrder = notes.map((note) => note.slug);

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}
