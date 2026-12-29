import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { serviceCategories } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Hair, skin, grooming and nails at ÉLAN Studio. Browse our services and illustrative sample pricing.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Pricing"
        title="A menu, considered."
        standfirst="From a precise cut to a restorative facial, every service is led by consultation and finished with care. Pricing below is illustrative."
        image="svcHair"
        imageAlt="Hair styling at ÉLAN Studio"
      />

      {/* Pricing disclaimer */}
      <div className="border-b border-line bg-beige px-gutter py-5">
        <p className="mx-auto max-w-5xl text-center font-sans text-xs uppercase tracking-[0.22em] text-muted">
          Sample pricing — illustrative only. Final quotes follow a personal
          consultation.
        </p>
      </div>

      {/* Category index */}
      <nav aria-label="Service categories" className="border-b border-line px-gutter py-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {serviceCategories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={`#${cat.id}`}
                className="link-underline font-sans text-xs uppercase tracking-[0.28em] text-espresso-soft hover:text-espresso"
              >
                {cat.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Categories */}
      {serviceCategories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`scroll-mt-24 px-gutter py-20 md:py-28 ${
            idx % 2 === 1 ? "bg-beige" : "bg-ivory"
          }`}
        >
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Category header + image */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <Eyebrow>{`0${idx + 1} — ${cat.label}`}</Eyebrow>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-6 text-headline">{cat.label}</h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-4 max-w-sm font-sans text-base font-light leading-relaxed text-espresso-soft">
                  {cat.tagline}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="group relative mt-8 aspect-[4/3] w-full">
                  <StudioImage
                    src={cat.image}
                    alt={`${cat.label} at ÉLAN Studio`}
                    hover
                    overlay="warm"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="h-full w-full"
                  />
                </div>
              </Reveal>
            </div>

            {/* Items list */}
            <div className="divide-y divide-line border-t border-line">
              {cat.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.05}>
                  <div className="group flex flex-col gap-2 py-7 md:flex-row md:items-baseline md:justify-between md:gap-10">
                    <div className="md:max-w-md">
                      <div className="flex items-baseline justify-between gap-4 md:block">
                        <h3 className="font-serif text-2xl text-espresso">
                          {item.name}
                        </h3>
                      </div>
                      <p className="mt-2 font-sans text-sm font-light leading-relaxed text-espresso-soft">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-5 md:flex-col md:items-end md:gap-1 md:text-right">
                      <span className="font-serif text-2xl text-champagne-deep">
                        {item.price}
                      </span>
                      <span className="font-sans text-xs uppercase tracking-[0.24em] text-muted">
                        {item.duration}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}

              <div className="pt-8">
                <Link
                  href={`/booking?service=${encodeURIComponent(cat.label)}`}
                  className="link-underline inline-flex font-sans text-xs uppercase tracking-[0.28em] text-espresso"
                >
                  Book a {cat.label.toLowerCase()} appointment →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-espresso px-gutter py-24 text-center text-ivory md:py-32">
        <Reveal>
          <Eyebrow tone="light" className="justify-center">
            Not sure where to start?
          </Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-7 max-w-2xl text-display">
            Tell us what you&apos;re after and we&apos;ll{" "}
            <span className="flourish text-champagne">guide you</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="group/btn relative inline-flex items-center justify-center overflow-hidden bg-ivory px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-espresso transition-colors duration-500 hover:text-ivory"
            >
              <span className="absolute inset-0 translate-y-full bg-champagne-deep transition-transform duration-500 group-hover/btn:translate-y-0" />
              <span className="relative z-10">Book an Appointment</span>
            </Link>
            <a
              href={whatsappLink(
                "Hello ÉLAN Studio — I'd like some help choosing a service.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-ivory/50 px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:bg-ivory hover:text-espresso"
            >
              Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
