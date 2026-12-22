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
  stack: string[];
  links: LinkItem[];
  preview: ProjectPreview;
  caseStudyHref?: string;
  field: "forest" | "wine";
};

export type ArchiveProject = {
  title: string;
  discipline: string;
  summary: string;
  href: string;
  linkLabel: string;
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
  summary: string;
  tools: string[];
  proof: string;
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
  role: "Software developer & FinTech intern",
  location: "Phnom Penh, Cambodia",
  email: "molikakhorn71@gmail.com",
  phone: "+855 10 73 2308",
  github: "https://github.com/KhornMolika",
  linkedin: "https://linkedin.com/in/khornmolika",
  resume: "/Khorn-Molika-Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://khornmolika.com",
  description:
    "Khorn Molika is a software developer and FinTech intern in Phnom Penh, building secure backend systems, polished web interfaces and practical mobile apps.",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  roleLine: "Software developer · FinTech intern · CS & cybersecurity student",
  intro:
    "I'm Khorn Molika. I build secure, polished software — from backend APIs and real-time platforms to interfaces people genuinely enjoy using.",
  secondary:
    "Software Development Intern at the FinTech Development Office, studying Computer Science & Engineering at ACLEDA University of Business.",
  currently: [
    { label: "Currently", value: "Software Development Intern · FinTech Development Office" },
    { label: "Studying", value: "Computer Science & Engineering · ACLEDA University of Business" },
    { label: "Based in", value: "Phnom Penh, Cambodia" },
  ],
  stamp: "BUILDING SECURE SYSTEMS · DESIGNING CLEAR EXPERIENCES · ",
};

export const about = {
  heading: "From circuits to fintech.",
  paragraphs: [
    "My first language was electronics. I earned a Grade A diploma at Hun Sen Chompuvon High School, volunteered on the field team for ABU ROBOCON, and discovered that I liked making systems work under real-world pressure.",
    "Today I study Computer Science and Engineering at ACLEDA University of Business and Cyber Security at TUX Global Institute. As a Software Development Intern at the FinTech Development Office, I built a reusable assessment service for e-learning, surveys, risk assessments and live quizzes.",
    "I care about secure defaults, clean APIs and interfaces that feel effortless. My toolkit spans Django, NestJS, React, Flutter and infrastructure — and I am especially drawn to FinTech products that make complex work simpler.",
  ],
  milestones: [
    { year: "2023", title: "Grade A — Diploma in Electronics", detail: "Hun Sen Chompuvon General Education and Technical High School" },
    { year: "2024", title: "100% IT Foundation Scholarship", detail: "Institute of Science and Technology Advanced Development (ISTAD)" },
    { year: "2024", title: "Top project team at ISTAD", detail: "Recognised for the Teaching Record Hub team project" },
  ],
  languages: "Khmer · English",
  workingStyle: "Analytical thinking · Documentation · Team collaboration · Attention to detail",
};

export const assessmentFlagship = {
  role: "FinTech Development Office · Software Development Intern",
  title: "Assessment Service",
  summary: "One reusable assessment engine for courses, surveys, risk checks and live quizzes.",
  paragraphs: [
    "I built the multi-tenant NestJS API behind a shared assessment platform: nine question types, real-time quiz sessions, AI-assisted grading, webhook events, OAuth2 client credentials and Redis-backed rate limits.",
    "The Next.js frontend is exposed as a module-federated micro-frontend, so other products can embed assessment authoring and delivery without rebuilding the engine.",
  ],
  capabilities: [
    "9 question types with flexible scoring and partial credit",
    "Real-time, Kahoot-style sessions over WebSockets",
    "Provider-agnostic AI grading: Gemini, Claude, DeepSeek, Groq or Ollama",
    "Multi-tenant isolation, OAuth2, Argon2id and Redis rate limits",
  ],
  stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "Socket.IO", "Next.js", "Module Federation", "Docker"],
  links: [
    { label: "API repository", href: "https://github.com/KhornMolika/assessment-service-backend", external: true },
    { label: "Frontend repository", href: "https://github.com/KhornMolika/assessment-service", external: true },
    { label: "Read case study", href: "/work/assessment-service" },
  ] satisfies LinkItem[],
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "fsa-super-app",
    title: "FSA Super App Integration Platform",
    role: "Proof of concept · Builder",
    summary:
      "A governance and release platform for third-party mini apps: validate submissions, trigger test builds and ship installable releases inside one super-app ecosystem.",
    stack: ["NestJS", "Next.js 16", "Flutter", "PostgreSQL", "Jenkins", "Nexus"],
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
    role: "Team project · Frontend, API contributions & infrastructure",
    summary:
      "A complete hotel booking experience: browse rooms, reserve dates and manage stays — backed by a Spring Boot API and a self-provisioned K3s cluster on GCP.",
    stack: ["React Router 7", "Spring Boot", "PostgreSQL", "Docker", "K3s", "Terraform"],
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
    role: "University group project · Connected product",
    summary:
      "An IoT feeder with ESP32 firmware, MQTT messaging and a Next.js app: scheduled portions, remote feeding, live history and shared device access for busy pet owners.",
    stack: ["NestJS", "MQTT", "ESP32", "Next.js", "TypeScript", "PostgreSQL"],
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
    discipline: "Django · pandas · reportlab",
    summary: "Turns lecturer Excel sheets into teaching-hour analytics and ready-to-share PDF and Excel reports.",
    href: "https://github.com/KhornMolika/teaching-record-hub",
    linkLabel: "View repository",
  },
  {
    title: "Aroma Shop",
    discipline: "Django · REST API",
    summary: "E-commerce web application with product browsing, a shopping cart and user order flows.",
    href: "https://github.com/KhornMolika/aroma-django-restapi-e-commerce",
    linkLabel: "View repository",
  },
  {
    title: "Content Management System",
    discipline: "PHP · MySQL · Tailwind CSS",
    summary: "Role-based CMS for posts, categories and comments with a secure admin dashboard.",
    href: "https://github.com/KhornMolika/content-management-system",
    linkLabel: "View repository",
  },
  {
    title: "Flutter Mini Mart",
    discipline: "Flutter · Dart",
    summary: "Cross-platform mini e-commerce app for browsing products and managing a small storefront on mobile.",
    href: "https://github.com/KhornMolika/flutter-mini-mart-e-commerce_app",
    linkLabel: "View repository",
  },
  {
    title: "Voco Hotel",
    discipline: "Static web · Responsive UI",
    summary: "A responsive hotel website with rooms, events, gallery and contact pages.",
    href: "https://voco-hotel.vercel.app",
    linkLabel: "Visit live site",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Development Intern",
    organization: "FinTech Development Office",
    period: "Internship",
    description:
      "Developed a reusable assessment microservice supporting e-learning, surveys, technology risk assessments and real-time quizzes — from NestJS API design to module-federated frontend integration.",
  },
  {
    role: "Volunteer Field Team",
    organization: "ABU ROBOCON Competition",
    period: "2023",
    description:
      "Managed robot practice fields and coordinated schedules for competition rounds, keeping the event smooth and fair for every participant.",
  },
  {
    role: "Class Monitor",
    organization: "Hun Sen Chompuvon High School",
    period: "2021 – 2023",
    description:
      "Led classroom activities and kept communication clear between students and teachers, building habits of ownership and teamwork.",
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
    period: "2025 – 2027",
  },
  {
    qualification: "IT Foundation",
    institution: "Institute of Science and Technology Advanced Development (ISTAD)",
    period: "2024",
    note: "100% IT Foundation Scholarship · Top project team",
  },
  {
    qualification: "High School Diploma in Electronics",
    institution: "Hun Sen Chompuvon General Education and Technical High School",
    period: "2016 – 2023",
    note: "Graduated with Grade A",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & APIs",
    summary: "Multi-tenant services, secure authentication, real-time transport and integrations that other products can reuse.",
    tools: ["NestJS", "Django", "FastAPI", "Spring Boot", "PHP", "REST APIs", "WebSockets", "OAuth2"],
    proof: "Assessment Service · Super App · Teaching Record Hub",
  },
  {
    title: "Frontend & Mobile",
    summary: "Editorial, responsive interfaces and cross-platform apps — built with accessible components and careful motion.",
    tools: ["React", "Next.js", "React Router", "TypeScript", "Tailwind CSS", "shadcn/ui", "Flutter", "Kotlin"],
    proof: "Assessment Service · Hotel Reservation System · Flutter Mini Mart",
  },
  {
    title: "Data & Messaging",
    summary: "Relational modelling, caching and device messaging for systems that need to stay consistent under load.",
    tools: ["PostgreSQL", "MySQL", "Redis", "MQTT", "Firebase", "TypeORM", "SQLAlchemy"],
    proof: "Assessment Service · Smart Pet Feeder · Hotel Reservation System",
  },
  {
    title: "DevOps & Security",
    summary: "Containerised delivery, infrastructure as code and secure defaults from the first commit to production DNS.",
    tools: ["Docker", "Kubernetes (K3s)", "Terraform", "Ansible", "Jenkins", "Nexus", "GitHub Actions", "Linux", "Argon2id"],
    proof: "Hotel Reservation infrastructure · Super App release pipeline",
  },
];

export const contact = {
  heading: "Let's build something that lasts.",
  copy:
    "Have a role, a product idea or a project that needs secure backend thinking and a polished interface? My inbox is open.",
  emailSubject: "Hello Molika — portfolio enquiry",
  availability: "Open to software engineering internships, junior roles and thoughtful collaborations.",
};

export const caseStudies: Record<string, CaseStudy> = {
  "assessment-service": {
    slug: "assessment-service",
    label: "FinTech Development Office · Software Development Intern",
    title: "Assessment Service",
    intro:
      "A reusable, multi-tenant assessment engine for e-learning, surveys, technology risk assessments and live quizzes — designed so other products can plug in assessment authoring and delivery without rebuilding it.",
    meta: [
      { label: "Role", value: "Software Development Intern — API design, backend implementation and frontend integration" },
      { label: "Core stack", value: "NestJS · TypeScript · PostgreSQL · Redis · Socket.IO · Next.js" },
      { label: "Focus", value: "Multi-tenancy, real-time sessions, AI-assisted grading and secure integrations" },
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
          "The FinTech Development Office needed one assessment capability that several products could reuse — from e-learning modules to risk assessments, surveys and live classroom-style quizzes. Rebuilding question authoring, delivery and grading in every product would have duplicated logic and weakened security.",
          "I designed and built a reusable assessment microservice and its companion admin frontend, exposed as a module-federated micro-frontend so host applications can integrate it as a remote module.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A multi-tenant NestJS API covering assessment configuration, question banks, distribution, attempts, grading and reporting.",
          "Nine question types with mode-aware scoring strategies, including real-time and self-paced assessment setups.",
          "Kahoot-style live sessions over Socket.IO, backed by Redis for shared state and scheduled work queues with Bull.",
          "Provider-agnostic AI grading through one interface, with adapters for Gemini, Claude, DeepSeek, Groq and Ollama.",
          "OAuth2 client-credentials authentication for machine-to-machine access, Argon2id hashing for client secrets and Redis-backed per-client rate limiting.",
          "Webhook event dispatch, Swagger API documentation, a Postman/Newman test collection and architecture decision records.",
          "A Next.js admin frontend with shadcn/ui components, React Query data fetching and Module Federation exposure.",
        ],
      },
      {
        heading: "How it fits together",
        paragraphs: [
          "A host product obtains an OAuth2 access token, then calls the assessment API to manage assessments and questions. Participants answer through REST endpoints or a live Socket.IO session. Grading runs deterministically for objective question types and delegates open-ended evaluation to the configured AI provider. Results and lifecycle events are persisted in PostgreSQL and optionally delivered to host systems through webhooks.",
          "Multi-tenant boundaries, client isolation and per-client rate limits sit across these flows so one integrating product cannot read or exhaust another.",
        ],
      },
      {
        heading: "What I would carry forward",
        paragraphs: [
          "This project sharpened how I think about reusable platforms: API contracts matter as much as endpoints, and documentation is part of the product. Writing ADRs for authentication, secret hashing, AI grading and rate limiting made trade-offs explicit and kept later changes honest.",
        ],
      },
    ],
    highlight: [
      { value: "9", label: "question types" },
      { value: "5", label: "AI providers behind one grading interface" },
      { value: "OAuth2", label: "client credentials + Argon2id secrets" },
    ],
    next: { slug: "fsa-super-app", title: "FSA Super App Integration Platform", label: "Next case study" },
  },
  "fsa-super-app": {
    slug: "fsa-super-app",
    label: "Proof of concept · Enterprise mini-app platform",
    title: "FSA Super App Integration Platform",
    intro:
      "An enterprise-grade proof of concept for governing, validating, testing, assembling and distributing third-party mini apps inside a unified super-app ecosystem.",
    meta: [
      { label: "Role", value: "Builder — NestJS gateway, Next.js backoffice and release-pipeline integration" },
      { label: "Core stack", value: "NestJS · Next.js 16 · Flutter · PostgreSQL · Jenkins · Sonatype Nexus" },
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
          "Super apps become more useful when partners can publish their own mini apps inside them — but open distribution creates risk. How do you validate third-party code, build it safely, test it with real device capabilities and release it without turning the platform team into a manual gatekeeper?",
          "The FSA Super App Integration Platform explores one answer: a governed lifecycle that moves a partner's mini app from registration and submission through validation, automated builds and controlled distribution.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A NestJS core API with TypeORM and PostgreSQL for partner registration, mini-app submissions, lifecycle state, authentication and signing keys, and release management.",
          "A Next.js 16 backoffice admin portal where partners submit mini apps and reviewers track validation, simulate a phone, inspect the JavaScript bridge and test the embedded Flutter web sandbox.",
          "A Jenkins integration service that triggers validation and multi-architecture Android test builds, with Fastlane producing an arm64-v8a APK.",
          "Sonatype Nexus repositories separating test builds from releases, plus webhook callbacks that move the lifecycle forward when a build completes.",
          "A streaming download route that delivers test APKs to a physical Android device, and a Flutter super-app runtime exploring native bridge capabilities such as biometrics, geolocation and camera.",
          "Containerised services and local orchestration for the backend, backoffice, Jenkins, Nexus and supporting dependencies.",
        ],
      },
      {
        heading: "The release flow",
        paragraphs: [
          "A partner registers and submits a mini app through the backoffice. The gateway records the submission and asks Jenkins to run validation checks. Once it is approved for testing, another pipeline produces the Android test build, pushes the artefact to Nexus and calls back the API. The backoffice can then stream the APK to a physical phone for real-device testing. Release artefacts live in a separate Nexus repository.",
          "The backoffice's phone simulator and JS Bridge inspector make integrations easier to debug before a build ever reaches a device.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "This proof of concept pushed me to design across boundaries: a TypeScript API, a Flutter runtime, Android build tooling and CI systems all have to agree on contracts. Keeping state transitions explicit in the lifecycle engine was the difference between a demo and something that behaves predictably.",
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
      "A full-stack hotel booking platform built with a team: a React Router 7 frontend, a Spring Boot reservation API and a single-node K3s cluster provisioned on Google Cloud with Terraform and Ansible.",
    meta: [
      { label: "Role", value: "Team project — React frontend, contributions to the Spring Boot API, and infrastructure" },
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
          "The goal was a complete hotel reservation product that felt like a real hospitality brand, not a CRUD demo: guests browse rooms, pick dates, reserve a stay and explore events. Under the surface it needed a secure API, a relational data model and a deployment path that could be reproduced from scratch.",
        ],
      },
      {
        heading: "What the team built",
        bullets: [
          "A React Router v7 frontend styled with Tailwind CSS v4, with routes for home, rooms, reservation, events and contact, a room carousel and on-scroll storytelling.",
          "Google sign-in on the client, an Axios API layer and a responsive booking flow for dates, guests and reservation details.",
          "A Java 21 / Spring Boot API covering users, rooms and room types, reservations, reviews, receipts, events, menus, media and categories, with Spring Security, JWT and refresh tokens, validation, PostgreSQL and OpenAPI documentation.",
          "A container image build and GitHub Actions workflow that deploys the frontend over SSH behind Traefik with automatic HTTPS from Let's Encrypt.",
          "A single-node K3s cluster on Google Cloud provisioned with Terraform and configured with Ansible, with Kubernetes manifests and ingress for the API.",
        ],
      },
      {
        heading: "My part",
        paragraphs: [
          "I contributed most heavily to the React Router frontend — the booking experience, room and reservation pages and shared UI — and also contributed to the Spring Boot API. I authored the infrastructure repository, defining the Terraform and Ansible workflow that provisions and configures the K3s cluster on GCP and preparing the Kubernetes deployment manifests.",
          "Working across all three layers made the hand-offs concrete: how the frontend expects dates and room availability, how the API exposes authenticated reservations, and how Traefik routes traffic once the cluster is live.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Beyond the framework work, this project taught me how much of a product's reliability lives outside the UI. A repeatable cluster, a clean reverse-proxy setup and certificates that renew automatically are part of the user experience too.",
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
