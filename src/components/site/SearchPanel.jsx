import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { RECORDS, ERA_NAME } from "@/lib/catalogue";

export default function SearchPanel({ onClose }) {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const needle = term.trim().toLowerCase();
    if (!needle) return RECORDS.slice(0, 4);
    return RECORDS.filter((record) =>
      `${record.artist} ${record.title} ${record.label} ${record.year} ${record.code}`
        .toLowerCase()
        .includes(needle)
    ).slice(0, 8);
  }, [term]);

  const open = (record) => {
    navigate({ to: "/records", search: { q: `${record.artist} ${record.title}` } });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[85] flex flex-col bg-ink/97">
      <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3 md:px-10">
        <span className="arch font-mono text-[10px] text-warmgrey">Search the archive</span>
        <button
          type="button"
          onClick={onClose}
          className="arch font-mono text-[11px] text-cream/70 hover:text-oxblood"
        >
          Close
        </button>
      </div>

      <div className="px-5 pt-8 md:px-10">
        <input
          autoFocus
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="ARTIST, TITLE, LABEL, CATALOGUE NUMBER"
          className="w-full border-0 border-b border-cream/20 bg-transparent pb-3 font-display text-[7vw] uppercase tracking-[-0.01em] text-cream placeholder:text-warmgrey/60 focus:border-oxblood focus:outline-none md:text-4xl"
        />
      </div>

      <div className="mt-6 flex-1 overflow-y-auto px-5 pb-10 md:px-10">
        {results.length === 0 && (
          <p className="font-body text-sm text-warmgrey">
            Nothing on the shelves under that name. Try a label, a year or a catalogue number.
          </p>
        )}

        <ul className="divide-y divide-cream/10 border-y border-cream/10">
          {results.map((record) => (
            <li key={record.id}>
              <button
                type="button"
                onClick={() => open(record)}
                className="flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors hover:text-oxblood"
              >
                <span className="min-w-0">
                  <span className="block font-heading text-lg text-cream md:text-xl">
                    {record.title}
                  </span>
                  <span className="arch block font-mono text-[10px] text-cream/55">
                    {record.artist} · {record.year}
                  </span>
                </span>
                <span className="arch shrink-0 font-mono text-[9px] text-warmgrey">
                  {ERA_NAME(record.era)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}