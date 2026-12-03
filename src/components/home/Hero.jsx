import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { HERO_IMAGE } from "@/lib/catalogue";
const HERO_LOGO =
  "https://base44.app/api/apps/6b119659208fb89e00a84840/files/mp/public/6b119659208fb89e00a84840/960ba66cc26ebd75b0a70c8441e51ee9_jinks-hero-logo.png";

const METAS = [
  "Vinyl / Print / Music Culture",
  "Rock · Alternative · Progressive",
  "Records & Other Obsessions",
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="A post-punk band playing to a packed basement crowd in deep red light"
          className="h-full w-full"
          fittingType="fill"
          focalPointY={0.4}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/75" aria-hidden />
      <div className="absolute inset-0 grain-overlay opacity-25" aria-hidden />

      <div className="relative flex min-h-[88svh] flex-col px-5 pb-8 pt-7 md:min-h-[94svh] md:px-10 md:pb-12 md:pt-9">
        {/* understated archival kickers — location + descriptor only */}
        <div className="arch flex items-start justify-between gap-4 font-mono text-[9px] text-cream/55">
          <span>Düsseldorf · DE</span>
          <span className="hidden md:block">Independent record culture</span>
        </div>

        {/* asymmetric composition: wordmark dominant, metadata as a printed side column */}
        <div className="relative flex flex-1 flex-col justify-center md:flex-row md:items-center md:gap-12">
          <div className="relative flex w-full justify-center md:w-[64%] md:justify-start">
            <Image
              src={HERO_LOGO}
              alt="Jinks Records"
              fittingType="fit"
              className="w-[86vw] max-w-[560px] max-h-[70svh] object-contain drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] md:w-[40vw] md:max-w-[520px]"
            />
          </div>

          <ol className="mt-10 flex flex-col gap-3 md:mt-0 md:w-[32%] md:self-end md:gap-5 md:pb-8">
            {METAS.map((line, index) => (
              <li
                key={line}
                className="flex items-baseline gap-3 border-t border-cream/15 pt-3"
              >
                <span className="font-mono text-[9px] text-cream/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="arch font-mono text-[10px] leading-relaxed text-cream/80 md:text-[11px]">
                  {line}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* mobile descriptor + quiet archive link */}
        <div className="flex items-end justify-between gap-4 border-t border-cream/15 pt-5">
          <span className="arch font-mono text-[9px] text-cream/55 md:hidden">
            Independent record culture
          </span>
          <Link
            to="/records"
            className="arch ml-auto inline-flex items-center gap-3 font-mono text-[10px] text-cream/80 transition-colors hover:text-oxblood"
          >
            Browse the records <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}