import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import AnimatedHeading from "@/components/motion/animated-heading";
import Reveal from "@/components/motion/reveal";
import { TechRow } from "@/components/brand/tech-logos";
import { notes } from "@/content/notes";

const title = "Notes · Secure engineering & FinTech";
const description =
  "Short engineering notes by Khorn Molika on multi-tenant APIs, Super App mini-app pipelines and security defaults for internal services.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/notes" },
  openGraph: {
    type: "website",
    url: "/notes",
    title,
    description,
    siteName: "Khorn Molika",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Khorn Molika · Notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function NotesPage() {
  return (
    <main id="main-content" className="bg-paper text-ink">
      <section className="frame pt-28 pb-20 md:pt-36 md:pb-28">
        <Reveal>
          <Link href="/#notes" data-reveal className="link-underline text-sm text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to portfolio
          </Link>

          <p data-reveal className="role-line role-line-red mt-9 flex items-center gap-2.5">
            <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
            Notes
          </p>

          <div data-reveal className="mt-5">
            <AnimatedHeading
              text="Notes from the build."
              className="display-lg max-w-[11ch]"
              delay={30}
            />
          </div>

          <p data-reveal className="body-copy mt-6 max-w-xl">
            Short engineering notes on secure platforms, integrations and FinTech delivery.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <ul data-reveal className="border-t-2 border-ink">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group grid gap-5 border-b-2 border-ink/15 py-8 transition-colors duration-200 hover:bg-card md:grid-cols-12 md:items-center md:gap-6 md:px-4"
                >
                  <div className="md:col-span-8">
                    <p className="text-[0.74rem] font-semibold tracking-[0.07em] text-red-dark uppercase">
                      {note.label}
                    </p>
                    <h2 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.03] tracking-[-0.03em] text-ink uppercase transition-colors group-hover:text-red-dark">
                      {note.title}
                    </h2>
                    <p className="mt-2.5 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft">
                      {note.excerpt}
                    </p>
                    <p className="mt-4 flex items-center gap-3 text-[0.78rem] font-semibold text-muted">
                      <span>{note.date}</span>
                      <span className="inline-block size-1.5 bg-red" aria-hidden="true" />
                      <span>{note.readingTime}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
                    <TechRow names={note.stack.slice(0, 4)} size="xs" />
                    <ArrowUpRight
                      className="size-5 shrink-0 text-red-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </main>
  );
}
