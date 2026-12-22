import type { ComponentType } from "react";
import {
  SiDart,
  SiDjango,
  SiDocker,
  SiEspressif,
  SiFastapi,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGithub,
  SiJenkins,
  SiKotlin,
  SiKubernetes,
  SiMqtt,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSpringboot,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { cn } from "@/lib/utils";

type LogoSpec = {
  label: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  bg: string;
  fg?: string;
};

export const TECHNOLOGIES = {
  typescript: { label: "TypeScript", icon: SiTypescript, bg: "bg-[#3178c6]", fg: "text-white" },
  react: { label: "React", icon: SiReact, bg: "bg-[#0c1d25]", fg: "text-[#61dafb]" },
  nestjs: { label: "NestJS", icon: SiNestjs, bg: "bg-[#e0234e]", fg: "text-white" },
  django: { label: "Django", icon: SiDjango, bg: "bg-[#092e20]", fg: "text-[#58cf94]" },
  dart: { label: "Dart", icon: SiDart, bg: "bg-[#0175c2]", fg: "text-white" },
  postgresql: { label: "PostgreSQL", icon: SiPostgresql, bg: "bg-[#336791]", fg: "text-white" },
  mysql: { label: "MySQL", icon: SiMysql, bg: "bg-[#00618a]", fg: "text-white" },
  java: { label: "Java", icon: FaJava, bg: "bg-[#f89820]", fg: "text-ink" },
  flutter: { label: "Flutter", icon: SiFlutter, bg: "bg-[#02569b]", fg: "text-white" },
  kubernetes: { label: "Kubernetes", icon: SiKubernetes, bg: "bg-[#326ce5]", fg: "text-white" },
  python: { label: "Python", icon: SiPython, bg: "bg-[#1e3a5f]", fg: "text-[#ffd43b]" },
  spring: { label: "Spring Boot", icon: SiSpringboot, bg: "bg-[#1f4d12]", fg: "text-[#9be564]" },
  kotlin: { label: "Kotlin", icon: SiKotlin, bg: "bg-[#7f52ff]", fg: "text-white" },
  docker: { label: "Docker", icon: SiDocker, bg: "bg-[#1d63ed]", fg: "text-white" },
  terraform: { label: "Terraform", icon: SiTerraform, bg: "bg-[#7b42bc]", fg: "text-white" },
  redis: { label: "Redis", icon: SiRedis, bg: "bg-[#d9362b]", fg: "text-white" },
  socketio: { label: "Socket.IO", icon: SiSocketdotio, bg: "bg-white", fg: "text-ink" },
  nextjs: { label: "Next.js", icon: SiNextdotjs, bg: "bg-ink", fg: "text-white" },
  jenkins: { label: "Jenkins", icon: SiJenkins, bg: "bg-[#d24939]", fg: "text-white" },
  fastapi: { label: "FastAPI", icon: SiFastapi, bg: "bg-[#00796b]", fg: "text-white" },
  firebase: { label: "Firebase", icon: SiFirebase, bg: "bg-[#ffca28]", fg: "text-ink" },
  php: { label: "PHP", icon: SiPhp, bg: "bg-[#6c71ad]", fg: "text-white" },
  githubactions: { label: "GitHub Actions", icon: SiGithubactions, bg: "bg-[#24292f]", fg: "text-[#7ee787]" },
  mqtt: { label: "MQTT", icon: SiMqtt, bg: "bg-[#5c0a66]", fg: "text-white" },
  esp32: { label: "ESP32", icon: SiEspressif, bg: "bg-[#d9362b]", fg: "text-white" },
  tailwind: { label: "Tailwind CSS", icon: SiTailwindcss, bg: "bg-[#0b84b8]", fg: "text-white" },
  github: { label: "GitHub", icon: SiGithub, bg: "bg-ink", fg: "text-white" },
} satisfies Record<string, LogoSpec>;

export type TechKey = keyof typeof TECHNOLOGIES;

const FIXED_SIZES = {
  xs: { tile: "size-8 rounded-lg", icon: "size-4", shadow: "shadow-[2px_2px_0_var(--ink)]" },
  sm: { tile: "size-10 rounded-xl", icon: "size-5", shadow: "shadow-[2px_2px_0_var(--ink)]" },
  md: { tile: "size-12 rounded-xl", icon: "size-6", shadow: "shadow-[3px_3px_0_var(--ink)]" },
  lg: { tile: "size-14 rounded-2xl", icon: "size-7", shadow: "shadow-[4px_4px_0_var(--ink)]" },
} as const;

export function TechTile({
  name,
  size = "md",
  fluid = false,
  withLabel = false,
  labelClassName,
  className,
}: {
  name: TechKey;
  size?: keyof typeof FIXED_SIZES;
  fluid?: boolean;
  withLabel?: boolean;
  labelClassName?: string;
  className?: string;
}) {
  const spec = TECHNOLOGIES[name];
  const Icon = spec.icon;
  const fixed = FIXED_SIZES[size];

  return (
    <span className="inline-flex flex-col items-center gap-1.5 transition-transform duration-300 hover:-translate-y-1">
      <span
        role="img"
        aria-label={spec.label}
        title={spec.label}
        className={cn(
          "flex shrink-0 items-center justify-center border-2 border-ink",
          fluid
            ? "aspect-square w-full rounded-2xl shadow-[4px_4px_0_var(--ink)]"
            : `${fixed.tile} ${fixed.shadow}`,
          spec.bg,
          spec.fg,
          className,
        )}
      >
        <Icon className={fluid ? "size-[46%]" : fixed.icon} aria-hidden="true" />
      </span>
      {withLabel ? (
        <span
          className={cn(
            "block text-center text-[0.74rem] leading-tight font-semibold text-ink",
            labelClassName,
          )}
        >
          {spec.label}
        </span>
      ) : null}
    </span>
  );
}

export function TechRow({
  names,
  size = "sm",
  className,
}: {
  names: TechKey[];
  size?: keyof typeof FIXED_SIZES;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)} aria-label="Technology stack">
      {names.map((name) => (
        <li key={name}>
          <TechTile name={name} size={size} />
        </li>
      ))}
    </ul>
  );
}
