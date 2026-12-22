import { ArrowRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import Reveal from "@/components/motion/reveal";
import CopyEmailButton from "@/components/contact/copy-email-button";
import { Burst, Monogram } from "@/components/brand/monogram";
import { Button } from "@/components/ui/button";
import { contact, siteConfig } from "@/content/portfolio";

export default function ContactSection() {
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(contact.emailSubject)}`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t-2 border-ink bg-paper text-ink"
    >
      <Burst className="pointer-events-none absolute top-20 left-[46%] hidden w-20 rotate-12 text-red lg:block" />

      <div className="frame section-pad relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <Reveal className="lg:col-span-7">
            <p data-reveal className="role-line role-line-red flex items-center gap-2.5">
              <span className="inline-block size-2.5 bg-red" aria-hidden="true" />
              Contact
            </p>

            <h2
              data-reveal
              className="display-lg mt-6 max-w-[13ch] text-[clamp(2.45rem,5.3vw,5.4rem)]"
            >
              Let&apos;s build something good.
            </h2>

            <p data-reveal className="body-copy mt-7 max-w-xl">
              {contact.copy}
            </p>

            <div data-reveal className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="h-12 px-6 shadow-[4px_4px_0_var(--red)]">
                <a href={mailto}>
                  Email me
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <CopyEmailButton />
            </div>

            <div
              data-reveal
              className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm"
            >
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="link-underline text-ink"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-underline text-ink"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-ink-soft">
                <MapPin className="size-4 text-red" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <div data-reveal className="relative mx-auto max-w-[390px] rotate-[1.2deg] px-2 py-3">
              <span
                aria-hidden="true"
                className="paper-tape -top-1 left-1/2 z-20 -translate-x-1/2 rotate-2"
              />

              <div className="relative border-2 border-ink bg-card p-7 shadow-[8px_8px_0_var(--red)] sm:p-8">
                <span className="selection-handle -top-[7px] -left-[7px]" aria-hidden="true" />
                <span className="selection-handle -top-[7px] -right-[7px]" aria-hidden="true" />
                <span className="selection-handle -bottom-[7px] -left-[7px]" aria-hidden="true" />
                <span className="selection-handle -right-[7px] -bottom-[7px]" aria-hidden="true" />

                <div className="flex items-start justify-between gap-4">
                  <Monogram className="text-[3.1rem] text-ink" />
                  <Burst className="size-7 text-red" />
                </div>

                <p className="mt-6 font-display text-[1.65rem] leading-none tracking-[-0.035em] text-ink uppercase">
                  Khorn Molika
                </p>
                <p className="mt-2 text-sm font-medium text-red-dark">{siteConfig.role}</p>

                <dl className="mt-6 space-y-4 border-t-2 border-ink/15 pt-5 text-sm">
                  <div>
                    <dt className="text-[0.74rem] font-semibold tracking-[0.07em] text-muted uppercase">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={mailto}
                        className="break-all font-medium text-ink underline decoration-red decoration-2 underline-offset-2 hover:text-red-dark"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.74rem] font-semibold tracking-[0.07em] text-muted uppercase">
                      Based in
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{siteConfig.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.74rem] font-semibold tracking-[0.07em] text-muted uppercase">
                      Open to
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-soft">
                      {contact.availability}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-center gap-2.5 border-t-2 border-ink/15 pt-5 text-[0.82rem] font-semibold text-ink">
                  <span className="relative flex size-2.5" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-red opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-red" />
                  </span>
                  Available for a conversation
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
