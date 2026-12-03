import { useBag } from "@/lib/bag";
import { RECORDS, SHOP_EMAIL } from "@/lib/catalogue";

export default function BagPanel({ onClose }) {
  const { ids, remove } = useBag();
  const items = RECORDS.filter((record) => ids.includes(record.id));
  const total = items.reduce((sum, record) => sum + record.price, 0);

  const body = [
    "Hold request",
    "",
    ...items.map((record) => `${record.code} — ${record.artist}, ${record.title} (${record.year}) — €${record.price}`),
    "",
    `Total: €${total}`,
    "",
    "Please set these aside. I will collect them at the counter.",
  ].join("\n");

  const mailto = `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(
    "Hold request — Jinks Records"
  )}&body=${encodeURIComponent(body)}`;

  return (
    <div className="fixed inset-0 z-[85] flex justify-end bg-ink/70">
      <button
        type="button"
        aria-label="Close the bag"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-cream/15 bg-char">
        <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
          <span className="arch font-mono text-[10px] text-cream/70">Hold shelf</span>
          <button
            type="button"
            onClick={onClose}
            className="arch font-mono text-[11px] text-cream/70 hover:text-oxblood"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          {items.length === 0 ? (
            <p className="font-body text-sm text-warmgrey">
              Nothing held yet. Add records from the shelves and they wait here until you write to
              the shop.
            </p>
          ) : (
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {items.map((record) => (
                <li key={record.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="font-heading text-base text-cream">{record.title}</p>
                    <p className="arch mt-1 font-mono text-[9px] text-cream/55">
                      {record.artist} · {record.code}
                    </p>
                    <p className="arch mt-1 font-mono text-[9px] text-warmgrey">€{record.price}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(record.id)}
                    className="arch shrink-0 font-mono text-[9px] text-warmgrey hover:text-oxblood"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-cream/10 px-5 py-5">
          <div className="flex items-baseline justify-between">
            <span className="arch font-mono text-[10px] text-cream/60">Total</span>
            <span className="font-heading text-xl text-cream">€{total}</span>
          </div>
          <p className="mt-3 font-body text-xs leading-relaxed text-warmgrey">
            Saved on this device. Nothing is charged here — send the list and we hold the records at
            the counter in Düsseldorf.
          </p>
          <a
            href={mailto}
            className={`arch mt-4 flex items-center justify-center border px-4 py-3 font-mono text-[11px] transition-colors ${
              items.length === 0
                ? "pointer-events-none border-cream/10 text-warmgrey/50"
                : "border-oxblood text-oxblood hover:bg-oxblood hover:text-ink"
            }`}
          >
            Send the list to the shop
          </a>
        </div>
      </aside>
    </div>
  );
}