import { useBag } from "@/lib/bag";
import { ERA_NAME } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const TONES = {
  ink: "tone-ink",
  char: "tone-char",
  red: "tone-red",
  burgundy: "tone-burgundy",
};

export default function RecordPlate({ record, className, size = "md" }) {
  const { ids, add, remove } = useBag();
  const held = ids.includes(record.id);

  return (
    <article className={cn("group relative overflow-hidden", className)}>
      <div
        className={cn(
          "relative h-full w-full overflow-hidden border border-cream/10",
          TONES[record.tone] ?? TONES.ink
        )}
      >
        <div className="pointer-events-none absolute inset-0 dust-overlay opacity-40" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.55)]" />

        <div
          className={cn(
            "relative flex h-full flex-col justify-between",
            size === "lg" ? "p-5 md:p-7" : "p-4 md:p-5"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="arch font-mono text-[9px] text-cream/55">{record.code}</span>
            <span className="arch font-mono text-[9px] text-cream/40">{record.year}</span>
          </div>

          <div className="mt-4 min-h-0">
            <p
              className={cn(
                "font-display uppercase leading-[0.86] tracking-[-0.01em] text-cream",
                size === "lg"
                  ? "text-[clamp(2rem,4.4vw,3.4rem)]"
                  : "text-[clamp(1.5rem,2.6vw,2.1rem)]"
              )}
            >
              {record.artist}
            </p>
            <p
              className={cn(
                "mt-2 font-heading italic leading-snug text-cream/80",
                size === "lg" ? "text-base md:text-lg" : "text-sm"
              )}
            >
              {record.title}
            </p>
          </div>

          <div className="mt-4 flex shrink-0 items-end justify-between gap-3">
            <p className="arch font-mono text-[8px] leading-relaxed text-cream/45">
              {record.label} · {record.cat}
              <br />
              {ERA_NAME(record.era)}
            </p>
            <p className="font-mono text-[11px] text-cream/70">€{record.price}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => (held ? remove(record.id) : add(record.id))}
          aria-label={held ? `Remove ${record.title} from the hold shelf` : `Hold ${record.title}`}
          className={cn(
            "absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border transition-all duration-300",
            held
              ? "border-oxblood bg-oxblood text-ink"
              : "border-oxblood/70 text-oxblood opacity-100 hover:bg-oxblood hover:text-ink md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          )}
        >
          <span className="arch font-mono text-[8px] leading-none">{held ? "Held" : "Hold"}</span>
        </button>
      </div>
    </article>
  );
}