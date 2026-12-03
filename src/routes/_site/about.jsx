import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { IMAGES, SHOP_EMAIL } from "@/lib/catalogue";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About — Jinks Records" },
      {
        name: "description",
        content:
          "Jinks Records is a record shop and music archive in Düsseldorf: records, printed matter and music history worth keeping.",
      },
    ],
  }),
  component: AboutPage,
});

const AUDIENCES = [
  { title: "Collectors", line: "Pressings that finally sound right, graded honestly — ask and we will talk for an hour." },
  { title: "First records", line: "Six shelves marked as good places to start. Played for you before you decide." },
  { title: "Underground", line: "Small presses, private labels and the records that never made it out of the city." },
  { title: "Paper", line: "Posters, flyers and handbills kept flat in the drawer behind the counter." },
];

function AboutPage() {
  return (
    <div className="px-5 py-10 md:px-10 md:py-16">
      <header className="border-b border-cream/10 pb-10">
        <p className="arch font-mono text-[9px] text-oxblood">The shop notes</p>
        <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2rem,5.4vw,4rem)] leading-[1.05] text-cream">
          Not everything worth listening to was made to be streamed.
        </h1>
        <p className="mt-6 max-w-lg font-body text-sm leading-relaxed text-cream/60">
          Jinks is a collection of records, printed matter and music history worth keeping. It lives
          in Düsseldorf, in a room with bad lighting and very good speakers.
        </p>
      </header>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <div className="space-y-5 font-body text-[15px] leading-[1.75] text-cream/70">
            <p>
              We started with a crate in a shared flat and a rule that has not changed: play it before
              you price it. A record that sounds wrong is worth nothing, however clean the sleeve. A
              record that sounds right is worth whatever the next person will pay to hear it again.
            </p>
            <p>
              The archive is filed by era rather than by genre charts, because the way a record feels
              is rarely the way it was marketed. Classic rock sits next to progressive; the heavy
              drawer sits next to the underground one, and they argue.
            </p>
            <p>
              Everything here is a concept in progress — the shelves are being filled, the drawers
              relabelled, the posters printed one night at a time. What is finished is the listening.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {AUDIENCES.map((item) => (
              <div key={item.title} className="border-t border-cream/10 pt-4">
                <p className="font-heading text-lg text-cream">{item.title}</p>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/55">{item.line}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-cream/10">
            <Image
              src={IMAGES.shop}
              alt="Crates of records and old amplifiers inside the shop"
              className="h-full w-full"
              fittingType="fill"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <p className="arch mt-3 font-mono text-[8px] text-warmgrey">
            The back room · Düsseldorf
          </p>
        </div>
      </div>

      <section id="shipping" className="mt-16 border-t border-cream/10 pt-10 md:mt-24">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="arch font-mono text-[9px] text-oxblood">Shipping and returns</p>
            <h2 className="mt-3 font-heading text-2xl text-cream md:text-3xl">Small print</h2>
          </div>
          <div className="space-y-4 font-body text-sm leading-relaxed text-cream/60 md:col-span-7 md:col-start-6">
            <p>
              Records are packed outside the sleeve in a stiff mailer with corner protection. Orders
              leave on the next working day, and every parcel carries tracking.
            </p>
            <p>
              Condition notes are written by hand. If a record does not match its card when it
              arrives, send it back within fourteen days and we refund the record and the postage.
            </p>
            <p>
              Holds stay on the shelf for seven days. After that the record goes back into the crate
              and someone else gets a chance at it.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 border-t border-cream/10 pt-10">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="arch font-mono text-[9px] text-oxblood">Contact</p>
            <h2 className="mt-3 font-heading text-2xl text-cream md:text-3xl">Write to the shop</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <a
              href={`mailto:${SHOP_EMAIL}`}
              className="font-heading text-xl text-cream underline decoration-oxblood decoration-2 underline-offset-8 hover:text-oxblood md:text-2xl"
            >
              {SHOP_EMAIL}
            </a>
            <p className="mt-4 font-body text-sm leading-relaxed text-cream/55">
              Selling a collection, hunting a pressing, or just want the next poster — this is the
              address. Düsseldorf, Germany.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}