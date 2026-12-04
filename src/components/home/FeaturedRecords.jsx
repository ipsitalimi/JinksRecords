import { Link } from "@tanstack/react-router";

const ARTWORK = [
  { file: "rolling-stones-some-girls.png", alt: "The Rolling Stones — Some Girls", mobile: true, size: "md:col-span-2 md:row-span-2" },
  { file: "pink-floyd-dark-side.png", alt: "Pink Floyd — The Dark Side of the Moon", mobile: true, size: "md:col-span-1 md:row-span-2" },
  { file: "alice-in-chains.png", alt: "Alice in Chains", mobile: false, size: "md:col-span-1 md:row-span-2" },
  { file: "radiohead-ok-computer.png", alt: "Radiohead — OK Computer", mobile: true, size: "md:col-span-2 md:row-span-2" },
  { file: "korn.png", alt: "Korn", mobile: true, size: "md:col-span-1 md:row-span-2" },
  { file: "pantera.png", alt: "Pantera — Vulgar Display of Power", mobile: false, size: "md:col-span-1 md:row-span-2" },
  { file: "anthrax.png", alt: "Anthrax — Spreading the Disease", mobile: false, size: "md:col-span-1 md:row-span-2" },
  { file: "iron-maiden.png", alt: "Iron Maiden — The Number of the Beast", mobile: false, size: "md:col-span-1 md:row-span-2" },
  { file: "the-strokes.png", alt: "The Strokes", mobile: true, size: "md:col-span-2 md:row-span-2" },
  { file: "led-zeppelin-iv.png", alt: "Led Zeppelin IV", mobile: false, size: "md:col-span-2 md:row-span-2" },
  { file: "blondie.png", alt: "Blondie", mobile: false, size: "md:col-span-1 md:row-span-2" },
  { file: "deftones.png", alt: "Deftones", mobile: false, size: "md:col-span-1 md:row-span-2" },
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

        <div className="mt-5 grid grid-cols-2 grid-flow-dense auto-rows-[118px] gap-2 md:mt-7 md:grid-cols-6 md:auto-rows-[clamp(130px,15vw,210px)] md:gap-3">
          {ARTWORK.map((art, index) => (
            <Link
              key={art.file}
              to="/records"
              search={{ q: art.alt }}
              aria-label={`Explore ${art.alt}`}
              className={`group relative min-h-0 overflow-hidden bg-[#100f0d] ${art.mobile ? "" : "hidden md:block"} ${art.size}`}
            >
              <img
                src={`/records/${art.file}`}
                alt={art.alt}
                loading={index < 4 ? "eager" : "lazy"}
                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
              <span className="pointer-events-none absolute inset-0 border border-cream/5 transition-colors group-hover:border-cream/25" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
