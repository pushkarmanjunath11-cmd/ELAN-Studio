import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find ÉLAN Studio, our opening hours and how to reach us. Address and contact details are illustrative demo values.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come and see us."
        standfirst="We'd love to welcome you. Reach out with any question, or simply drop by — details below."
        image="contactInterior"
        imageAlt="The entrance area of ÉLAN Studio"
      />

      <section className="px-gutter py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Details */}
          <div>
            <Reveal>
              <Eyebrow>Details</Eyebrow>
            </Reveal>

            <div className="mt-10 flex flex-col divide-y divide-line border-y border-line">
              <Reveal>
                <div className="flex flex-col gap-1 py-7">
                  <span className="font-sans text-xs uppercase tracking-[0.24em] text-muted">
                    Address
                  </span>
                  <address className="mt-2 not-italic font-serif text-2xl leading-snug text-espresso">
                    {site.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <span className="mt-2 font-sans text-xs italic text-champagne-deep">
                    Fictional demo address — not a real location.
                  </span>
                </div>
              </Reveal>

              <Reveal>
                <div className="flex flex-col gap-1 py-7">
                  <span className="font-sans text-xs uppercase tracking-[0.24em] text-muted">
                    Phone
                  </span>
                  <a
                    href={whatsappLink(
                      "Hello ÉLAN Studio — I'd like to make an enquiry.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-2 inline-block font-serif text-2xl text-espresso"
                  >
                    {site.phoneDisplay}
                  </a>
                  <span className="mt-2 font-sans text-xs italic text-champagne-deep">
                    Demo number — for illustration only.
                  </span>
                </div>
              </Reveal>

              <Reveal>
                <div className="flex flex-col gap-1 py-7">
                  <span className="font-sans text-xs uppercase tracking-[0.24em] text-muted">
                    Email
                  </span>
                  <span className="mt-2 font-serif text-2xl text-espresso">
                    {site.email}
                  </span>
                </div>
              </Reveal>

              <Reveal>
                <div className="flex flex-col gap-3 py-7">
                  <span className="font-sans text-xs uppercase tracking-[0.24em] text-muted">
                    Opening hours
                  </span>
                  <ul className="mt-1 flex flex-col gap-2">
                    {site.hours.map((h) => (
                      <li
                        key={h.days}
                        className="flex items-baseline justify-between gap-6 font-sans text-base font-light text-espresso-soft"
                      >
                        <span>{h.days}</span>
                        <span className="flex-1 border-b border-dotted border-line" />
                        <span className="text-espresso">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink(
                    "Hello ÉLAN Studio — I'd like to make an enquiry.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative inline-flex items-center justify-center overflow-hidden bg-espresso px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:text-espresso"
                >
                  <span className="absolute inset-0 translate-y-full bg-champagne transition-transform duration-500 group-hover/btn:translate-y-0" />
                  <span className="relative z-10">Message on WhatsApp</span>
                </a>
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center border border-espresso/40 px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-espresso transition-colors duration-500 hover:bg-espresso hover:text-ivory"
                >
                  Book an Appointment
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Map placeholder */}
          <div>
            <Reveal>
              <Eyebrow>Find Us</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative mt-10 aspect-[4/5] w-full overflow-hidden border border-line bg-beige">
                {/* Stylised demo map — intentionally not a live map */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[18%] h-28 w-[55%] -translate-x-1/2 rotate-[8deg] bg-beige-deep/70"
                />
                <div
                  aria-hidden
                  className="absolute left-[12%] top-1/2 h-[40%] w-24 rotate-[-6deg] bg-beige-deep/60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-champagne-deep bg-ivory">
                    <span className="h-3 w-3 rounded-full bg-champagne-deep" />
                  </span>
                  <p className="mt-5 font-serif text-2xl text-espresso">
                    ÉLAN Studio
                  </p>
                  <p className="mt-2 font-sans text-sm font-light text-espresso-soft">
                    Marylebone, London W1U
                  </p>
                  <p className="mt-5 max-w-xs font-sans text-xs uppercase tracking-[0.22em] text-muted">
                    Demo location — map is illustrative
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 font-sans text-sm font-light leading-relaxed text-espresso-soft">
                Nearest step-free access on request. Street parking is limited —
                we recommend public transport. (All location details are part of
                this fictional demo.)
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
