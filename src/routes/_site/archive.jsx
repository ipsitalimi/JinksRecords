import { createFileRoute, Link } from "@tanstack/react-router";
import RecordPlate from "@/components/site/RecordPlate";
import { ERAS, RECORDS, countEra } from "@/lib/catalogue";

export const Route = createFileRoute("/_site/archive")({
  head: () => ({
    meta: [
      { title: "The archive — Jinks Records" },
      {
        name: "description",
        content:
          "Six drawers: classic rock, alternative, progressive, heavy, psychedelic and underground. The Jinks Records archive index.",
      },
    ],
  }),
  component: ArchivePage,
});

function ArchivePage() {
  return (
    <div className="px-5 py-10 md:px-10 md:py-16">
      <header className="border-b border-cream/10 pb-8">
        <p className="arch font-mono text-[9px] text-oxblood">Index</p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,10vw,6rem)] uppercase leading-[0.85] text-cream">
          The archive
        </h1>
        <p className="mt-5 max-w-xl font-body text-sm leading-relaxed text-cream/60">
          Filed by era, then by mood. The archive is not a catalogue of everything ever pressed — it
          is what we keep because it still does something when the needle drops.
        </p>
      </header>

      <div className="divide-y divide-cream/10">
        {ERAS.map((era) => {
          const records = RECORDS.filter((record) => record.era === era.id);
          return (
            <section key={era.id} className="py-10 md:py-14">
              <div className="grid gap-5 md:grid-cols-12 md:items-baseline">
                <span className="arch font-mono text-[9px] text-warmgrey md:col-span-1">
                  {era.code}
                </span>
                <h2 className="font-display text-[clamp(2rem,7vw,4.2rem)] uppercase leading-[0.88] text-cream md:col-span-6">
                  {era.name}
                </h2>
                <p className="font-body text-sm leading-relaxed text-cream/50 md:col-span-4">
                  {era.line}
                </p>
                <span className="arch font-mono text-[9px] text-warmgrey md:col-span-1 md:text-right">
                  {countEra(era.id)}
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                {records.map((record) => (
                  <RecordPlate key={record.id} record={record} className="aspect-[4/5]" />
                ))}
              </div>

              <Link
                to="/records"
                search={{ era: era.id }}
                className="arch mt-6 inline-flex font-mono text-[9px] text-cream/55 transition-colors hover:text-oxblood"
              >
                Pull the {era.name.toLowerCase()} drawer →
              </Link>
            </section>
          );
        })}
      </div>
    </div>
  );
}