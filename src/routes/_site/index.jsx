import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import FeaturedRecords from "@/components/home/FeaturedRecords";
import PosterWall from "@/components/home/PosterWall";
import ArchiveIndex from "@/components/home/ArchiveIndex";
import AboutBlock from "@/components/home/AboutBlock";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Jinks Records — Independent music archive" },
      {
        name: "description",
        content:
          "An independent record shop and music archive in Düsseldorf. Rock, post-punk, progressive and underground records, posters and printed matter.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <FeaturedRecords />
      <PosterWall />
      <ArchiveIndex />
      <AboutBlock />
    </>
  );
}