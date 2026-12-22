import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { EstimateContact } from "@/components/home/Closing";
import { renderImages } from "@/lib/render-images";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "3D Design Concepts — Interior Visualisations | MNS Interiors";
const description =
  "Photoreal 3D design concepts from MNS Interiors' client presentations — living rooms, bedrooms, kitchens and more, visualised before construction begins.";

export const Route = createFileRoute("/design-concepts")({
  head: () => ({
    ...pageHead({ path: "/design-concepts", title, description }),
    scripts: [breadcrumbLd([{ name: "3D Designs", path: "/design-concepts" }])],
  }),
  component: DesignConceptsPage,
});

function DesignConceptsPage() {
  return (
    <>
      <PageHero
        eyebrow="3D design concepts"
        title="See it before we build it"
        desc="Photoreal 3D renders from MNS Interiors client presentations — not photos of finished work, but the visualisation each client approved before work began."
        image={renderImages[2]!.src}
      />
      <Portfolio scope="concepts" />
      <EstimateContact />
    </>
  );
}
