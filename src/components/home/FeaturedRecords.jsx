import { Link } from "@tanstack/react-router";

const ARTWORK = [
  { file: "rolling-stones-some-girls.png", alt: "The Rolling Stones — Some Girls" },
  { file: "pink-floyd-dark-side.png", alt: "Pink Floyd — The Dark Side of the Moon" },
  { file: "alice-in-chains.png", alt: "Alice in Chains" },
  { file: "radiohead-ok-computer.png", alt: "Radiohead — OK Computer" },
  { file: "korn.png", alt: "Korn" },
  { file: "pantera.png", alt: "Pantera — Vulgar Display of Power" },
  { file: "anthrax.png", alt: "Anthrax — Spreading the Disease" },
  { file: "iron-maiden.png", alt: "Iron Maiden — The Number of the Beast" },
  { file: "the-strokes.png", alt: "The Strokes" },
  { file: "led-zeppelin-iv.png", alt: "Led Zeppelin IV" },
  { file: "Blondie.png", alt: "Blondie" },
  { file: "deftones.png", alt: "Deftones" },
];

export default function FeaturedRecords() {
  return (
    <section
      id="records"
      className="relative isolate overflow-hidden px-5 py-10 md:px-10 md:py-12"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: "linear-gradient(180deg, #0b0b0a 0%, #100f0d 48%, #0b0b0a 100%)",
          backgroundAttachment: "fixed",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex items-end justify-between gap-6 border-b border-cream/10 pb-4">
          <div className="flex items-baseline gap-3">
            <span className="arch font-mono text-[9px] text-oxblood">02</span>
            <h2 className="font-heading text-2xl leading-none text-cream md:text-4xl">
              Off the shelf
            </h2>
          </div>
          <Link
            to="/records"
            className="arch shrink-0 font-mono text-[9px] text-cream/55 transition-colors hover:text-oxblood"
          >
            All records →
          </Link>
        </div>

        <div className="mt-5 columns-2 gap-2 space-y-2 md:mt-7 md:columns-4 md:gap-3 md:space-y-3 xl:columns-5">
          {ARTWORK.map((art, index) => (
            <Link
              key={art.file}
              to="/records"
              search={{ q: art.alt }}
              aria-label={`Explore ${art.alt}`}
              className="group relative mb-2 block break-inside-avoid overflow-hidden border border-cream/10 bg-[#100f0d] md:mb-3"
            >
              <img
                src={`/${art.file}`}
                alt={art.alt}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                className="block h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <span className="pointer-events-none absolute inset-0 border border-transparent transition-colors group-hover:border-cream/35" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
