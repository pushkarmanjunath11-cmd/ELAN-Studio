import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageKey } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual tour of ÉLAN Studio — interiors, hair transformations, styling, beauty treatments and grooming.",
};

// Each tile carries a span so the editorial grid breathes unevenly.
type Tile = { src: ImageKey; alt: string; span: string; ratio: string };

const tiles: Tile[] = [
  { src: "gal1", alt: "ÉLAN Studio salon interior", span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { src: "gal8", alt: "Editorial hair styling", span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { src: "gal3", alt: "A finished hair colour", span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { src: "gal4", alt: "A facial treatment in progress", span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { src: "gal5", alt: "Men's grooming and beard styling", span: "md:col-span-6", ratio: "aspect-[3/2]" },
  { src: "gal6", alt: "Considered nail art", span: "md:col-span-6", ratio: "aspect-[3/2]" },
  { src: "gal2", alt: "A styling station at the studio", span: "md:col-span-4", ratio: "aspect-[3/4]" },
  { src: "gal9", alt: "Spa and wellness detail", span: "md:col-span-4", ratio: "aspect-[3/4]" },
  { src: "gal10", alt: "Premium skincare products", span: "md:col-span-4", ratio: "aspect-[3/4]" },
  { src: "gal7", alt: "Styling tools arranged neatly", span: "md:col-span-7", ratio: "aspect-[16/10]" },
  { src: "gal11", alt: "Close detail of a colour result", span: "md:col-span-5", ratio: "aspect-[16/10]" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The work, up close."
        standfirst="Interiors, transformations, finishing touches. A glimpse of what a visit to ÉLAN Studio looks like."
        image="gal1"
        imageAlt="Inside ÉLAN Studio"
      />

      <section className="px-gutter py-20 md:py-28">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {tiles.map((tile, i) => (
            <Reveal
              key={tile.src + i}
              delay={(i % 3) * 0.06}
              className={tile.span}
            >
              <figure className="group relative w-full overflow-hidden">
                <div className={`relative w-full ${tile.ratio}`}>
                  <StudioImage
                    src={tile.src}
                    alt={tile.alt}
                    hover
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/20" />
                </div>
                <figcaption className="absolute bottom-0 left-0 translate-y-2 p-5 font-sans text-xs uppercase tracking-[0.24em] text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {tile.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-beige px-gutter py-20 text-center md:py-28">
        <Reveal>
          <Eyebrow className="justify-center">Like what you see?</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-xl text-display">
            Let&apos;s create{" "}
            <span className="flourish text-champagne-deep">yours</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <Link
            href="/booking"
            className="group/btn relative mt-9 inline-flex items-center justify-center overflow-hidden bg-espresso px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:text-espresso"
          >
            <span className="absolute inset-0 translate-y-full bg-champagne transition-transform duration-500 group-hover/btn:translate-y-0" />
            <span className="relative z-10">Book an Appointment</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
