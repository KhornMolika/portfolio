import type { ReactNode } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  Cat,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock3,
  Code2,
  FileText,
  Landmark,
  LayoutGrid,
  LoaderCircle,
  LockKeyhole,
  MapPin,
  Plus,
  Radio,
  Settings2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Utensils,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";

function PreviewFrame({
  url,
  children,
  className,
  bodyClassName,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden border border-brass-500/30 bg-forest-950 shadow-[0_36px_90px_-36px_rgba(0,0,0,0.85)]",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-2 border-b border-brass-500/20 bg-forest-950 px-3 sm:px-4">
        <div className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-wine-700" />
          <span className="size-2 rounded-full bg-brass-500/85" />
          <span className="size-2 rounded-full bg-forest-600" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 truncate bg-forest-850 px-3 py-1 text-[0.62rem] tracking-[0.02em] text-sand">
          <LockKeyhole className="size-2.5 shrink-0" />
          <span className="truncate">{url}</span>
        </div>
        <span className="w-8 shrink-0" />
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Assessment Service                              */
/* -------------------------------------------------------------------------- */

export function AssessmentPreview({ className }: { className?: string }) {
  const options = [
    { key: "A", text: "400 Bad Request", active: false },
    { key: "B", text: "401 Unauthorized", active: false },
    { key: "C", text: "429 Too Many Requests", active: true },
    { key: "D", text: "503 Service Unavailable", active: false },
  ];

  return (
    <PreviewFrame
      url="assessment-service / question builder"
      className={className}
      bodyClassName="flex bg-forest-950 text-parchment"
    >
      {/* sidebar */}
      <aside className="hidden w-14 shrink-0 flex-col items-center gap-5 border-r border-brass-500/15 bg-forest-900 py-5 sm:flex">
        <span className="font-serif text-xl leading-none tracking-[-0.1em] text-brass-400">
          AS
        </span>
        <span className="flex size-8 items-center justify-center bg-brass-500 text-forest-950">
          <LayoutGrid className="size-4" />
        </span>
        <FileText className="size-4 text-sand" />
        <Users className="size-4 text-sand" />
        <BarChart3 className="size-4 text-sand" />
        <Settings2 className="mt-auto size-4 text-sand" />
      </aside>

      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.66rem] text-brass-400">Question bank</p>
            <p className="mt-1 font-serif text-[1.55rem] leading-none text-parchment">
              Authoring &amp; delivery
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-brass-500/30 bg-brass-500/10 px-2 py-1 text-[0.62rem] text-brass-300">
            <span className="size-1.5 rounded-full bg-brass-400" />
            Live session open
          </span>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[0.72fr_1fr]">
          <div className="space-y-2">
            <p className="text-[0.64rem] text-sand">Question types · 9</p>
            {[
              { label: "Multiple choice", active: true },
              { label: "True / false", active: false },
              { label: "Short answer", active: false },
              { label: "Matching pairs", active: false },
            ].map((type) => (
              <div
                key={type.label}
                className={cn(
                  "flex items-center justify-between px-2.5 py-2 text-[0.68rem]",
                  type.active
                    ? "bg-wine-800 text-parchment"
                    : "bg-forest-900 text-parchment-dim",
                )}
              >
                {type.label}
                {type.active ? (
                  <Check className="size-3 text-brass-300" />
                ) : (
                  <CircleDot className="size-3 text-sand/60" />
                )}
              </div>
            ))}
            <div className="flex items-center gap-2 bg-forest-900 px-2.5 py-2 text-[0.66rem] text-brass-300">
              <Sparkles className="size-3" />
              AI grading ready
            </div>
            <div className="mt-2 flex items-center gap-2 border-t border-brass-500/15 pt-2.5 text-[0.62rem] text-sand">
              <Radio className="size-3 text-brass-400" />
              Real-time · self-paced
            </div>
          </div>

          <div className="border border-brass-500/20 bg-forest-900 p-3.5">
            <div className="flex items-center justify-between">
              <span className="bg-wine-800 px-2 py-0.5 text-[0.6rem] text-parchment">
                Question 3 · Multiple choice
              </span>
              <span className="text-[0.6rem] text-sand">2 pts · auto-graded</span>
            </div>
            <p className="mt-3 text-[0.82rem] leading-snug font-medium text-parchment">
              Which HTTP status code should an API return when a client exceeds
              its rate limit?
            </p>

            <div className="mt-3 space-y-1.5">
              {options.map((option) => (
                <div
                  key={option.key}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-2 text-[0.7rem]",
                    option.active
                      ? "bg-brass-500 text-forest-950"
                      : "bg-forest-850 text-parchment-dim",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-4 items-center justify-center border text-[0.56rem] font-semibold",
                      option.active
                        ? "border-forest-950/40"
                        : "border-brass-500/30 text-sand",
                    )}
                  >
                    {option.key}
                  </span>
                  <span className="flex-1">{option.text}</span>
                  {option.active && <Check className="size-3.5" />}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-brass-500/15 pt-2.5 text-[0.62rem] text-sand">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3 text-brass-400" />
                Correct · 2 / 2 pts
              </span>
              <span className="inline-flex items-center gap-1.5 text-brass-300">
                Next question <ChevronRight className="size-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*                              FSA Super App                                 */
/* -------------------------------------------------------------------------- */

export function SuperAppPreview({ className }: { className?: string }) {
  const steps = [
    { label: "Submitted", meta: "Partner portal", state: "done" },
    { label: "Validated", meta: "Security & reachability", state: "done" },
    { label: "Test build", meta: "Jenkins · Fastlane · arm64-v8a", state: "active" },
    { label: "Test Nexus", meta: "apk-test-builds", state: "waiting" },
    { label: "Physical device", meta: "Streaming download", state: "waiting" },
  ] as const;

  return (
    <PreviewFrame
      url="superapp-backoffice / mini apps"
      className={className}
      bodyClassName="bg-forest-950 text-parchment"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.66rem] text-brass-400">FSA Backoffice</p>
            <p className="mt-1 font-serif text-[1.55rem] leading-none text-parchment">
              Mini-app release desk
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-brass-500/30 bg-brass-500/10 px-2 py-1 text-[0.62rem] text-brass-300">
            <span className="size-1.5 rounded-full bg-brass-400" />
            Pipeline running
          </span>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[0.82fr_1fr]">
          <div className="space-y-2">
            <div className="border border-brass-500/30 bg-forest-900 p-3">
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-8 items-center justify-center bg-wine-800 text-brass-300">
                  <Landmark className="size-4" />
                </span>
                <span className="bg-brass-500/15 px-2 py-0.5 text-[0.58rem] text-brass-300">
                  Test build ready
                </span>
              </div>
              <p className="mt-2.5 text-[0.8rem] font-medium text-parchment">
                Banking Mini App
              </p>
              <p className="mt-0.5 text-[0.64rem] text-sand">
                v1.4.0-test · arm64-v8a
              </p>
            </div>

            <div className="border border-brass-500/15 bg-forest-900 p-3">
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-8 items-center justify-center bg-forest-800 text-brass-300">
                  <ShieldCheck className="size-4" />
                </span>
                <span className="bg-forest-800 px-2 py-0.5 text-[0.58rem] text-sand">
                  Validating
                </span>
              </div>
              <p className="mt-2.5 text-[0.8rem] font-medium text-parchment">
                Insurance Mini App
              </p>
              <p className="mt-0.5 text-[0.64rem] text-sand">v0.9.2 · submitted</p>
            </div>

            <div className="flex items-center justify-center gap-1.5 border border-dashed border-brass-500/25 py-2.5 text-[0.66rem] text-brass-300">
              <Plus className="size-3.5" />
              Submit a mini app
            </div>
          </div>

          <div className="border border-brass-500/20 bg-forest-900 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[0.64rem] text-sand">Release pipeline · Banking Mini App</span>
              <span className="text-[0.6rem] text-brass-300">3 / 5</span>
            </div>

            <ol className="mt-3.5 space-y-0">
              {steps.map((step, index) => (
                <li key={step.label} className="relative flex gap-3 pb-3.5 last:pb-0">
                  {index < steps.length - 1 && (
                    <span
                      className={cn(
                        "absolute top-4 left-[0.43rem] h-[calc(100%-0.45rem)] w-px",
                        step.state === "done" ? "bg-brass-500/60" : "bg-brass-500/20",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border",
                      step.state === "done" && "border-brass-500 bg-brass-500 text-forest-950",
                      step.state === "active" && "border-brass-400 bg-forest-950 text-brass-300",
                      step.state === "waiting" && "border-brass-500/30 bg-forest-900",
                    )}
                  >
                    {step.state === "done" && <Check className="size-2.5" />}
                    {step.state === "active" && (
                      <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "text-[0.72rem] leading-none font-medium",
                        step.state === "waiting" ? "text-sand" : "text-parchment",
                      )}
                    >
                      {step.label}
                    </p>
                    <p className="mt-1 text-[0.6rem] leading-tight text-sand">{step.meta}</p>
                  </div>
                  {step.state === "active" && (
                    <span className="text-[0.58rem] text-brass-300">running</span>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-3.5 border-t border-brass-500/15 pt-3">
              <div className="flex items-center justify-between gap-2 bg-forest-950 px-2.5 py-2">
                <span className="flex min-w-0 items-center gap-2 text-[0.64rem] text-parchment-dim">
                  <Smartphone className="size-3.5 shrink-0 text-brass-400" />
                  <span className="truncate">app-arm64-v8a-test.apk</span>
                </span>
                <span className="shrink-0 text-[0.58rem] text-brass-300">Nexus</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["JS Bridge", "Biometrics", "Camera", "Location"].map((cap) => (
                  <span
                    key={cap}
                    className="bg-wine-800/80 px-2 py-0.5 text-[0.58rem] text-parchment-dim"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Hotel Reservation                                */
/* -------------------------------------------------------------------------- */

export function HotelPreview({ className }: { className?: string }) {
  return (
    <PreviewFrame
      url="hotel-booking / reservation"
      className={className}
      bodyClassName="bg-[#efe5d4] text-forest-950"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-end justify-between gap-3 border-b border-forest-950/15 pb-3">
          <div>
            <p className="text-[0.62rem] font-medium tracking-[0.02em] text-forest-950">
              Voco · Reservation
            </p>
            <p className="mt-1 font-serif text-[1.65rem] leading-none text-forest-950">
              Reserve your stay
            </p>
          </div>
          <span className="bg-forest-950 px-2.5 py-1 text-[0.62rem] text-parchment">
            Dec 27 – 29 · 2 guests
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-2.5">
            <div className="overflow-hidden border border-forest-950/15 bg-[#f7f0e4]">
              <div className="relative h-24 overflow-hidden bg-forest-800 sm:h-28">
                <div className="absolute top-0 right-8 h-full w-20 rounded-t-full bg-brass-500/25" />
                <div className="absolute top-0 right-12 h-full w-12 rounded-t-full bg-brass-400/45" />
                <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between">
                  <div>
                    <p className="text-[0.58rem] tracking-[0.04em] text-brass-300">
                      32 m² · Garden view
                    </p>
                    <p className="mt-0.5 font-serif text-[1.25rem] leading-none text-parchment">
                      Deluxe Garden Room
                    </p>
                  </div>
                  <span className="bg-wine-800 px-2 py-0.5 text-[0.58rem] text-parchment">
                    Available
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-[0.64rem] text-forest-900/75">
                <span>1 king bed · Free cancellation</span>
                <span className="font-medium text-forest-950">$92 / night</span>
              </div>
            </div>

            <div className="flex items-center justify-between border border-forest-950/15 bg-[#f7f0e4] px-3 py-2.5">
              <div className="flex items-center gap-2.5 text-[0.66rem]">
                <span className="flex size-7 items-center justify-center bg-brass-500/25 text-forest-950">
                  <Clock3 className="size-3.5" />
                </span>
                <div>
                  <p className="font-medium text-forest-950">Check-in · 27 Dec</p>
                  <p className="text-[0.6rem] text-forest-900/80">From 14:00 · Check-out 12:00</p>
                </div>
              </div>
              <ChevronRight className="size-3.5 text-forest-900/50" />
            </div>
          </div>

          <div className="flex flex-col bg-wine-900 p-3.5 text-parchment">
            <div className="flex items-center justify-between">
              <span className="text-[0.62rem] text-brass-300">Reservation summary</span>
              <ShieldCheck className="size-3.5 text-brass-400" />
            </div>
            <div className="mt-3 space-y-2 text-[0.66rem] text-parchment-dim">
              <div className="flex justify-between gap-2">
                <span>Deluxe Garden Room</span>
                <span>× 2 nights</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Taxes &amp; service</span>
                <span>$12</span>
              </div>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2 border-t border-parchment/15 pt-3">
              <span className="text-[0.64rem] text-brass-300">Total</span>
              <span className="font-serif text-[1.85rem] leading-none text-brass-300">
                $196
              </span>
            </div>
            <div className="mt-auto space-y-2 pt-4">
              <div className="flex h-8 items-center justify-center bg-brass-500 text-[0.7rem] font-medium text-forest-950">
                Confirm reservation
              </div>
              <p className="text-center text-[0.58rem] text-parchment-dim">
                Spring Boot API · JWT secured
              </p>
            </div>
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Smart Pet Feeder                              */
/* -------------------------------------------------------------------------- */

export function FeederPreview({ className }: { className?: string }) {
  const schedule = [
    { time: "07:30", meal: "Breakfast", portion: "40 g", state: "done" },
    { time: "12:30", meal: "Lunch", portion: "35 g", state: "done" },
    { time: "18:30", meal: "Dinner", portion: "45 g", state: "next" },
  ] as const;

  return (
    <PreviewFrame
      url="smart-pet-feeder / home"
      className={className}
      bodyClassName="bg-forest-950 text-parchment"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.66rem] text-brass-400">Smart Pet Feeder</p>
            <p className="mt-1 font-serif text-[1.55rem] leading-none text-parchment">
              Feeding schedule
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-brass-500/30 bg-brass-500/10 px-2 py-1 text-[0.62rem] text-brass-300">
            <Wifi className="size-3" />
            Online · MQTT
          </span>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border border-brass-500/20 bg-forest-900 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[0.64rem] text-sand">Next meal</span>
              <span className="inline-flex items-center gap-1 text-[0.62rem] text-brass-300">
                <Bell className="size-3" />
                Reminder on
              </span>
            </div>
            <div className="mt-2.5 flex items-end justify-between gap-3">
              <div>
                <p className="font-serif text-[2.1rem] leading-none text-brass-300">
                  18:30
                </p>
                <p className="mt-1.5 text-[0.7rem] text-parchment-dim">
                  Dinner · 45 g
                </p>
              </div>
              <div className="flex size-14 items-center justify-center rounded-full border border-brass-500/30 bg-forest-950">
                <Cat className="size-6 text-brass-400" />
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              {schedule.map((item) => (
                <div
                  key={item.time}
                  className={cn(
                    "flex items-center gap-3 px-2.5 py-2.5",
                    item.state === "next"
                      ? "bg-wine-800 text-parchment"
                      : "bg-forest-850 text-parchment-dim",
                  )}
                >
                  <span className="w-10 text-[0.68rem] font-medium">{item.time}</span>
                  <span className="flex-1 text-[0.7rem]">{item.meal}</span>
                  <span className={cn("text-[0.64rem]", item.state === "next" ? "font-medium text-parchment" : "text-brass-300")}>{item.portion}</span>
                  {item.state === "done" ? (
                    <CheckCircle2 className="size-3.5 text-brass-400" />
                  ) : (
                    <Clock3 className="size-3.5 text-brass-300" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <span className="flex h-8 items-center justify-center gap-1.5 bg-brass-500 text-[0.68rem] font-medium text-forest-950">
                <Utensils className="size-3" />
                Feed now
              </span>
              <span className="flex h-8 items-center justify-center gap-1.5 border border-brass-500/30 text-[0.68rem] text-brass-300">
                <Plus className="size-3" />
                Add schedule
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="border border-brass-500/15 bg-forest-900 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[0.64rem] text-sand">Device</span>
                <Activity className="size-3.5 text-brass-400" />
              </div>
              <p className="mt-2 text-[0.8rem] font-medium text-parchment">
                Home feeder · Kitchen
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-[0.62rem]">
                <div className="bg-forest-850 px-2.5 py-2">
                  <p className="text-sand">Last fed</p>
                  <p className="mt-0.5 text-parchment">12:30 · 35 g</p>
                </div>
                <div className="bg-forest-850 px-2.5 py-2">
                  <p className="text-sand">Shared with</p>
                  <p className="mt-0.5 text-parchment">3 members</p>
                </div>
              </div>
            </div>

            <div className="border border-brass-500/15 bg-forest-900 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[0.64rem] text-sand">Recent activity</span>
                <span className="text-[0.58rem] text-brass-300">Live</span>
              </div>
              <div className="mt-2.5 space-y-2 text-[0.64rem]">
                <div className="flex items-center gap-2 text-parchment-dim">
                  <span className="size-1.5 rounded-full bg-brass-400" />
                  <span className="flex-1">Lunch dispensed</span>
                  <span className="text-sand">12:30</span>
                </div>
                <div className="flex items-center gap-2 text-parchment-dim">
                  <span className="size-1.5 rounded-full bg-brass-400" />
                  <span className="flex-1">Breakfast dispensed</span>
                  <span className="text-sand">07:30</span>
                </div>
                <div className="flex items-center gap-2 text-parchment-dim">
                  <span className="size-1.5 rounded-full bg-sand/60" />
                  <span className="flex-1">Invite accepted</span>
                  <span className="text-sand">Yesterday</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border border-brass-500/15 bg-forest-900 px-3 py-2.5 text-[0.62rem] text-sand">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="size-3 text-brass-400" />
                ESP32 firmware · LCD countdown
              </span>
              <span className="inline-flex items-center gap-1.5 text-brass-300">
                <MapPin className="size-3" />
                Home
              </span>
            </div>
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

export function ProjectPreview({
  variant,
  className,
}: {
  variant: "assessment" | "super-app" | "hotel" | "feeder";
  className?: string;
}) {
  if (variant === "assessment") return <AssessmentPreview className={className} />;
  if (variant === "super-app") return <SuperAppPreview className={className} />;
  if (variant === "hotel") return <HotelPreview className={className} />;
  return <FeederPreview className={className} />;
}
