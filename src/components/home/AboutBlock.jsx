import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalogue";

export default function AboutBlock() {
  return (
    <section id="about" className="border-t border-cream/10 px-5 py-16 md:px-10 md:py-24">
      <div className="grid items-end gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden border border-cream/10 md:aspect-[5/6]">
            <Image
              src={IMAGES.shop}
              alt="Crates of records and old amplifiers inside the shop"
              className="h-full w-full"
              fittingType="fill"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p className="arch absolute bottom-4 left-4 font-mono text-[8px] text-cream/70">
              The back room · Düsseldorf
            </p>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <div className="flex items-baseline gap-3">
            <span className="arch font-mono text-[9px] text-oxblood">05</span>
            <h2 className="font-heading text-2xl leading-none text-cream md:text-4xl">
              About Jinks
            </h2>
          </div>

          <p className="mt-6 font-heading text-[clamp(1.4rem,3.2vw,2.1rem)] leading-[1.25] text-cream">
            “Not everything worth listening to was made to be streamed. Jinks is a collection of
            records, printed matter and music history worth keeping.”
          </p>

          <p className="mt-6 font-body text-sm leading-relaxed text-cream/60">
            We buy collections, grade them slowly and write the condition down honestly. If a sleeve
            is split, the card says so. If a pressing is the one that sounds right, the card says
            that too.
          </p>

          <div className="arch mt-8 flex items-center gap-4 font-mono text-[9px] text-warmgrey">
            <span>Since the noise</span>
            <span className="h-px flex-1 bg-cream/15" />
            <span>Düsseldorf</span>
          </div>

          <Link
            to="/about"
            className="arch mt-8 inline-flex border border-cream/25 px-4 py-3 font-mono text-[10px] text-cream transition-colors hover:border-oxblood hover:text-oxblood"
          >
            Read the shop notes
          </Link>
        </div>
      </div>
    </section>
  );
}