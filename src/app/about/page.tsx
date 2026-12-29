import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "ÉLAN Studio is a luxury unisex salon & spa built on personalised care, an obsession with detail and a room designed to slow you down.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="A premium beauty destination."
        standfirst="ÉLAN Studio was founded on a quiet conviction — that beauty and grooming, done properly, are acts of care. Everything here follows from that."
        image="aboutInterior"
        imageAlt="The interior of ÉLAN Studio"
      />

      {/* --- Philosophy --- */}
      <section className="px-gutter py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="flex flex-col justify-center">
            <Reveal>
              <Eyebrow>Philosophy</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-7 text-headline">
                We believe the best beauty work is{" "}
                <span className="flourish text-champagne-deep">
                  invisible in its effort
                </span>{" "}
                and unmistakable in its result.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl font-sans text-base font-light leading-relaxed text-espresso-soft md:text-lg">
                That means a cut that still looks considered three weeks on. A
                colour that flatters your skin, not a swatch. A facial that
                reads your skin honestly. We don&apos;t chase trends for their
                own sake — we translate them into something that genuinely suits
                you.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-espresso-soft md:text-lg">
                For men and women alike, the promise is the same: unhurried
                attention, technical precision, and a finish you&apos;ll want to
                return for.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <Reveal className="col-span-2">
              <div className="group relative aspect-[16/10] w-full">
                <StudioImage
                  src="aboutPortrait"
                  alt="A stylist at work"
                  hover
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="group relative aspect-square w-full">
                <StudioImage
                  src="aboutDetail"
                  alt="A vanity and mirror detail"
                  hover
                  sizes="20vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="group relative aspect-square w-full">
                <StudioImage
                  src="aboutHands"
                  alt="Close attention to detail during a treatment"
                  hover
                  sizes="20vw"
                  className="h-full w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Values --- */}
      <section className="bg-beige px-gutter py-24 md:py-36">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>What Sets Us Apart</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-display">The ÉLAN difference</h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.index} delay={i * 0.06}>
              <div className="flex h-full flex-col bg-ivory p-9 md:p-12">
                <div className="flex items-baseline gap-5">
                  <span className="font-serif text-4xl text-champagne">
                    {v.index}
                  </span>
                  <h3 className="text-title">{v.title}</h3>
                </div>
                <p className="mt-5 font-sans text-base font-light leading-relaxed text-espresso-soft">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Environment --- */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[50vh] lg:min-h-[640px]">
            <StudioImage
              src="aboutInterior"
              alt="The ÉLAN Studio treatment space"
              overlay="soft"
              sizes="50vw"
              className="h-full w-full"
            />
          </div>
          <div className="flex flex-col justify-center px-gutter py-20 lg:py-28">
            <Reveal>
              <Eyebrow tone="light">The Environment</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-7 text-headline">
                A premium space, down to the{" "}
                <span className="flourish text-champagne">last detail</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-md font-sans text-base font-light leading-relaxed text-ivory/80 md:text-lg">
                Warm ivory tones, natural materials, soft light and genuine
                quiet. We designed the studio to feel less like a salon and more
                like a retreat — a place where the appointment itself is part of
                the indulgence.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <Link
                href="/gallery"
                className="link-underline mt-9 inline-flex font-sans text-xs uppercase tracking-[0.28em] text-ivory"
              >
                Step inside the gallery
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
