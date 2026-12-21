import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home/HomeHero";
import { IntroLoader, useFirstVisit } from "@/components/home/IntroLoader";
import { WorkAlbums } from "@/components/home/WorkAlbums";
import { FoundersDuo } from "@/components/home/FoundersDuo";
import { PhilosophyLine } from "@/components/home/PhilosophyLine";
import { Studio3D } from "@/components/home/Studio3D";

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
  // Same short structure as the reference site: hero (sketch → 3D design) →
  // the turnable 3D room → the two founders → work albums → philosophy. Films, reviews,
  // services, FAQ and the rest live on About, Work, Contact and room pages.
  const firstVisit = useFirstVisit();
  return (
    <>
      <IntroLoader active={firstVisit} />
      <HomeHero introDelay={firstVisit ? 2300 : 350} />
      <Studio3D />
      <FoundersDuo />
      <WorkAlbums />
      <PhilosophyLine />
    </>
  );
}
