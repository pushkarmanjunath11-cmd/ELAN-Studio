import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { ImageKey } from "@/lib/images";

/**
 * Shared interior-page hero: a small eyebrow, a large serif title and an
 * optional standfirst over a warm image band.
 */
export function PageHero({
  eyebrow,
  title,
  standfirst,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  standfirst?: string;
  image: ImageKey;
  imageAlt: string;
}) {
  return (
    <header className="relative overflow-hidden bg-espresso text-ivory">
      <div className="absolute inset-0">
        <StudioImage
          src={image}
          alt={imageAlt}
          priority
          overlay="bottom"
          sizes="100vw"
          className="h-full w-full opacity-70"
        />
      </div>
      <div className="relative px-gutter pb-16 pt-40 md:pb-24 md:pt-52">
        <Reveal>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-7 max-w-[16ch] text-hero">{title}</h1>
        </Reveal>
        {standfirst && (
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl font-sans text-base font-light leading-relaxed text-ivory/80 md:text-lg">
              {standfirst}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
