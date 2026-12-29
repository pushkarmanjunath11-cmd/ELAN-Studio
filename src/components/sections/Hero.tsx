import Link from "next/link";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Home hero — an asymmetric editorial split. Large serif headline on the left,
 * a tall image column on the right with a small overlapping detail image.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory pt-32 md:pt-40">
      <div className="px-gutter">
        <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left — type */}
          <div className="pb-6 lg:pb-16">
            <Reveal>
              <Eyebrow>Luxury Salon &amp; Spa · London</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-8 text-hero">
                Your Style.
                <br />
                Your <span className="flourish text-champagne-deep">Statement.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-9 max-w-md font-sans text-base font-light leading-relaxed text-espresso-soft md:text-lg">
                A considered approach to beauty, grooming and self-care — where
                precision meets a room designed to slow you down.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/booking"
                  className="group/btn relative inline-flex items-center justify-center overflow-hidden bg-espresso px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:text-espresso"
                >
                  <span className="absolute inset-0 translate-y-full bg-champagne transition-transform duration-500 group-hover/btn:translate-y-0" />
                  <span className="relative z-10">Book an Appointment</span>
                </Link>
                <Link
                  href="/services"
                  className="link-underline inline-flex font-sans text-xs uppercase tracking-[0.28em] text-espresso"
                >
                  Explore Our Services
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right — image stack */}
          <div className="relative">
            <Reveal delay={0.1}>
              <div className="group relative aspect-[4/5] w-full">
                <StudioImage
                  src="heroPrimary"
                  alt="A stylist at work in the ÉLAN Studio salon"
                  priority
                  hover
                  overlay="warm"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>

            {/* Overlapping detail card */}
            <Reveal delay={0.26}>
              <div className="relative z-10 -mt-20 ml-auto hidden w-48 md:block lg:-ml-16 lg:mt-[-7rem] lg:w-56">
                <div className="group relative aspect-square border-[6px] border-ivory shadow-xl shadow-espresso/10">
                  <StudioImage
                    src="heroSecondary"
                    alt="Styling tools arranged at a station"
                    hover
                    sizes="240px"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="px-gutter">
        <div className="mt-10 flex items-center justify-between border-t border-line pt-6 font-sans text-xs uppercase tracking-[0.28em] text-muted md:mt-16">
          <span>Est. 2024 · Marylebone</span>
          <span className="hidden md:inline">Hair · Skin · Grooming · Nails</span>
          <span>Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}
