import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { serviceCategories, experience } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Marquee
        items={[
          "Haircut & Styling",
          "Balayage",
          "Facials",
          "Beard Styling",
          "Manicure",
          "Keratin",
          "Skin Rejuvenation",
        ]}
      />

      {/* --- Philosophy / intro --- */}
      <section className="px-gutter py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="relative">
            <Reveal>
              <div className="group relative aspect-[4/5] w-full">
                <StudioImage
                  src="homeAtmosphere"
                  alt="The warm, calm interior of ÉLAN Studio"
                  hover
                  overlay="warm"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xs font-sans text-xs uppercase tracking-[0.28em] text-muted">
                A room designed as a pause in the day.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center">
            <Reveal>
              <Eyebrow>The ÉLAN Approach</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-7 text-display">
                Beauty, considered —
                <br />
                <span className="flourish text-champagne-deep">
                  never rushed.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-lg font-sans text-base font-light leading-relaxed text-espresso-soft md:text-lg">
                ÉLAN Studio is a unisex salon and spa built on a simple belief:
                that looking your best begins with being genuinely cared for.
                Every service is led by a conversation, shaped by expertise and
                finished with an obsessive eye for detail.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-5 max-w-lg font-sans text-base font-light leading-relaxed text-espresso-soft md:text-lg">
                The result is beauty that feels like you — only more so.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <Link
                href="/about"
                className="link-underline mt-9 inline-flex font-sans text-xs uppercase tracking-[0.28em] text-espresso"
              >
                Read our story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Services preview --- */}
      <section className="bg-beige px-gutter py-24 md:py-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow>What We Do</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 text-display">Our services</h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <Link
              href="/services"
              className="link-underline font-sans text-xs uppercase tracking-[0.28em] text-espresso"
            >
              View all &amp; pricing
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {serviceCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.06}>
              <Link
                href={`/services#${cat.id}`}
                className="group flex h-full flex-col bg-ivory transition-colors duration-500 hover:bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <StudioImage
                    src={cat.image}
                    alt={`${cat.label} at ÉLAN Studio`}
                    hover
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-full w-full"
                  />
                  <span className="absolute left-5 top-5 font-sans text-xs tracking-[0.3em] text-ivory">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h3 className="text-title">{cat.label}</h3>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-espresso-soft">
                    {cat.tagline}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.28em] text-champagne-deep transition-transform duration-500 group-hover:translate-x-1">
                    Explore →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Experience steps --- */}
      <section className="px-gutter py-24 md:py-36">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow className="justify-center">The Experience</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-7 text-display">
              Three steps, <span className="flourish text-champagne-deep">one feeling</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {experience.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.08}>
              <div className="flex h-full flex-col bg-ivory p-9 md:p-12">
                <span className="font-serif text-5xl text-champagne md:text-6xl">
                  {step.step}
                </span>
                <h3 className="mt-6 text-title">{step.title}</h3>
                <p className="mt-3 font-sans text-sm font-light leading-relaxed text-espresso-soft">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Editorial CTA band --- */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div className="absolute inset-0">
          <StudioImage
            src="bookingAtmosphere"
            alt="A styling chair bathed in warm light"
            overlay="bottom"
            sizes="100vw"
            className="h-full w-full opacity-45"
          />
        </div>
        <div className="relative px-gutter py-28 md:py-40">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow tone="light">Your chair is waiting</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-7 text-display">
                Ready for a change you&apos;ll
                <span className="flourish text-champagne"> love?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-lg font-sans text-base font-light leading-relaxed text-ivory/80 md:text-lg">
                Tell us what you have in mind and we&apos;ll take care of the
                rest. Appointments are confirmed personally over WhatsApp.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/booking"
                  className="group/btn relative inline-flex items-center justify-center overflow-hidden bg-ivory px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-espresso transition-colors duration-500 hover:text-ivory"
                >
                  <span className="absolute inset-0 translate-y-full bg-champagne-deep transition-transform duration-500 group-hover/btn:translate-y-0" />
                  <span className="relative z-10">Book an Appointment</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-ivory/50 px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:bg-ivory hover:text-espresso"
                >
                  Contact the Studio
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
