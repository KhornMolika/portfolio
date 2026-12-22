"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenisInstance: Lenis | null = null;
const HEADER_OFFSET = 76;

export function scrollToSection(hash: string) {
  if (typeof window === "undefined") return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (lenisInstance && !reduce) {
    lenisInstance.scrollTo(target, { duration: 1.25 });
  } else {
    const top =
      target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }

  if (window.location.hash !== hash) {
    window.history.replaceState(null, "", hash);
  }
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      syncTouch: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisInstance = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Recalculate scroll triggers after client-side route changes (new page height,
  // pinned sections, headings and the footer wordmark).
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 360);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  // When arriving at the home page with a hash (e.g. from a case study), wait
  // for fonts and pinned sections to settle, then land on the right offset.
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    let cancelled = false;
    const timers: number[] = [];

    const jump = () => {
      if (cancelled) return;
      const hash = window.location.hash;
      if (!hash) return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;

      ScrollTrigger.refresh();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (lenisInstance && !reduce) {
        lenisInstance.scrollTo(el, { immediate: true });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        window.scrollTo({ top, behavior: "auto" });
      }
    };

    const frame = requestAnimationFrame(jump);
    timers.push(window.setTimeout(jump, 220));
    timers.push(window.setTimeout(jump, 700));
    document.fonts?.ready.then(jump).catch(() => undefined);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pathname]);

  return null;
}
