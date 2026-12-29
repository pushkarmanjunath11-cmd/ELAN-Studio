/**
 * Horizontal auto-scrolling ribbon of words, duplicated for a seamless loop.
 * Pauses on hover. Used as an editorial divider band.
 */
export function Marquee({ items }: { items: string[] }) {
  const sequence = [...items, ...items];
  return (
    <div className="marquee-pause relative flex overflow-hidden border-y border-line bg-beige py-6">
      <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
        {sequence.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif text-2xl italic text-espresso/80 md:text-3xl">
              {item}
            </span>
            <span className="mx-8 text-champagne md:mx-12">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
