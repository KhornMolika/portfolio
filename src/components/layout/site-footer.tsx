import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Monogram, TornEdge } from "@/components/brand/monogram";
import FooterWordmark from "@/components/layout/footer-wordmark";
import { navItems, siteConfig } from "@/content/portfolio";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative bg-ink text-paper">
      <TornEdge fill="#111110" className="relative -mb-px" />
      <div className="frame pt-12 md:pt-16">
        <div className="grid gap-10 border-b border-paper/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="Khorn Molika — home" className="inline-flex">
              <span className="inline-flex bg-paper px-2.5 py-1.5 text-ink">
                <Monogram className="text-[1.9rem]" />
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-paper/65">
              Full-stack developer at the FinTech Center of the General Secretariat of FSA.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-paper decoration-red decoration-2 underline-offset-4 hover:text-red hover:underline"
            >
              {siteConfig.email}
              <ArrowUpRight className="size-3.5 text-red" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[0.78rem] font-semibold tracking-[0.08em] text-paper/50 uppercase">
              Explore
            </p>
            <ul className="mt-3.5 space-y-2">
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
              <li>
                <Link
                  href="/notes"
                  className="text-sm text-paper/75 transition-colors hover:text-red"
                >
                  Notes
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.78rem] font-semibold tracking-[0.08em] text-paper/50 uppercase">
              Connect
            </p>
            <ul className="mt-3.5 space-y-2">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  <FaGithub className="size-4" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  <FaLinkedinIn className="size-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-red"
                >
                  Résumé (PDF)
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center gap-2 pt-1 text-sm text-paper/50">
                <MapPin className="size-4" aria-hidden="true" />
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 py-5 text-[0.78rem] text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Khorn Molika.</p>
          <p>Next.js · shadcn/ui · ReactBits · GSAP</p>
        </div>

        <FooterWordmark />
      </div>
    </footer>
  );
}
