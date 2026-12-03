import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { ERAS, IMAGES, countEra } from "@/lib/catalogue";

export default function ArchiveIndex() {
  return (
    <section id="archive" className="px-5 py-16 md:px-10 md:py-24">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="flex items-baseline gap-3">
            <span className="arch font-mono text-[9px] text-oxblood">04</span>
            <h2 className="font-heading text-2xl leading-none text-cream md:text-4xl">
              The archive
            </h2>
          </div>
          <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-cream/60">
            Filed by decade, then by mood. Pull a drawer and see what the shelves have been keeping.
          </p>
          <div className="relative mt-7 aspect-[4/3] overflow-hidden border border-cream/10">
            <Image
              src={IMAGES.stage}
              alt="A drum kit in heavy smoke under a single red stage light"
              className="h-full w-full"
              fittingType="fill"
            />
            <div className="absolute inset-0 grain-overlay opacity-20" />
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="border-t border-cream/10">
            {ERAS.map((era) => (
              <Link
                key={era.id}
                to="/records"
                search={{ era: era.id }}
                className="group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-3 border-b border-cream/10 py-4 md:grid-cols-[3rem_1fr_16rem_auto] md:gap-5 md:py-6"
              >
                <span className="arch font-mono text-[9px] text-warmgrey">{era.code}</span>
                <span className="font-display text-[clamp(1.7rem,7vw,3.6rem)] uppercase leading-[0.9] text-cream transition-colors group-hover:text-oxblood">
                  {era.name}
                </span>
                <span className="hidden font-body text-sm leading-relaxed text-cream/45 md:block">
                  {era.line}
                </span>
                <span className="arch font-mono text-[8px] text-warmgrey">
                  {countEra(era.id)} rec
                </span>
              </Link>
            ))}
          </div>
          <Link
            to="/archive"
            className="arch mt-6 inline-flex font-mono text-[9px] text-cream/55 transition-colors hover:text-oxblood"
          >
            Open the full index →
          </Link>
        </div>
      </div>
    </section>
  );
}