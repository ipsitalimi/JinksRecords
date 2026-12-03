import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useBag } from "@/lib/bag";
import SearchPanel from "./SearchPanel";
import BagPanel from "./BagPanel";

const LINKS = [
  { label: "Records", to: "/records" },
  { label: "Posters", to: "/posters" },
  { label: "Archive", to: "/archive" },
  { label: "About", to: "/about" },
];

export default function Nav() {
  const [panel, setPanel] = useState(null);
  const { ids } = useBag();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink/90 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-10 md:py-4">
          <Link to="/" className="wordmark text-2xl text-cream md:text-3xl">
            JINKS
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="arch font-mono text-[11px] text-cream/65 transition-colors hover:text-oxblood"
                activeProps={{ className: "text-cream" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPanel("search")}
              className="arch hidden font-mono text-[11px] text-cream/65 transition-colors hover:text-oxblood md:block"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setPanel("bag")}
              className="arch font-mono text-[11px] text-cream/65 transition-colors hover:text-oxblood"
            >
              Bag{ids.length > 0 ? ` (${ids.length})` : ""}
            </button>
            <button
              type="button"
              onClick={() => setPanel("menu")}
              className="arch font-mono text-[11px] text-cream md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {panel === "search" && <SearchPanel onClose={() => setPanel(null)} />}
      {panel === "bag" && <BagPanel onClose={() => setPanel(null)} />}
      {panel === "menu" && <MobileMenu onClose={() => setPanel(null)} onPanel={setPanel} />}
    </>
  );
}

function MobileMenu({ onClose, onPanel }) {
  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-ink md:hidden">
      <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3">
        <span className="wordmark text-2xl text-cream">JINKS</span>
        <button
          type="button"
          onClick={onClose}
          className="arch font-mono text-[11px] text-cream/70"
        >
          Close
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-5 pt-6">
        {LINKS.map((link, index) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className="flex items-baseline gap-3 border-b border-cream/10 py-4"
          >
            <span className="font-mono text-[10px] text-warmgrey">0{index + 1}</span>
            <span className="font-display text-[13vw] uppercase leading-[0.88] text-cream">
              {link.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-cream/10 px-5 py-6">
        <button
          type="button"
          onClick={() => onPanel("search")}
          className="arch font-mono text-[11px] text-oxblood"
        >
          Search the archive
        </button>
        <p className="arch mt-4 font-mono text-[9px] text-warmgrey">Düsseldorf · Germany</p>
      </div>
    </div>
  );
}