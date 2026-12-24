"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/portfolio";
import { trackEvent } from "@/lib/analytics";

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      trackEvent("copy_email", { from: window.location.pathname });
      toast.success("Email copied", { description: siteConfig.email });
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Could not copy automatically", {
        description: "Select the email link to open your mail app instead.",
      });
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={copy}
      aria-label={`Copy email address ${siteConfig.email}`}
      className="h-12 px-6 shadow-[4px_4px_0_var(--ink)]"
    >
      {copied ? (
        <Check className="size-4 text-red-dark" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      {copied ? "Copied" : "Copy email"}
    </Button>
  );
}
