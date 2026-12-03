import { Link } from "@tanstack/react-router";
import { SHOP_EMAIL } from "@/lib/catalogue";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-char">
      <div className="px-5 py-14 md:px-10 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="wordmark text-5xl text-cream md:text-6xl">JINKS</p>
            <p className="arch mt-4 font-mono text-[10px] text-warmgrey">
              Records · Posters · Archive
            </p>
            <p className="mt-6 max-w-xs font-body text-sm leading-relaxed text-cream/60">
              A record shop in Düsseldorf for people who still read the sleeve notes.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="arch font-mono text-[9px] text-warmgrey">The shop</p>
            <ul className="mt-4 space-y-3 font-body text-sm text-cream/70">
              <li>Düsseldorf, Germany</li>
              <li>A concept archive, assembled by hand</li>
              <li>
                <a href={`mailto:${SHOP_EMAIL}`} className="underline decoration-cream/25 underline-offset-4 hover:text-oxblood">
                  {SHOP_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="arch font-mono text-[9px] text-warmgrey">Read</p>
            <ul className="mt-4 space-y-3 font-body text-sm text-cream/70">
              <li>
                <Link to="/about" className="hover:text-oxblood">
                  About
                </Link>
              </li>
              <li>
                <Link to="/about" hash="shipping" className="hover:text-oxblood">
                  Shipping and returns
                </Link>
              </li>
              <li>
                <Link to="/archive" className="hover:text-oxblood">
                  The archive
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="arch font-mono text-[9px] text-warmgrey">Signal</p>
            <ul className="mt-4 space-y-3 font-body text-sm text-cream/70">
              <li>
                <a
                  href={`mailto:${SHOP_EMAIL}?subject=${encodeURIComponent("Add me to the list")}`}
                  className="hover:text-oxblood"
                >
                  Newsletter
                </a>
              </li>
              <li>
                <a href={`mailto:${SHOP_EMAIL}?subject=${encodeURIComponent("Hello Jinks")}`} className="hover:text-oxblood">
                  Contact
                </a>
              </li>
            </ul>
            <p className="arch mt-4 font-mono text-[9px] leading-relaxed text-warmgrey/70">
              Instagram · @jinks.records
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="arch font-mono text-[9px] text-warmgrey">© 2026 Jinks Records</p>
          <p className="arch font-mono text-[9px] text-warmgrey/70">
            Catalogue J-0001 — J-0999 · Printed in Düsseldorf
          </p>
        </div>
      </div>
    </footer>
  );
}