import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Categories } from "@/components/sections/Categories";
import buddhaLiving from "@/assets/portfolio/living-buddha-mural-tv-unit.webp";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "Interior Design Gallery — Real Vizag Projects | MNS Interiors";
const description =
  "Real photos of kitchens, living rooms, bedrooms and wardrobes MNS Interiors has completed across Visakhapatnam, plus tagged 3D design concepts.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    ...pageHead({ path: "/gallery", title, description }),
    scripts: [breadcrumbLd([{ name: "Work", path: "/gallery" }])],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Design Gallery"
        title="Inspiration from homes we've delivered"
        desc="Filter by room, open any photo full screen and save the direction you like for your consultation. A few 3D design concepts are mixed in, clearly tagged."
        image={buddhaLiving}
        imagePosition="50% 55%"
      />
      <Gallery heading={false} />
      <Categories />
      <CtaBanner />
    </>
  );
}
