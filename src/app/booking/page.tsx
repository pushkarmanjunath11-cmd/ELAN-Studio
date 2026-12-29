import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioImage } from "@/components/ui/StudioImage";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { BookingForm } from "@/components/forms/BookingForm";
import { experience } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment at ÉLAN Studio. Choose a service, date and time — we confirm personally over WhatsApp.",
};

export default function BookingPage() {
  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      {/* Left — editorial image column */}
      <div className="relative hidden lg:block">
        <StudioImage
          src="bookingAtmosphere"
          alt="A styling chair in warm light at ÉLAN Studio"
          priority
          overlay="bottom"
          sizes="50vw"
          className="h-full w-full"
        />
        <div className="absolute inset-x-0 bottom-0 p-gutter">
          <p className="eyebrow text-ivory/70">The ÉLAN Experience</p>
          <div className="mt-6 flex flex-col gap-5 border-t border-ivory/20 pt-6">
            {experience.map((step) => (
              <div key={step.step} className="flex items-baseline gap-5">
                <span className="font-serif text-2xl text-champagne">
                  {step.step}
                </span>
                <div>
                  <p className="font-serif text-xl text-ivory">{step.title}</p>
                  <p className="mt-1 font-sans text-sm font-light text-ivory/70">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-col justify-center px-gutter py-28 lg:py-24">
        <div className="mx-auto w-full max-w-xl">
          <Reveal>
            <Eyebrow>Book an Appointment</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 text-display">
              Request your{" "}
              <span className="flourish text-champagne-deep">visit</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 font-sans text-base font-light leading-relaxed text-espresso-soft">
              Tell us a few details and we&apos;ll be in touch to confirm. It
              takes under a minute.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-12">
              <Suspense
                fallback={
                  <p className="font-sans text-sm text-muted">
                    Loading booking form…
                  </p>
                }
              >
                <BookingForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
