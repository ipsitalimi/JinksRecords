import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { RECORDS } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

/**
 * Off the shelf — an asymmetrical collage wall of record covers.
 * Covers are read from `record.cover`. The wall uses a dense bento grid whose
 * rows are sized in container-query units so every cell stays square (covers
 * are never cropped). Records without a cover yet show a quiet pending slot.
 */
const WALL = [
  { id: "crimson-king", span: "col-span-3 row-span-3 md:col-span-4 md:row-span-4" },
  { id: "unknown-pleasures", span: "col-span-2 row-span-2 md:col-span-3 md:row-span-3" },
  { id: "back-in-black", span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "ok-computer", span: "col-span-2 row-span-2 md:col-span-3 md:row-span-3" },
  { id: "dark-side", span: "col-span-3 row-span-3 md:col-span-2 md:row-span-2" },
  { id: "velvet-nico", span: "col-span-3 row-span-3 md:col-span-4 md:row-span-4" },
  { id: "paranoid", span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "london-calling", span: "col-span-3 row-span-3 md:col-span-3 md:row-span-3" },
];

const byId = (id) => RECORDS.find((r) => r.id === id);

export default function FeaturedRecords() {
  const slots = WALL.map(({ id, span }) => ({ record: byId(id), span }));

  return (
    <section id="records" className="px-5 py-16 md:px-10 md:py-24">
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

      <div className="mt-6 grid grid-cols-6 gap-2 [container-type:inline-size] [grid-auto-flow:dense] [grid-auto-rows:calc((100cqw-40px)/6)] md:mt-10 md:grid-cols-12 md:gap-2 md:[grid-auto-rows:calc((100cqw-88px)/12)]">
        {slots.map(({ record, span }) => (
          <Link
            key={record.id}
            to="/records"
            search={{ q: `${record.artist} ${record.title}` }}
            className={cn("group relative block overflow-hidden", span)}
          >
            {record.cover ? (
              <Image
                src={record.cover}
                alt={`${record.artist} — ${record.title}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                fittingType="fill"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-char text-center">
                <span className="arch font-mono text-[8px] text-cream/40 md:text-[10px]">
                  {record.code}
                </span>
                <span className="arch font-mono text-[6px] text-cream/25 md:text-[8px]">
                  Artwork pending
                </span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}