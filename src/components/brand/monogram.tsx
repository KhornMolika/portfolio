import { cn } from "@/lib/utils";

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex font-display leading-none tracking-[-0.06em] uppercase",
        className,
      )}
    >
      KM.
    </span>
  );
}

export function Star4({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 0c1.9 11.4 8.6 18.1 20 20-11.4 1.9-18.1 8.6-20 20-1.9-11.4-8.6-18.1-20-20C11.4 18.1 18.1 11.4 20 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Burst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 0 23.4 12.6 34.6 5.4 27.4 16.6 40 20 27.4 23.4 34.6 34.6 23.4 27.4 20 40 16.6 27.4 5.4 34.6 12.6 23.4 0 20 12.6 16.6 5.4 5.4 16.6 12.6 20 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TornEdge({
  flip = false,
  className,
  fill = "#111110",
}: {
  flip?: boolean;
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      className={cn("block h-7 w-full md:h-9", flip && "rotate-180", className)}
    >
      <path
        fill={fill}
        d="M0 44 0 23 22 27 44 17 67 22 93 10 121 19 150 14 178 24 208 13 236 20 269 8 298 21 329 16 358 25 391 12 420 18 452 10 484 23 513 15 547 20 578 9 607 20 640 13 671 24 704 11 735 18 770 8 802 21 834 15 865 24 897 12 930 19 960 10 994 22 1024 14 1057 20 1088 9 1120 21 1151 13 1183 24 1212 12 1244 18 1277 8 1308 21 1340 14 1372 22 1402 10 1440 19 1440 44Z"
      />
    </svg>
  );
}

export function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M94 18C68 18 64 46 30 50"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        pathLength={1}
      />
      <path
        d="M39 38L23 50L39 62"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
      />
    </svg>
  );
}
