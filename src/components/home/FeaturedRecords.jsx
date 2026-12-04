import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { RECORDS } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

// Desktop uses 13 sleeves in a dense four-row composition. On phones, show
// the first six in a compact three-column wall to avoid a long image feed.
const DESKTOP_WALL = [
  { id: "crimson-king", span: "col-span-3 row-span-2 md:col-span-3 md:row-span-2" },
  { id: "unknown-pleasures", span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "back-in-black", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-2" },
  { id: "ok-computer", span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "dark-side", span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "velvet-nico", span: "col-span-1 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "paranoid", span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "london-calling", span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2" },
  { id: "rumours", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "master-of-puppets", span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "pornography", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "hotel-california", span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1" },
  { id: "ten", span: "col-span-1 row-span-1 md:col-span-2 md:row-span-1" },
];

const MOBILE_IDS = new Set([
  "crimson-king",
  "unknown-pleasures",
  "back-in-black",
  "ok-computer",
  "dark-side",
  "velvet-nico",
]);

const byId = (id) => RECORDS.find((record) => record.id === id);

export default function FeaturedRecords() {
  const slots = DESKTOP_WALL
    .map(({ id, span }) => ({ record: byId(id), span }))
    .filter(({ record }) => record);

  return (
    <section
      id="records"
      className="relative isolate overflow-hidden px-5 py-10 md:px-10 md:py-14"
      style={{
        backgroundImage: "linear-gradient(180deg, #0b0b0a 0%, #100f0d 48%, #0b0b0a 100%)",
        backgroundAttachment: "fixed",
      }}
    >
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

        <div className="mt-5 grid grid-cols-3 auto-rows-[calc((100cqw-48px)/3)] grid-flow-dense gap-2 [container-type:inline-size] md:mt-7 md:grid-cols-12 md:auto-rows-[calc((100cqw-104px)/12)]">
          {slots.map(({ record, span }) => (
            <Link
              key={record.id}
              to="/records"
              search={{ q: `${record.artist} ${record.title}` }}
              className={cn(
                "group relative block min-h-0 overflow-hidden bg-char",
                MOBILE_IDS.has(record.id) ? span : "hidden md:block",
              )}
            >
              {record.cover ? (
                <Image
                  src={record.cover}
                  alt={`${record.artist} — ${record.title}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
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
      </div>
    </section>
  );
}
