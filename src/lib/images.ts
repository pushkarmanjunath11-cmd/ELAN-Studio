// Central Unsplash image registry.
// All imagery is sourced via Unsplash remote URLs (see next.config.ts
// remotePatterns). Swap any entry here to re-skin the whole site.
// `q`/`w` params keep payloads lean; `auto=format` serves modern formats.

const U = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  // --- Hero / home ---
  heroPrimary: U("1560066984-138dadb4c035", 2000, 82), // salon styling chair close
  heroSecondary: U("1522337660859-02fbefca4702", 1200), // tools / scissors flatlay
  homeAtmosphere: U("1633681926022-84c23e8cb2d6", 1600), // warm salon interior
  homeDetail: U("1596178065887-1198b6148b2b", 1200), // beauty product detail

  // --- About ---
  aboutPortrait: U("1605497788044-5a32c7078486", 1200), // stylist portrait at work
  aboutInterior: U("1562322140-8baeececf3df", 1600), // elegant salon room
  aboutDetail: U("1519014816548-bf5fe059798b", 1100), // mirror / vanity detail
  aboutHands: U("1512690459411-b9245aed614b", 1100), // hands / care detail

  // --- Services category headers ---
  svcHair: U("1600948836101-f9ffda59d250", 1400), // hair styling
  svcSkin: U("1570172619644-dfd03ed5d881", 1400), // facial / skin
  svcGrooming: U("1503951914875-452162b0f3f1", 1400), // men's grooming / barber
  svcNails: U("1604654894610-df63bc536371", 1400), // manicure / nails

  // --- Gallery ---
  gal1: U("1633681926035-ec1ac984418a", 1200), // salon interior
  gal2: U("1562322140-8baeececf3df", 1000), // styling station
  gal3: U("1595476108010-b4d1f102b1b1", 1200), // hair colour result
  gal4: U("1512496015851-a90fb38ba796", 1000), // facial treatment
  gal5: U("1521590832167-7bcbfaa6381f", 1200), // grooming / beard
  gal6: U("1604654894610-df63bc536371", 1000), // nail art
  gal7: U("1522337094846-8a818192de1f", 1200), // salon tools
  gal8: U("1457972729786-0411a3b2b626", 1000), // woman hair editorial
  gal9: U("1580618672591-eb180b1a973f", 1200), // spa stones / wellness
  gal10: U("1559599101-f09722fb4948", 1000), // skincare products
  gal11: U("1595476108010-b4d1f102b1b1", 1000), // colour detail
  gal12: U("1633681926035-ec1ac984418a", 1000), // interior wide

  // --- Booking / contact ---
  bookingAtmosphere: U("1633681926022-84c23e8cb2d6", 1600),
  contactInterior: U("1562322140-8baeececf3df", 1600),
} as const;

export type ImageKey = keyof typeof images;
