"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { Monogram } from "@/components/brand/monogram";
import { scrollToSection } from "@/components/layout/smooth-scroll";

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(false);
  const safetyRef = useRef<number | null>(null);
  const firstRender = useRef(true);

  const clearSafety = () => {
    if (safetyRef.current) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  };

  const hideOverlay = () => {
    const overlay = overlayRef.current;
    clearSafety();
    activeRef.current = false;
    if (!overlay) return;
    overlay.style.display = "none";
    overlay.style.pointerEvents = "none";
  };

  const coverAndNavigate = (href: string) => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const mark = markRef.current;
    const line = lineRef.current;

    if (!overlay || !panel || !mark || !line) {
      router.push(href);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }

    activeRef.current = true;
    overlay.style.display = "block";
    overlay.style.pointerEvents = "auto";

    gsap.killTweensOf([panel, mark, line]);
    gsap.set(panel, { yPercent: 100 });
    gsap.set(mark, { y: 28, opacity: 0 });
    gsap.set(line, { scaleX: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        router.push(href);
        clearSafety();
        safetyRef.current = window.setTimeout(() => {
          if (activeRef.current) {
            gsap.to(panel, { yPercent: -100, duration: 0.5, ease: "power4.inOut", onComplete: hideOverlay });
          }
        }, 2600);
      },
    });

    tl.to(panel, { yPercent: 0, duration: 0.55, ease: "power4.inOut" }, 0)
      .to(line, { scaleX: 1, duration: 0.45, ease: "power2.inOut" }, 0.1)
      .to(mark, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, 0.2);
  };

  // Intercept internal navigations for a smooth page transition.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const samePath =
        url.pathname === window.location.pathname && url.search === window.location.search;

      if (samePath) {
        if (url.hash && !rawHref.startsWith("#")) {
          event.preventDefault();
          scrollToSection(url.hash);
        }
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      event.stopPropagation();
      if (activeRef.current) return;

      coverAndNavigate(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // Reveal the new page once the route has changed.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (!activeRef.current) return;

    const panel = panelRef.current;
    const mark = markRef.current;
    const line = lineRef.current;
    if (!panel || !mark || !line) {
      hideOverlay();
      return;
    }

    clearSafety();
    gsap.killTweensOf([panel, mark, line]);

    const tl = gsap.timeline({ onComplete: hideOverlay });
    tl.to(mark, { y: -24, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
      .to(line, { scaleX: 0, duration: 0.3, ease: "power2.in" }, 0)
      .to(panel, { yPercent: -100, duration: 0.62, ease: "power4.inOut" }, 0.12);

    safetyRef.current = window.setTimeout(hideOverlay, 1600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    return () => clearSafety();
  }, []);

  return (
    <div
      ref={overlayRef}
      data-page-transition
      aria-hidden="true"
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      <div
        ref={panelRef}
        className="paper-grid-dark relative flex h-full w-full flex-col items-center justify-center text-paper will-change-transform"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-6 text-[0.72rem] font-semibold tracking-[0.12em] text-paper/55 uppercase md:px-10">
          <span>Khorn Molika</span>
          <span>Portfolio</span>
        </div>

        <div ref={markRef} className="flex flex-col items-center px-6 text-center">
          <span className="inline-flex bg-paper px-4 py-2.5 text-ink">
            <Monogram className="text-[clamp(3.2rem,8vw,5.6rem)]" />
          </span>
          <p className="mt-6 text-[0.78rem] font-semibold tracking-[0.14em] text-paper/65 uppercase">
            Full-Stack Developer · FinTech Center of GS of FSA
          </p>
        </div>

        <span
          ref={lineRef}
          className="absolute inset-x-0 bottom-0 h-1.5 origin-left bg-red"
        />
      </div>
    </div>
  );
}
