import type { TechKey } from "@/components/brand/tech-logos";

export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectPreview = "super-app" | "hotel" | "feeder";

export type FeaturedProject = {
  slug: string;
  title: string;
  role: string;
  summary: string;
  stack: TechKey[];
  links: LinkItem[];
  preview: ProjectPreview;
  caseStudyHref?: string;
  field: "forest" | "wine";
};

export type ArchiveProject = {
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  stack: TechKey[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  description: string;
};

export type EducationItem = {
  qualification: string;
  institution: string;
  period: string;
  note?: string;
};

export type SkillGroup = {
  title: string;
  line: string;
  tools: string[];
};

export type CaseStudySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type CaseStudy = {
  slug: string;
  label: string;
  title: string;
  intro: string;
  meta: { label: string; value: string }[];
  links: LinkItem[];
  preview: "assessment" | "super-app" | "hotel";
  sections: CaseStudySection[];
  highlight: { value: string; label: string }[];
  next: { slug: string; title: string; label: string };
};

export const siteConfig = {
  name: "Khorn Molika",
  initials: "KM",
  role: "Full-Stack Developer · FinTech Center of FSA",
  location: "Phnom Penh, Cambodia",
  email: "molikakhorn71@gmail.com",
  github: "https://github.com/KhornMolika",
  linkedin: "https://www.linkedin.com/in/molika-khorn-458811368/",
  resume: "/Khorn-Molika-Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://khornmolika.com",
  description:
    "Khorn Molika is a full-stack developer at the FinTech Center of the General Secretariat of FSA in Phnom Penh, building secure financial technology applications.",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  roleLine: "Full-Stack Developer · Cybersecurity Enthusiast",
  intro: "I build secure fintech applications — from backend services to polished interfaces.",
  skills: [
    "typescript",
    "react",
    "nestjs",
    "django",
    "postgresql",
    "flutter",
    "kubernetes",
    "python",
  ] satisfies TechKey[],
  quickExperience: [
    {
      role: "Full-Stack Developer",
      org: "FinTech Center of General Secretariat of FSA",
      period: "Aug 2026 – Present",
    },
    {
      role: "Full-Stack Engineering Intern",
      org: "FinTech Center of General Secretariat of FSA",
      period: "Mar – Jun 2026",
    },
  ],
};

export const toolkit = {
  technologies: [
    "typescript",
    "react",
    "nestjs",
    "django",
    "postgresql",
    "mysql",
    "java",
    "python",
    "flutter",
    "kotlin",
    "docker",
    "kubernetes",
    "terraform",
    "redis",
    "fastapi",
    "spring",
    "githubactions",
    "mqtt",
  ] satisfies TechKey[],
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "fsa-super-app",
    title: "FSA Super App Platform",
    role: "FinTech Center of FSA · Proof of concept",
    summary: "Validates, builds and ships third-party mini apps inside a super-app ecosystem.",
    stack: ["nestjs", "nextjs", "flutter", "postgresql", "jenkins", "docker"],
    links: [
      { label: "View repository", href: "https://github.com/KhornMolika/super-app-integration", external: true },
      { label: "Read case study", href: "/work/fsa-super-app" },
    ],
    preview: "super-app",
    caseStudyHref: "/work/fsa-super-app",
    field: "wine",
  },
  {
    slug: "hotel-reservation-system",
    title: "Hotel Reservation System",
    role: "Team project",
    summary: "A full booking flow with a Spring Boot API and self-provisioned K3s infrastructure.",
    stack: ["react", "spring", "postgresql", "docker", "kubernetes", "terraform"],
    links: [
      { label: "View repository", href: "https://github.com/KhornMolika/hotel-booking", external: true },
      { label: "Read case study", href: "/work/hotel-reservation-system" },
    ],
    preview: "hotel",
    caseStudyHref: "/work/hotel-reservation-system",
    field: "forest",
  },
  {
    slug: "smart-pet-feeder",
    title: "Smart Pet Feeder",
    role: "University group project",
    summary: "A connected pet feeder with ESP32 firmware, MQTT and scheduled feeding.",
    stack: ["nestjs", "mqtt", "esp32", "nextjs", "postgresql", "typescript"],
    links: [
      { label: "View repository", href: "https://github.com/KhornMolika/smart-pet-feeder", external: true },
    ],
    preview: "feeder",
    field: "forest",
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    title: "Teaching Record Hub",
    summary: "Turns lecturer Excel sheets into teaching analytics and PDF reports.",
    href: "https://github.com/KhornMolika/teaching-record-hub",
    linkLabel: "View repository",
    stack: ["django", "python"],
  },
  {
    title: "Aroma Shop",
    summary: "E-commerce build with products, cart and order flows.",
    href: "https://github.com/KhornMolika/aroma-django-restapi-e-commerce",
    linkLabel: "View repository",
    stack: ["django", "python"],
  },
  {
    title: "Content Management System",
    summary: "Role-based CMS for posts, categories and comments.",
    href: "https://github.com/KhornMolika/content-management-system",
    linkLabel: "View repository",
    stack: ["php", "mysql", "tailwind"],
  },
  {
    title: "Flutter Mini Mart",
    summary: "Cross-platform mini storefront built with Flutter and Dart.",
    href: "https://github.com/KhornMolika/flutter-mini-mart-e-commerce_app",
    linkLabel: "View repository",
    stack: ["flutter", "dart"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Developer",
    organization: "FinTech Center of General Secretariat of FSA",
    period: "Aug 2026 – Present",
    description: "Building secure fintech applications and Super App mini-app integrations across frontend and backend.",
  },
  {
    role: "Full-Stack Engineering Intern",
    organization: "FinTech Center of General Secretariat of FSA",
    period: "Mar 2026 – Jun 2026",
    description: "Built the reusable Assessment Service API and its Next.js admin frontend.",
  },
  {
    role: "Volunteer Field Team",
    organization: "ABU ROBOCON Competition",
    period: "2023",
    description: "Coordinated robot practice fields and competition schedules.",
  },
  {
    role: "Class Monitor",
    organization: "Hun Sen Chompuvon High School",
    period: "2021 – 2023",
    description: "Led classroom activities and kept students and teachers in sync.",
  },
];

export const education: EducationItem[] = [
  {
    qualification: "Bachelor of Computer Science and Engineering",
    institution: "ACLEDA University of Business",
    period: "2024 – 2027",
  },
  {
    qualification: "Associate Degree of Cyber Security",
    institution: "TUX Global Institute",
    period: "2025 – 2026",
  },
  {
    qualification: "IT Foundation",
    institution: "Institute of Science and Technology Advanced Development (ISTAD)",
    period: "2024",
    note: "100% scholarship · Top project team",
  },
  {
    qualification: "High School Diploma in Electronics",
    institution: "Hun Sen Chompuvon General Education and Technical High School",
    period: "2016 – 2023",
    note: "Graduated with Grade A",
  },
  {
    qualification: "SOC Member",
    institution: "LetsDefend",
    period: "Nov 2025",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & APIs",
    line: "Secure services, clean contracts and real-time transport.",
    tools: ["Java", "Spring Boot", "NestJS", "Django", "FastAPI", "PHP"],
  },
  {
    title: "Frontend & Mobile",
    line: "Responsive interfaces and cross-platform apps.",
    tools: ["React", "Next.js", "Flutter", "Kotlin", "Tailwind CSS"],
  },
  {
    title: "Data & Messaging",
    line: "Relational modelling, caching and device messaging.",
    tools: ["PostgreSQL", "MySQL", "Redis", "MQTT", "Firebase"],
  },
  {
    title: "DevOps & Security",
    line: "Container delivery, infrastructure as code and secure defaults.",
    tools: ["Docker", "K3s", "Terraform", "Ansible", "Jenkins", "GitHub Actions"],
  },
];

export const contact = {
  heading: "Let's build something good.",
  copy: "Have a product or project in mind? Tell me what you're building.",
  emailSubject: "Hello Molika — portfolio enquiry",
  availability: "Open to thoughtful collaborations",
};

export const caseStudies: Record<string, CaseStudy> = {
  "assessment-service": {
    slug: "assessment-service",
    label: "FinTech Center of General Secretariat of FSA · Full-Stack Engineering Intern",
    title: "Assessment Service",
    intro:
      "A reusable, multi-tenant assessment engine for e-learning, surveys, risk checks and live quizzes.",
    meta: [
      { label: "Role", value: "Full-Stack Engineering Intern — API, frontend and integration" },
      { label: "Core stack", value: "NestJS · PostgreSQL · Redis · Socket.IO · Next.js" },
      { label: "Focus", value: "Multi-tenancy, live sessions and AI-assisted grading" },
    ],
    links: [
      { label: "API repository", href: "https://github.com/KhornMolika/assessment-service-backend", external: true },
      { label: "Frontend repository", href: "https://github.com/KhornMolika/assessment-service", external: true },
      { label: "Documentation", href: "https://github.com/KhornMolika/assessment-service-documentation", external: true },
    ],
    preview: "assessment",
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "The FinTech Center of the General Secretariat of FSA needed one assessment capability that multiple products could reuse. Rebuilding question authoring, delivery and grading in every product would have duplicated logic and weakened security.",
          "I designed and built the reusable microservice and its admin frontend, exposed as a module-federated micro-frontend so host products can embed it as a remote module.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Multi-tenant NestJS API for question banks, assessments, attempts, grading and reporting.",
          "Nine question types with mode-aware scoring for real-time and self-paced setups.",
          "Kahoot-style live sessions over Socket.IO, with Redis for shared state and Bull queues.",
          "AI grading behind one provider-agnostic interface: Gemini, Claude, DeepSeek, Groq or Ollama.",
          "OAuth2 client credentials, Argon2id-hashed secrets and per-client Redis rate limits.",
          "Webhook events, Swagger docs, Postman/Newman tests and a Next.js admin with React Query.",
        ],
      },
      {
        heading: "How it fits together",
        paragraphs: [
          "A host product gets an OAuth2 access token, manages assessments over REST, and runs live quizzes over Socket.IO. Objective questions are graded deterministically; open-ended answers go through the configured AI provider. Results live in PostgreSQL and can be pushed to host systems through webhooks.",
          "Client isolation and per-client rate limits run across these flows so one integrating product cannot read or exhaust another.",
        ],
      },
    ],
    highlight: [
      { value: "9", label: "question types" },
      { value: "5", label: "AI providers behind one interface" },
      { value: "OAuth2", label: "client credentials + Argon2id secrets" },
    ],
    next: { slug: "fsa-super-app", title: "FSA Super App Platform", label: "Next case study" },
  },
  "fsa-super-app": {
    slug: "fsa-super-app",
    label: "FinTech Center of General Secretariat of FSA · Full-Stack Developer",
    title: "FSA Super App Platform",
    intro:
      "A proof of concept for governing, validating, building and releasing third-party mini apps inside one super-app ecosystem.",
    meta: [
      { label: "Role", value: "Full-Stack Developer — gateway, backoffice and release pipeline" },
      { label: "Core stack", value: "NestJS · Next.js 16 · Flutter · PostgreSQL · Jenkins · Nexus" },
      { label: "Status", value: "Proof of concept with containerised local deployment" },
    ],
    links: [
      { label: "View repository", href: "https://github.com/KhornMolika/super-app-integration", external: true },
    ],
    preview: "super-app",
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "The FinTech Center's Super App ecosystem lets partners publish mini apps — but open distribution creates risk. How do you validate third-party code, build it safely, test it on real devices and release it without turning the platform team into a manual gatekeeper?",
          "The platform explores one answer: a governed lifecycle that moves a partner's mini app from registration and submission through validation, automated builds and controlled distribution.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "NestJS core API with TypeORM and PostgreSQL for partner registration, submissions, lifecycle state, authentication and release management.",
          "Next.js 16 backoffice where partners submit mini apps and reviewers inspect validation, a phone simulator and the JavaScript bridge.",
          "Jenkins integration that triggers validation and multi-architecture Android test builds, with Fastlane producing an arm64-v8a APK.",
          "Sonatype Nexus repositories separating test builds from releases, plus webhook callbacks that advance the lifecycle.",
          "Streaming APK download for physical devices and a Flutter runtime exploring biometrics, geolocation and camera bridge capabilities.",
          "Research into architectures that let mini apps be developed, tested and released more independently from the main Super App.",
        ],
      },
      {
        heading: "The release flow",
        paragraphs: [
          "A partner submits a mini app through the backoffice. The gateway records it and asks Jenkins to run validation. Once approved for testing, a second pipeline produces the Android build, pushes the artefact to Nexus and calls back the API. The backoffice streams the APK to a physical phone, while release artefacts live in a separate Nexus repository. The bridge inspector makes integrations easier to debug before a build reaches a device.",
        ],
      },
    ],
    highlight: [
      { value: "End-to-end", label: "submission → validation → test build → device" },
      { value: "2", label: "Nexus repositories for test and release artefacts" },
      { value: "Next.js 16", label: "backoffice with JS bridge inspector" },
    ],
    next: { slug: "hotel-reservation-system", title: "Hotel Reservation System", label: "Next case study" },
  },
  "hotel-reservation-system": {
    slug: "hotel-reservation-system",
    label: "Team project · Frontend, API contributions & infrastructure",
    title: "Hotel Reservation System",
    intro:
      "A full-stack hotel booking platform with a React Router 7 frontend, a Spring Boot API and self-provisioned K3s infrastructure.",
    meta: [
      { label: "Role", value: "Team project — React frontend, API contributions and infrastructure" },
      { label: "Core stack", value: "React Router 7 · Tailwind CSS 4 · Spring Boot · PostgreSQL · Docker · K3s" },
      { label: "Infrastructure", value: "Terraform · Ansible · GitHub Actions · Traefik · Let's Encrypt" },
    ],
    links: [
      { label: "Frontend repository", href: "https://github.com/KhornMolika/hotel-booking", external: true },
      { label: "API repository", href: "https://github.com/KhornMolika/hotel-booking-api", external: true },
      { label: "Infrastructure repository", href: "https://github.com/KhornMolika/hotel-booking-infrastructure", external: true },
    ],
    preview: "hotel",
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "The goal was a complete hotel reservation product that felt like a real hospitality brand: guests browse rooms, pick dates, reserve a stay and explore events. Under the surface it needed a secure API, a relational data model and a deployment path that could be reproduced from scratch.",
        ],
      },
      {
        heading: "What the team built",
        bullets: [
          "React Router v7 frontend styled with Tailwind CSS v4, covering home, rooms, reservation, events and contact routes with a responsive booking flow.",
          "Java 21 and Spring Boot API for users, rooms, reservations, reviews, receipts, events, menus and media, secured with JWT and refresh tokens.",
          "Google sign-in on the client and an Axios API layer connecting the booking experience to the Spring Boot service.",
          "GitHub Actions workflow that builds a container image and deploys it over SSH behind Traefik with automatic HTTPS.",
          "Single-node K3s cluster on Google Cloud provisioned with Terraform and configured with Ansible, plus Kubernetes manifests for the API.",
        ],
      },
      {
        heading: "My part",
        paragraphs: [
          "I contributed most heavily to the React Router frontend — the booking experience, room and reservation pages and shared UI — and also contributed to the Spring Boot API.",
          "I authored the infrastructure repository: the Terraform and Ansible workflow that provisions and configures the K3s cluster on GCP, and the Kubernetes deployment manifests. Working across all three layers made the hand-offs concrete — from how the frontend requests availability to how Traefik routes traffic once the cluster is live.",
        ],
      },
    ],
    highlight: [
      { value: "3 layers", label: "React frontend, Spring Boot API, K3s infrastructure" },
      { value: "HTTPS", label: "Traefik + Let's Encrypt on a self-provisioned cluster" },
      { value: "3 repos", label: "frontend, API and infrastructure" },
    ],
    next: { slug: "assessment-service", title: "Assessment Service", label: "Back to the beginning" },
  },
};

export const caseStudyOrder = ["assessment-service", "fsa-super-app", "hotel-reservation-system"];
