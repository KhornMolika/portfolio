import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedHeading from "@/components/motion/animated-heading";
import Reveal from "@/components/motion/reveal";
import ScrollProgress from "@/components/motion/scroll-progress";
import { TechRow } from "@/components/brand/tech-logos";
import { getNote, notes, notesOrder } from "@/content/notes";
import { siteConfig } from "@/content/portfolio";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return notesOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};

  const path = `/notes/${note.slug}`;
  const ogImage = `/og/notes/${note.slug}.png`;
  const title = `${note.title} | Note`;

  return {
    title: { absolute: title },
    description: note.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description: note.excerpt,
      siteName: "Khorn Molika",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${note.title}, a note by Khorn Molika`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: note.excerpt,
      images: [ogImage],
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const index = notesOrder.indexOf(note.slug);
  const next = notes[(index + 1) % notes.length];
  const sectionIds = note.sections.map((_, i) => `note-section-${i + 1}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.excerpt,
    image: [`${siteConfig.siteUrl}/og/notes/${note.slug}.png`],
    datePublished: "2026-12-22",
    author: { "@type": "Person", name: "Khorn Molika", url: siteConfig.siteUrl },
    publisher: { "@type": "Person", name: "Khorn Molika" },
    mainEntityOfPage: `${siteConfig.siteUrl}/notes/${note.slug}`,
  };

  return (
    <main id="main-content" data-note className="bg-paper text-ink">
      <ScrollProgress />

      <article>
        <header className="relative border-b-2 border-ink">
          <div className="frame pt-28 pb-12 md:pt-36 md:pb-16">
            <Reveal>
              <Link href="/notes" data-reveal className="link-underline text-sm text-ink">
                <ArrowLeft className="size-4" aria-hidden="true" />
                All notes
              </Link>

              <p data-reveal className="role-line role-line-red mt-9 flex items-start gap-2.5">
                <span className="mt-[0.38rem] inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
                <span>{note.label}</span>
              </p>

              <h1 data-reveal className="display-lg mt-5 max-w-[14ch] text-ink">
                {note.title}
              </h1>

              <p
                data-reveal
                className="mt-7 max-w-3xl text-[clamp(1.12rem,1.7vw,1.48rem)] leading-[1.5] font-medium tracking-[-0.01em] text-ink-soft"
              >
                {note.excerpt}
              </p>

              <div
                data-reveal
                className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t-2 border-ink pt-6"
              >
                <p className="flex items-center gap-3 text-[0.8rem] font-semibold tracking-[0.03em] text-muted uppercase">
                  <span>{note.date}</span>
                  <span className="inline-block size-1.5 bg-red" aria-hidden="true" />
                  <span>{note.readingTime}</span>
                </p>
                <TechRow names={note.stack} size="sm" />
              </div>
            </Reveal>
          </div>
        </header>

        <div className="frame section-pad pt-14 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <div className="hard-card p-5">
                  <p className="text-[0.78rem] font-semibold tracking-[0.07em] text-ink uppercase">
                    In this note
                  </p>
                  <nav aria-label="Note sections" className="mt-4">
                    <ol className="space-y-3 border-l-2 border-ink/15 pl-4">
                      {note.sections.map((section, i) => (
                        <li key={section.heading}>
                          <a
                            href={`#${sectionIds[i]}`}
                            className="text-[0.9rem] leading-snug font-medium text-ink-soft transition-colors hover:text-red-dark"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>

                  {note.relatedCaseStudy ? (
                    <div className="mt-6 border-t-2 border-ink/15 pt-5">
                      <p className="text-[0.78rem] font-semibold tracking-[0.07em] text-ink uppercase">
                        Related case study
                      </p>
                      <Link
                        href={note.relatedCaseStudy.href}
                        className="link-underline mt-3 inline-flex text-[0.9rem] leading-snug font-semibold text-ink"
                      >
                        {note.relatedCaseStudy.label}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>

                <Link
                  href="/#contact"
                  className="link-underline mt-6 inline-flex text-sm font-semibold text-ink"
                >
                  Work with me
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              {note.sections.map((section, i) => (
                <Reveal
                  key={section.heading}
                  className={i > 0 ? "mt-12 border-t-2 border-ink/15 pt-12" : ""}
                >
                  <section id={sectionIds[i]} className="scroll-mt-28">
                    <AnimatedHeading
                      text={section.heading}
                      className="display-md max-w-[16ch] text-ink"
                      delay={24}
                    />

                    {section.paragraphs ? (
                      <div data-reveal className="article-copy mt-5 max-w-3xl">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    ) : null}

                    {section.bullets ? (
                      <ul data-reveal className="article-list mt-6 max-w-3xl">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}

              <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t-2 border-ink pt-7">
                <Link href="/notes" className="link-underline text-sm font-semibold text-ink">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  All notes
                </Link>
                <Link
                  href={`/notes/${next.slug}`}
                  className="group flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-ink transition-colors hover:text-red-dark"
                >
                  <span className="text-muted">Next note</span>
                  <span className="font-display text-[0.95rem] leading-tight tracking-[-0.01em] uppercase">
                    {next.title}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </main>
  );
}
