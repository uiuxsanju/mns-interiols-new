import { createFileRoute } from "@tanstack/react-router";
import { CinematicHero } from "@/components/home/CinematicHero";
import { Achievements } from "@/components/home/Achievements";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Studio3D } from "@/components/home/Studio3D";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Factory } from "@/components/home/Factory";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { WalkthroughFilms } from "@/components/home/WalkthroughFilms";
import { Team } from "@/components/home/Team";
import { Voices } from "@/components/home/Voices";
import { EstimateContact, FaqSection, MembershipsBand } from "@/components/home/Closing";
import { faqs } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";

const title = "MNS Interiors — Interior Designers in Visakhapatnam (Vizag)";
const description =
  "Full home interiors, modular kitchens, wardrobes, TV units and false ceilings in Visakhapatnam — 3D design, our own factory and installation under one roof.";

const faqLd = {
  type: "application/ld+json",
  children: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }),
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({ path: "/", title, description }),
    scripts: [faqLd],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <CinematicHero />
      <Achievements />
      <FeaturedProjects />
      <Studio3D />
      <ServicesShowcase />
      <BeforeAfter />
      <Factory />
      <ProcessSteps />
      <WalkthroughFilms />
      <Team />
      <Voices />
      <MembershipsBand />
      <FaqSection />
      <EstimateContact />
    </>
  );
}
