import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Burst, Star4 } from "@/components/brand/monogram";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-[88svh] items-center overflow-hidden pt-24 pb-16"
    >
      <Burst className="pointer-events-none absolute top-28 right-[8%] hidden w-24 text-ink/10 lg:block" />

      <div className="frame relative z-10">
        <p className="role-line role-line-red">404 · Page not found</p>
        <h1 className="display-xl mt-4 text-[clamp(4.8rem,16vw,14rem)] text-ink">
          Lost <span className="text-red-dark">page.</span>
        </h1>
        <Star4 className="mt-6 size-8 text-red" />
        <p className="body-copy mt-6 max-w-lg">
          The address may have changed, or the page was never here. Head back to
          the portfolio and keep exploring.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 border-2 border-ink bg-ink px-6 text-sm font-semibold text-paper shadow-[4px_4px_0_var(--red)] transition-all duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-red-dark hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
