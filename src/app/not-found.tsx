import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-gutter py-32 text-center">
      <Eyebrow className="justify-center">Error 404</Eyebrow>
      <h1 className="mt-7 text-hero">
        Lost the <span className="flourish text-champagne-deep">thread</span>
      </h1>
      <p className="mt-6 max-w-md font-sans text-base font-light leading-relaxed text-espresso-soft">
        The page you were looking for isn&apos;t here. Let&apos;s get you back
        to something beautiful.
      </p>
      <Link
        href="/"
        className="group/btn relative mt-10 inline-flex items-center justify-center overflow-hidden bg-espresso px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:text-espresso"
      >
        <span className="absolute inset-0 translate-y-full bg-champagne transition-transform duration-500 group-hover/btn:translate-y-0" />
        <span className="relative z-10">Return home</span>
      </Link>
    </section>
  );
}
