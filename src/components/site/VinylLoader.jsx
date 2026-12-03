import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";

const LOADER_VINYL =
  "https://base44.app/api/apps/6b119659208fb89e00a84840/files/mp/public/6b119659208fb89e00a84840/797c7a6578ab87438496c748d7020320_jinks-vinyl-loader.jpg";

export default function VinylLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("jinks:loader-seen") === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      setVisible(false);
      return;
    }
    try {
      window.sessionStorage.setItem("jinks:loader-seen", "1");
    } catch {
      /* ignore */
    }
    const fade = window.setTimeout(() => setLeaving(true), 1600);
    const hide = window.setTimeout(() => setVisible(false), 2150);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hide);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden={leaving}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-[0.22]" />
      <div className="pointer-events-none absolute inset-0 dust-overlay opacity-20" />

      <div className="relative w-[78vw] max-w-[470px]">
        <div className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle_at_50%_40%,hsl(var(--tobacco)/0.7),transparent_64%)] blur-2xl" />
        <div className="vinyl-spin relative aspect-square w-full overflow-hidden rounded-full shadow-[0_30px_90px_rgba(0,0,0,0.85)] ring-1 ring-cream/10">
          <div className="absolute inset-0 scale-[1.18]">
            <Image
              src={LOADER_VINYL}
              alt="A Jinks vinyl record turning on a turntable"
              className="h-full w-full object-cover [mask-image:radial-gradient(circle_at_center,black_80%,transparent_97%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_80%,transparent_97%)]"
              fittingType="fill"
            />
          </div>
        </div>
      </div>

      <div className="relative mt-10 text-center">
        <p className="arch font-mono text-[10px] text-cream/70">Jinks Records</p>
        <p className="arch mt-2 font-mono text-[9px] text-warmgrey">Independent music archive</p>
      </div>
    </div>
  );
}