"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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

const SECTION_IDS = navItems.map((item) => item.href.slice(1));

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastY = window.scrollY;

    const getActive = () => {
      if (pathname.startsWith("/work")) return "work";
      if (pathname !== "/") return null;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 6;
      if (atBottom) return "contact";

      let current: string | null = null;
      let bestTop = -Infinity;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 150 && top > bestTop) {
          bestTop = top;
          current = id;
        }
      }
      return current;
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setActiveId(getActive());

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
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, open]);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    let cancelled = false;

    const place = () => {
      if (cancelled) return;
      const target = activeId
        ? nav.querySelector<HTMLElement>(`[data-nav-id="${activeId}"]`)
        : null;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!target || nav.offsetParent === null) {
        gsap.killTweensOf(pill);
        gsap.set(pill, { opacity: 0 });
        return;
      }

      gsap.to(pill, {
        x: target.offsetLeft,
        width: target.offsetWidth,
        opacity: 1,
        duration: reduce ? 0 : 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    place();
    const frame = requestAnimationFrame(place);
    document.fonts?.ready.then(place).catch(() => undefined);
    window.addEventListener("resize", place);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [activeId, pathname, open]);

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
      <div className="frame flex h-[76px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Khorn Molika home"
          className="group flex items-center gap-2.5"
        >
          <span className="inline-flex bg-ink px-2.5 py-1.5 text-paper transition-colors duration-200 group-hover:bg-red-dark">
            <Monogram className="text-[1.45rem]" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[0.88rem] font-semibold text-ink">
              Khorn Molika
            </span>
            <span className="hidden text-[0.74rem] text-muted sm:block">
              Full-Stack Developer
            </span>
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden items-center border-2 border-ink bg-card p-1 shadow-[4px_4px_0_var(--ink)] lg:flex"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 z-0 h-9 w-0 -translate-y-1/2 bg-ink opacity-0"
          />
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const active = activeId === id;
            return (
              <Link
                key={item.href}
                href={isHome ? item.href : `/${item.href}`}
                data-nav-id={id}
                aria-current={active ? "location" : undefined}
                onClick={(event) => handleHomeAnchor(event, item.href)}
                className={cn(
                  "relative z-10 inline-flex h-9 items-center px-3.5 text-[0.84rem] font-semibold transition-colors duration-200 xl:px-4",
                  active ? "text-paper" : "text-ink-soft hover:text-red-dark",
                )}
              >
                {item.label}
              </Link>
            );
          })}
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
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-auto gap-2 border-2 border-ink bg-card px-3.5 text-[0.84rem] font-semibold text-ink shadow-[3px_3px_0_var(--ink)] hover:bg-ink hover:text-paper lg:hidden"
              >
                Menu
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[90vw] border-l-2 border-ink bg-paper p-0 text-ink shadow-none sm:max-w-md"
            >
              <SheetHeader className="border-b-2 border-ink px-6 pt-8 pb-6 text-left">
                <div className="flex items-center gap-3">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-paper-2">
                    <Image
                      src="/images/avatar-head.png"
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <SheetTitle className="text-left font-display text-[1.2rem] leading-none tracking-[-0.025em] text-ink uppercase">
                      Khorn Molika
                    </SheetTitle>
                    <SheetDescription className="mt-1.5 text-[0.78rem] leading-snug font-medium text-red-dark">
                      Full-Stack Developer · FinTech Center of GS of FSA
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex flex-col px-6 pt-4">
                {navItems.map((item) => {
                  const active = activeId === item.href.slice(1);
                  return (
                    <Link
                      key={item.href}
                      href={isHome ? item.href : `/${item.href}`}
                      aria-current={active ? "location" : undefined}
                      onClick={(event) => handleHomeAnchor(event, item.href)}
                      className={cn(
                        "group flex items-center justify-between border-b-2 border-ink/15 py-4 font-display text-[1.8rem] leading-none tracking-[-0.035em] uppercase transition-colors hover:text-red-dark",
                        active ? "text-red-dark" : "text-ink",
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="size-5 text-red-dark transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-4 px-6 pb-8">
                <p className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                  <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
                  Open to thoughtful collaborations.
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
