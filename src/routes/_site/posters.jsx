import { createFileRoute } from "@tanstack/react-router";
import PosterCard from "@/components/site/PosterCard";
import { POSTERS } from "@/lib/catalogue";

export const Route = createFileRoute("/_site/posters")({
  head: () => ({
    meta: [
      { title: "Posters — Jinks Records" },
      {
        name: "description",
        content:
          "Screen-printed and photocopied listening-night posters from the Jinks Records back room. Small editions, printed in Düsseldorf.",
      },
    ],
  }),
  component: PostersPage,
});

function PostersPage() {
  return (
    <div className="px-5 py-10 md:px-10 md:py-16">
      <header className="grid gap-6 border-b border-cream/10 pb-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="arch font-mono text-[9px] text-oxblood">Printed matter</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,10vw,6rem)] uppercase leading-[0.85] text-cream">
            The poster wall
          </h1>
        </div>
        <p className="font-body text-sm leading-relaxed text-cream/60 md:col-span-4 md:col-start-9">
          One sheet per listening night. Pulled by hand on the back-room press, numbered in pencil,
          and hung in the shop until the next one arrives.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
        {POSTERS.map((poster, index) => (
          <PosterCard
            key={poster.id}
            poster={poster}
            className={index % 3 === 1 ? "mx-auto w-[86%] sm:w-full sm:pt-6" : "mx-auto w-[92%] sm:w-full"}
          />
        ))}
      </div>

      <div className="mt-16 border-t border-cream/10 pt-6 md:flex md:items-baseline md:justify-between">
        <p className="arch font-mono text-[9px] text-warmgrey">
          Ninety sheets in the drawer · sixty-eight still unframed
        </p>
        <p className="arch mt-3 font-mono text-[9px] text-warmgrey/70 md:mt-0">
          Enquiries by post or over the counter
        </p>
      </div>
    </div>
  );
}