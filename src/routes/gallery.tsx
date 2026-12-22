import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { EstimateContact } from "@/components/home/Closing";
import heroImage from "@/assets/portfolio/living-buddha-mural-tv-unit.webp";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "Interior Design Projects in Vizag — Completed Work | MNS Interiors";
const description =
  "Completed kitchens, living rooms, bedrooms, wardrobes, pooja units and commercial interiors by MNS Interiors in Visakhapatnam, plus clearly marked 3D concepts.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    ...pageHead({ path: "/gallery", title, description }),
    scripts: [breadcrumbLd([{ name: "Projects", path: "/gallery" }])],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Interiors we’ve designed and delivered"
        desc="Filter by room or space, open any project full screen and send it to us on WhatsApp. Completed work is photographed after handover; 3D concepts are always marked."
        image={heroImage}
        imagePosition="50% 55%"
      />
      <Portfolio />
      <EstimateContact />
    </>
  );
}
