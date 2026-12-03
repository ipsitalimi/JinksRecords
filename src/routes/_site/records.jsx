import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import RecordPlate from "@/components/site/RecordPlate";
import { RECORDS, ERAS } from "@/lib/catalogue";

export const START_HERE = ["rumours", "back-in-black", "hotel-california", "ten", "ok-computer", "london-calling"];

export const Route = createFileRoute("/_site/records")({
  validateSearch: (search) => ({
    era: typeof search.era === "string" ? search.era : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
    start: search.start ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Records — Jinks Records" },
      {
        name: "description",
        content:
          "The shelf index: classic rock, alternative, progressive, heavy, psychedelic and underground records, graded and catalogued by hand.",
      },
    ],
  }),
  component: RecordsPage,
});

const ASPECTS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-square"];

function RecordsPage() {
  const { era, q, start } = Route.useSearch();
  const navigate = useNavigate();
  const term = (q ?? "").trim().toLowerCase();

  const items = RECORDS.filter((record) => {
    if (era && record.era !== era) return false;
    if (start && !START_HERE.includes(record.id)) return false;
    if (!term) return true;
    return `${record.artist} ${record.title} ${record.label} ${record.year} ${record.code}`
      .toLowerCase()
      .includes(term);
  });

  const setTerm = (value) =>
    navigate({
      to: "/records",
      search: { era, start, q: value || undefined },
      replace: true,
    });

  return (
    <div className="px-5 py-10 md:px-10 md:py-16">
      <header className="border-b border-cream/10 pb-6">
        <p className="arch font-mono text-[9px] text-oxblood">Catalogue</p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,10vw,6rem)] uppercase leading-[0.85] text-cream">
          The shelves
        </h1>
        <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-cream/60">
          Every record graded by hand, priced by condition and noted where the sleeve shows its age.
          One copy each, unless the crate says otherwise.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-5 md:mt-8">
        <label className="block">
          <span className="arch font-mono text-[9px] text-warmgrey">Filter</span>
          <input
            value={q ?? ""}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="ARTIST, TITLE, LABEL, CATALOGUE NUMBER"
            className="mt-2 w-full border-0 border-b border-cream/20 bg-transparent pb-2 font-mono text-[11px] tracking-[0.12em] text-cream placeholder:text-warmgrey/60 focus:border-oxblood focus:outline-none"
          />
        </label>

        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          <FilterLink active={!era && !start} to={{ q }} label="All" />
          {ERAS.map((option) => (
            <FilterLink
              key={option.id}
              active={era === option.id}
              to={{ era: option.id, q }}
              label={option.name}
            />
          ))}
          <FilterLink active={!!start} to={{ start: true, q }} label="Start here" />
        </div>
      </div>

      <div className="mt-5 flex items-baseline justify-between border-b border-cream/10 pb-3">
        <p className="arch font-mono text-[9px] text-warmgrey">
          {items.length} of {RECORDS.length} records
        </p>
        {(era || q || start) && (
          <Link to="/records" className="arch font-mono text-[9px] text-oxblood">
            Clear
          </Link>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-heading text-xl text-cream">Nothing filed under that.</p>
          <p className="mt-3 font-body text-sm text-cream/50">
            Try a label, a year, or the first letter of a catalogue number.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-4 md:gap-5">
          {items.map((record, index) => (
            <RecordPlate
              key={record.id}
              record={record}
              className={ASPECTS[index % ASPECTS.length]}
            />
          ))}
        </div>
      )}

      <p className="arch mt-12 font-mono text-[9px] text-warmgrey/70">
        Prices in euro · condition notes available on request
      </p>
    </div>
  );
}

function FilterLink({ active, to, label }) {
  return (
    <Link
      to="/records"
      search={to}
      className={`arch shrink-0 border px-3 py-2 font-mono text-[9px] transition-colors ${
        active
          ? "border-oxblood bg-oxblood text-ink"
          : "border-cream/15 text-cream/60 hover:border-cream/40 hover:text-cream"
      }`}
    >
      {label}
    </Link>
  );
}