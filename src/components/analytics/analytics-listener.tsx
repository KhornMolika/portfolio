"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Sends a small set of meaningful click events to Vercel Web Analytics. */
export default function AnalyticsListener() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (!href) return;

      let name: string | null = anchor.dataset.track || null;
      const label = (
        anchor.dataset.trackLabel ||
        anchor.getAttribute("aria-label") ||
        anchor.innerText ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 72);

      if (!name) {
        if (href.includes("Khorn-Molika-Resume.pdf")) {
          name = "resume_download";
        } else if (href.startsWith("/work/")) {
          name = "case_study_open";
        } else if (href.startsWith("/notes/")) {
          name = "note_open";
        } else if (/^https?:\/\/(www\.)?github\.com\//i.test(href)) {
          name = "github_click";
        } else if (href.includes("linkedin.com")) {
          name = "linkedin_click";
        } else if (href.startsWith("mailto:")) {
          name = "email_click";
        }
      }

      if (!name) return;

      trackEvent(name, {
        label: name === "resume_download" ? "Résumé PDF" : label,
        from: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
