// Central site configuration — nav, demo contact details, WhatsApp integration.
// NOTE: This is a fictional portfolio project. Every contact detail, the address,
// the phone number and all pricing below are placeholder DEMO values. They do not
// connect to any real business and no booking is ever actually confirmed.

export const site = {
  name: "ÉLAN Studio",
  shortName: "ÉLAN",
  tagline: "Your Style. Your Statement.",
  description:
    "A luxury unisex salon & spa. A considered approach to beauty, grooming and self-care — personalised, precise and quietly indulgent.",

  // --- DEMO contact details (fictional) ---
  demo: true,
  phoneDisplay: "+44 20 7946 0117",
  whatsappNumber: "442079460117", // E.164 without '+', demo only
  email: "hello@elan-studio.demo",
  addressLines: [
    "17 Maryon Mews",
    "Marylebone, London W1U",
    "United Kingdom",
  ],
  hours: [
    { days: "Tuesday – Friday", time: "09:00 – 20:00" },
    { days: "Saturday", time: "09:00 – 18:00" },
    { days: "Sunday", time: "10:00 – 16:00" },
    { days: "Monday", time: "Closed" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Build a wa.me deep link with a pre-filled, URL-encoded message.
 * Used by every WhatsApp enquiry button across the site.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
