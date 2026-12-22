"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import gsap from "gsap";
import { Monogram } from "@/components/brand/monogram";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, siteConfig } from "@/content/portfolio";
import { scrollToSection } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        gsap.set(progressRef.current, { scaleX: progress });
      }

      if (!headerRef.current || reduce || open) return;

      if (y > 160 && y > lastY + 6) {
        gsap.to(headerRef.current, {
          yPercent: -115,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (y < lastY - 6 || y < 80) {
        gsap.to(headerRef.current, {
          yPercent: 0,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      lastY = y;
    };

    if (open) {
      gsap.to(headerRef.current, { yPercent: 0, duration: 0.25, overwrite: "auto" });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, open]);

  const solid = !isHome || scrolled || open;

  const handleHomeAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!isHome) return;
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToSection(href), open ? 160 : 0);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200",
        solid
          ? "border-b-2 border-ink bg-paper/95"
          : "border-b-2 border-transparent bg-transparent",
      )}
    >
      <div className="frame flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Khorn Molika — home"
          className="group flex items-center gap-3"
        >
          <span className="inline-flex bg-ink px-2.5 py-1.5 text-paper transition-colors duration-200 group-hover:bg-red-dark">
            <Monogram className="text-[1.45rem]" />
          </span>
          <span className="hidden text-[0.86rem] leading-tight sm:block">
            <span className="block font-semibold text-ink">Khorn Molika</span>
            <span className="block text-[0.76rem] text-muted">
              Software developer
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={isHome ? item.href : `/${item.href}`}
              onClick={(event) => handleHomeAnchor(event, item.href)}
              className="text-[0.86rem] font-medium text-ink-soft decoration-red decoration-2 underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden h-10 border-2 border-ink bg-ink px-4 text-[0.82rem] text-paper shadow-[3px_3px_0_var(--red)] hover:bg-red-dark sm:inline-flex"
          >
            <a href={siteConfig.resume} target="_blank" rel="noreferrer">
              Résumé
              <ArrowUpRight className="size-3.5" />
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-11 border-2 border-ink bg-card text-ink shadow-[3px_3px_0_var(--ink)] hover:bg-red-dark hover:text-white lg:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[90vw] border-l-2 border-ink bg-paper p-0 text-ink shadow-none sm:max-w-md"
            >
              <SheetHeader className="border-b-2 border-ink px-6 pt-8 pb-5 text-left">
                <div className="flex items-center gap-3">
                  <span className="inline-flex bg-ink px-2.5 py-1.5 text-paper">
                    <Monogram className="text-[1.45rem]" />
                  </span>
                  <SheetTitle className="text-left text-lg font-semibold text-ink">
                    Menu
                  </SheetTitle>
                </div>
                <SheetDescription className="text-sm leading-relaxed text-muted">
                  Software developer &amp; FinTech intern in Phnom Penh.
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex flex-col px-6 pt-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={(event) => handleHomeAnchor(event, item.href)}
                    className="group flex items-center justify-between border-b-2 border-ink/15 py-4 font-display text-[1.9rem] leading-none tracking-[-0.035em] text-ink uppercase transition-colors hover:text-red-dark"
                  >
                    {item.label}
                    <ArrowUpRight className="size-5 text-red transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto space-y-4 px-6 pb-8">
                <p className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                  <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
                  Open to thoughtful software work.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <SheetClose asChild>
                    <Button
                      asChild
                      className="h-11 w-full border-2 border-ink bg-ink text-paper shadow-[3px_3px_0_var(--red)] hover:bg-red-dark"
                    >
                      <a href={siteConfig.resume} target="_blank" rel="noreferrer">
                        Résumé
                        <ArrowUpRight className="size-4" />
                      </a>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 w-full border-2 border-ink bg-card text-ink shadow-[3px_3px_0_var(--ink)] hover:bg-ink hover:text-paper"
                    >
                      <a href={`mailto:${siteConfig.email}`}>Email me</a>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left scale-x-0 bg-red"
      />
    </header>
  );
}
