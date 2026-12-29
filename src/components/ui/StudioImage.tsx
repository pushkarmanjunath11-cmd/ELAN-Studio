import Image from "next/image";
import { images, type ImageKey } from "@/lib/images";

type Overlay = "none" | "soft" | "bottom" | "warm";

type StudioImageProps = {
  src: ImageKey;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  overlay?: Overlay;
  /** Enables a gentle zoom on hover when the parent carries `group`. */
  hover?: boolean;
};

const overlays: Record<Overlay, string> = {
  none: "",
  soft: "after:absolute after:inset-0 after:bg-espresso/15",
  bottom:
    "after:absolute after:inset-0 after:bg-gradient-to-t after:from-espresso/70 after:via-espresso/10 after:to-transparent",
  warm: "after:absolute after:inset-0 after:bg-champagne/10 after:mix-blend-multiply",
};

/**
 * next/image wrapper: fill + object-cover with a configurable editorial overlay.
 * Parent must be `relative` with a defined size. Pass `group` on an ancestor
 * and `hover` here for the slow luxury zoom.
 */
export function StudioImage({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "100vw",
  overlay = "none",
  hover = false,
}: StudioImageProps) {
  return (
    <div
      className={`relative overflow-hidden bg-beige ${overlays[overlay]} ${className}`}
    >
      <Image
        src={images[src]}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover transition-transform duration-[1400ms] ease-out ${
          hover ? "group-hover:scale-[1.06]" : ""
        }`}
      />
    </div>
  );
}
