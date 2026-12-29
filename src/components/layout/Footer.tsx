import Link from "next/link";
import { navLinks, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="px-gutter pb-12 pt-20 md:pt-28">
        {/* Top: oversized wordmark + CTA */}
        <div className="flex flex-col gap-10 border-b border-ivory/15 pb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-ivory/60">Ready when you are</p>
            <p className="mt-5 max-w-[14ch] text-display">
              Book your <span className="flourish text-champagne">visit</span>
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center bg-champagne px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-espresso transition-colors duration-500 hover:bg-ivory"
          >
            Book an Appointment
          </Link>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-serif text-2xl">
              ÉLAN<span className="text-champagne"> Studio</span>
            </p>
            <p className="mt-4 max-w-xs font-sans text-sm font-light leading-relaxed text-ivory/60">
              A luxury unisex salon &amp; spa. A considered approach to beauty,
              grooming and self-care.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5 text-ivory/50">Explore</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-underline font-sans text-sm font-light text-ivory/80 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/booking"
                  className="link-underline font-sans text-sm font-light text-ivory/80 hover:text-ivory"
                >
                  Booking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 text-ivory/50">Social</p>
            <ul className="flex flex-col gap-3">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-sans text-sm font-light text-ivory/80 hover:text-ivory"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5 text-ivory/50">Visit</p>
            <address className="not-italic font-sans text-sm font-light leading-relaxed text-ivory/80">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={whatsappLink("Hello ÉLAN Studio — I'd like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-4 inline-block font-sans text-sm text-champagne"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-ivory/15 pt-8 font-sans text-xs font-light text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.name}. A fictional portfolio project — all details are
            illustrative demo values.
          </p>
          <p>Designed &amp; built as a showcase of premium web design.</p>
        </div>
      </div>
    </footer>
  );
}
