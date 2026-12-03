import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function PosterCard({ poster, className = "", caption = true }) {
  return (
    <figure className={cn("group select-none", className)}>
      <div style={{ transform: `rotate(${poster.rotate}deg)` }}>
        <div className="sway relative overflow-hidden border border-cream/15 shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-transform group-hover:-translate-y-1.5">
          <div className="relative aspect-[5/7]">
            <Image
              src={poster.art}
              alt={`Screen-printed poster for ${poster.artist}`}
              className="h-full w-full"
              fittingType="fill"
            />
            <div className="absolute inset-x-0 top-0 bg-ink/90 px-3 py-2">
              <p className="arch font-mono text-[8px] text-cream/75">
                Jinks Records · Session {poster.no}
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-ink/92 px-3 pb-3 pt-2.5">
              <p className="font-display text-[1.6rem] uppercase leading-[0.88] text-cream">
                {poster.title}
              </p>
              <p className="arch mt-2 font-mono text-[8px] text-cream/55">
                {poster.artist} · {poster.date}
              </p>
              <p className="arch mt-1.5 font-mono text-[8px] text-oxblood">
                Edition of {poster.edition}
              </p>
            </div>
          </div>
        </div>
      </div>
      {caption && (
        <figcaption className="arch mt-4 font-mono text-[8px] text-warmgrey">
          {poster.ink}
        </figcaption>
      )}
    </figure>
  );
}