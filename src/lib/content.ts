import type { ImageKey } from "./images";

// --- Services & pricing ---
// Pricing is ILLUSTRATIVE only — sample figures for a fictional salon.

export type ServiceItem = {
  name: string;
  description: string;
  price: string;
  duration: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  tagline: string;
  image: ImageKey;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    label: "Hair",
    tagline: "Cut, colour and craft for every head of hair.",
    image: "svcHair",
    items: [
      {
        name: "Haircut & Styling",
        description:
          "A consultation-led cut finished with a blow-dry tailored to how you actually wear your hair.",
        price: "from £55",
        duration: "60 min",
      },
      {
        name: "Hair Colour",
        description:
          "Full-head or root colour mixed to your tone, with a gloss finish for depth and shine.",
        price: "from £85",
        duration: "90 min",
      },
      {
        name: "Balayage",
        description:
          "Hand-painted, lived-in dimension that grows out softly — no harsh regrowth line.",
        price: "from £140",
        duration: "150 min",
      },
      {
        name: "Hair Spa",
        description:
          "A deep-conditioning ritual with scalp massage to restore softness and movement.",
        price: "from £48",
        duration: "45 min",
      },
      {
        name: "Keratin Treatment",
        description:
          "Smoothing treatment that tames frizz and cuts styling time for months.",
        price: "from £160",
        duration: "150 min",
      },
    ],
  },
  {
    id: "skin",
    label: "Skin",
    tagline: "Considered facials for a visible, lasting glow.",
    image: "svcSkin",
    items: [
      {
        name: "Clean-up",
        description:
          "An express cleanse, exfoliation and extraction to reset tired skin.",
        price: "from £38",
        duration: "30 min",
      },
      {
        name: "Facial Treatments",
        description:
          "A full prescriptive facial — cleanse, mask, massage and serum, mapped to your skin.",
        price: "from £75",
        duration: "60 min",
      },
      {
        name: "Skin Rejuvenation",
        description:
          "Advanced resurfacing and hydration to brighten tone and soften fine lines.",
        price: "from £110",
        duration: "75 min",
      },
    ],
  },
  {
    id: "grooming",
    label: "Grooming",
    tagline: "Precision grooming, quietly done.",
    image: "svcGrooming",
    items: [
      {
        name: "Beard Styling",
        description:
          "Shape, line-up and condition with a hot towel finish for a sharp, comfortable result.",
        price: "from £30",
        duration: "30 min",
      },
      {
        name: "Men's Grooming",
        description:
          "A tailored cut and style with a skin-fade or scissor finish to suit your features.",
        price: "from £45",
        duration: "45 min",
      },
      {
        name: "Hair Wash & Styling",
        description:
          "A wash, scalp massage and polished style to reset before an event or a week ahead.",
        price: "from £28",
        duration: "30 min",
      },
    ],
  },
  {
    id: "nails",
    label: "Nails & Beauty",
    tagline: "Finishing touches, finished beautifully.",
    image: "svcNails",
    items: [
      {
        name: "Manicure",
        description:
          "Shape, cuticle care and a flawless polish or gel finish in the shade of your choice.",
        price: "from £32",
        duration: "45 min",
      },
      {
        name: "Pedicure",
        description:
          "A restorative soak, exfoliation and polish that leaves feet genuinely cared for.",
        price: "from £42",
        duration: "60 min",
      },
      {
        name: "Nail Art",
        description:
          "Bespoke detail — from a single accent to a full considered set, designed with you.",
        price: "from £15",
        duration: "30 min",
      },
    ],
  },
];

// Flat list of service names for the booking dropdown.
export const serviceOptions: string[] = serviceCategories.flatMap((c) =>
  c.items.map((i) => `${c.label} · ${i.name}`),
);

// --- About: brand values ---
export const values = [
  {
    index: "01",
    title: "Personalised by design",
    body: "Every appointment begins with a conversation. We read your hair, your skin and your routine before a single tool is lifted — so the result fits the life you actually live.",
  },
  {
    index: "02",
    title: "An obsession with detail",
    body: "The difference lives in the finish: the clean line, the balanced tone, the way a style falls when you leave. We sweat the millimetres most salons overlook.",
  },
  {
    index: "03",
    title: "A room that slows you down",
    body: "Warm light, considered materials and quiet. The studio is designed as a pause in the day — somewhere you exhale the moment you sit down.",
  },
  {
    index: "04",
    title: "Expertise you can trust",
    body: "Our team trains continually across cut, colour, skin and grooming, so the advice you receive is current, honest and genuinely yours.",
  },
];

// --- Booking: preferred time slots ---
export const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

// --- Experience steps (home + booking) ---
export const experience = [
  {
    step: "I",
    title: "Consult",
    body: "We listen first — your goals, your hair and skin, the look you're after.",
  },
  {
    step: "II",
    title: "Create",
    body: "Your stylist works with intention, checking in as the result takes shape.",
  },
  {
    step: "III",
    title: "Finish",
    body: "You leave polished, with the know-how to recreate it at home.",
  },
];
