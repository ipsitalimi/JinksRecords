import { useRef } from "react";
import { POSTERS } from "@/lib/catalogue";
import PosterCard from "@/components/site/PosterCard";

export default function PosterWall() {
  const railRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, left: 0 });

  const onPointerDown = (event) => {
    const rail = railRef.current;
    if (!rail) return;
    drag.current = { down: true, startX: event.clientX, left: rail.scrollLeft };
  };

  const onPointerMove = (event) => {
    const rail = railRef.current;
    if (!rail || !drag.current.down) return;
    rail.scrollLeft = drag.current.left - (event.clientX - drag.current.startX);
  };

  const endDrag = () => {
    drag.current.down = false;
  };

  return (
    <section id="posters" className="border-y border-cream/10 bg-char/60 py-16 md:py-24">
      <div className="flex items-end justify-between gap-6 px-5 md:px-10">
        <div className="flex items-baseline gap-3">
          <span className="arch font-mono text-[9px] text-oxblood">03</span>
          <h2 className="font-heading text-2xl leading-none text-cream md:text-4xl">
            The poster wall
          </h2>
        </div>
        <p className="arch hidden font-mono text-[9px] text-warmgrey md:block">
          Drag the rail · six of ninety
        </p>
      </div>

      <p className="mt-5 max-w-md px-5 font-body text-sm leading-relaxed text-cream/60 md:px-10">
        Screen-printed in the back room for every listening night since 1986. One ink, one sheet,
        one run — then the screens are washed out.
      </p>

      <div
        ref={railRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="no-scrollbar mt-10 flex cursor-grab gap-5 overflow-x-auto px-5 pb-4 active:cursor-grabbing md:gap-8 md:px-10"
      >
        {POSTERS.map((poster) => (
          <PosterCard
            key={poster.id}
            poster={poster}
            className="w-[74vw] max-w-[330px] shrink-0 md:w-[310px]"
          />
        ))}
        <div className="w-2 shrink-0 md:w-6" aria-hidden />
      </div>
    </section>
  );
}