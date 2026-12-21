import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home/HomeHero";
import { IntroLoader, useFirstVisit } from "@/components/home/IntroLoader";
import { WorkAlbums } from "@/components/home/WorkAlbums";
import { FoundersDuo } from "@/components/home/FoundersDuo";
import { PhilosophyBand } from "@/components/home/PhilosophyBand";
import { StudioFilms } from "@/components/sections/StudioFilms";
import { Testimonials } from "@/components/sections/Testimonials";

const title = "MNS Interiors — Interior Designers in Visakhapatnam (Vizag)";
const description =
  "Full home interiors, modular kitchens, wardrobes, TV units and false ceilings in Visakhapatnam — consultation, designing and execution under one roof.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  // Short, ROAR-style home: hero → work albums → founders → films → reviews
  // → philosophy. The longer reference sections (services, process, clients,
  // memberships, FAQ, founder spotlight) live on About, Contact and the
  // category pages so this page stays quick to scan.
  const firstVisit = useFirstVisit();
  return (
    <>
      <IntroLoader active={firstVisit} />
      <HomeHero introDelay={firstVisit ? 2300 : 350} />
      <WorkAlbums />
      <FoundersDuo />
      <StudioFilms />
      <Testimonials />
      <PhilosophyBand />
    </>
  );
}
