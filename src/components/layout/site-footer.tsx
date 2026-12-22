import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Monogram, TornEdge } from "@/components/brand/monogram";
import { navItems, siteConfig } from "@/content/portfolio";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative bg-ink text-paper">
      <TornEdge fill="#111110" className="relative -mb-px" />
      <div className="frame pt-12 md:pt-16">
        <div className="grid gap-10 border-b border-paper/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="Khorn Molika — home" className="inline-flex">
              <span className="inline-flex bg-paper px-2.5 py-1.5 text-ink">
                <Monogram className="text-[1.9rem]" />
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-paper/65">
              Software developer and FinTech intern in Phnom Penh, building secure
              backend systems and interfaces with a point of view.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-paper decoration-red decoration-2 underline-offset-4 hover:text-red hover:underline"
            >
              {siteConfig.email}
              <ArrowUpRight className="size-3.5 text-red" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[0.82rem] font-semibold tracking-[0.08em] text-paper/50 uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="text-sm text-paper/75 transition-colors hover:text-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.82rem] font-semibold tracking-[0.08em] text-paper/50 uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  GitHub <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  LinkedIn <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  Résumé (PDF) <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li className="pt-1 text-sm text-paper/50">{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-6 text-[0.8rem] text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Khorn Molika. All rights reserved.</p>
          <p>Built with Next.js, shadcn/ui, ReactBits &amp; GSAP.</p>
        </div>

        <p
          aria-hidden="true"
          className="select-none pt-2 pb-2 text-center font-display text-[clamp(2.15rem,10.4vw,10.5rem)] leading-[0.8] tracking-[-0.055em] whitespace-nowrap text-paper uppercase"
        >
          Khorn Molika
        </p>
      </div>
    </footer>
  );
}
