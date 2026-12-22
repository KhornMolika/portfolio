import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import AnimatedHeading from "@/components/motion/animated-heading";
import Reveal from "@/components/motion/reveal";
import ScrollProgress from "@/components/motion/scroll-progress";
import { ProjectPreview } from "@/components/previews/project-previews";
import CaseStudyExplorer from "@/components/work/case-study-explorer";
import { TornEdge } from "@/components/brand/monogram";
import { caseStudies, caseStudyOrder, siteConfig } from "@/content/portfolio";
import { cn } from "@/lib/utils";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};

  const path = `/work/${study.slug}`;
  const ogImage = `/og/${study.slug}.png`;
  return {
    title: { absolute: `${study.title} | Case study` },
    description: study.intro,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: `${study.title} | Case study`,
      description: study.intro,
      siteName: "Khorn Molika",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${study.title}, a case study by Khorn Molika`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Case study`,
      description: study.intro,
      images: [ogImage],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  const next = caseStudies[study.next.slug];
  const ogImageUrl = `${siteConfig.siteUrl}/og/${study.slug}.png`;
  const sectionIds = study.sections.map((_, index) => `chapter-${index + 1}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.intro,
    image: [ogImageUrl],
    author: { "@type": "Person", name: "Khorn Molika", url: siteConfig.siteUrl },
    publisher: { "@type": "Person", name: "Khorn Molika" },
    mainEntityOfPage: `${siteConfig.siteUrl}/work/${study.slug}`,
  };

  return (
    <main id="main-content" data-case-study className="bg-paper text-ink">
      <ScrollProgress />

      <article>
        <header className="relative border-b-2 border-ink">
          <div className="frame pt-28 pb-12 md:pt-36 md:pb-16">
            <Reveal>
              <Link
                href="/#selected-work"
                data-reveal
                className="link-underline text-sm text-ink"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                All selected work
              </Link>

              <p data-reveal className="role-line role-line-red mt-9 flex items-start gap-2.5">
                <span className="mt-[0.38rem] inline-block size-2.5 shrink-0 bg-red" aria-hidden="true" />
                <span>{study.label}</span>
              </p>

              <h1 data-reveal className="display-lg mt-5 max-w-[12ch] text-ink">
                {study.title}
              </h1>

              <p
                data-reveal
                className="mt-7 max-w-3xl text-[clamp(1.12rem,1.7vw,1.5rem)] leading-[1.5] font-medium tracking-[-0.01em] text-ink-soft"
              >
                {study.intro}
              </p>

              <dl
                data-reveal
                className="mt-10 grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-3 md:gap-8"
              >
                {study.meta.map((item) => (
                  <div key={item.label}>
                    <dt className="role-line role-line-red text-[0.76rem]">{item.label}</dt>
                    <dd className="mt-2 text-[0.92rem] leading-relaxed font-medium text-ink-soft">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </header>

        <div className="frame relative z-10 pt-10 md:pt-14">
          <Reveal>
            <div
              data-reveal
              className="border-2 border-ink bg-card p-3 shadow-[8px_8px_0_var(--ink)] sm:p-4"
            >
              <ProjectPreview variant={study.preview} />
            </div>
            <p className="mt-4 text-right text-[0.78rem] text-muted">
              Interface preview · built in code from the project&apos;s public features
            </p>
          </Reveal>
        </div>

        <div className="frame mt-12 md:mt-16">
          <Reveal>
            <dl
              data-reveal
              className="grid gap-8 border-y-2 border-ink py-8 sm:grid-cols-3 sm:gap-6"
            >
              {study.highlight.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[0.95] tracking-[-0.04em] text-ink uppercase">
                      {item.value}
                    </span>
                    <span className="mt-3 flex max-w-[16rem] items-start gap-2 text-[0.86rem] leading-snug font-medium text-ink-soft">
                      <span className="mt-[0.36rem] inline-block size-2 shrink-0 bg-red" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="frame mt-12 md:mt-16">
          <Reveal>
            <div data-reveal>
              <CaseStudyExplorer variant={study.preview} />
            </div>
          </Reveal>
        </div>

        <div className="frame section-pad pt-14 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <div className="hard-card p-5">
                  <p className="text-[0.78rem] font-semibold tracking-[0.07em] text-ink uppercase">
                    On this page
                  </p>
                  <nav aria-label="Case study sections" className="mt-4">
                    <ol className="space-y-3 border-l-2 border-ink/15 pl-4">
                      {study.sections.map((section, index) => (
                        <li key={section.heading}>
                          <a
                            href={`#${sectionIds[index]}`}
                            className="text-[0.9rem] leading-snug font-medium text-ink-soft transition-colors hover:text-red-dark"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>

                  <div className="mt-6 border-t-2 border-ink/15 pt-5">
                    <p className="text-[0.78rem] font-semibold tracking-[0.07em] text-ink uppercase">
                      Repositories
                    </p>
                    <ul className="mt-3 space-y-3">
                      {study.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-start gap-2 text-[0.88rem] leading-snug font-medium text-ink-soft transition-colors hover:text-red-dark"
                          >
                            <Github className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                            <span>{link.label}</span>
                            <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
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
              {study.sections.map((section, index) => (
                <Reveal
                  key={section.heading}
                  className={cn(
                    "scroll-mt-28",
                    index > 0 ? "mt-12 border-t-2 border-ink/15 pt-12" : "",
                  )}
                >
                  <section id={sectionIds[index]}>
                    <AnimatedHeading
                      text={section.heading}
                      className="display-md max-w-[15ch] text-ink"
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
            </div>
          </div>
        </div>

        <section className="relative">
          <TornEdge className="relative z-10 -mb-px" />
          <div className="relative overflow-hidden bg-ink py-16 text-paper md:py-20">
            <div className="frame">
              <Reveal>
                <div
                  data-reveal
                  className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between"
                >
                  <div>
                    <p className="role-line text-paper/60">{study.next.label}</p>
                    <Link
                      href={`/work/${next.slug}`}
                      className="mt-3 block max-w-[16ch] font-display text-[clamp(2.2rem,5vw,5rem)] leading-[0.92] tracking-[-0.04em] text-paper uppercase transition-colors duration-200 hover:text-red"
                    >
                      {next.title}
                    </Link>
                  </div>
                  <Link
                    href={`/work/${next.slug}`}
                    aria-label={`Read the next case study: ${next.title}`}
                    className="inline-flex size-16 shrink-0 items-center justify-center border-2 border-paper bg-paper text-ink shadow-[5px_5px_0_var(--red)] transition-all duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-red-dark hover:text-white"
                  >
                    <ArrowRight className="size-6" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
          <TornEdge flip className="relative z-10 -mt-px" />
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </main>
  );
}
