import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Achievements } from "@/components/home/Achievements";
import { Team } from "@/components/home/Team";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Factory } from "@/components/home/Factory";
import { ClientList } from "@/components/home/ClientList";
import { WalkthroughFilms } from "@/components/home/WalkthroughFilms";
import { Voices } from "@/components/home/Voices";
import { EstimateContact, MembershipsBand } from "@/components/home/Closing";
import { InView, Kicker, MaskImage } from "@/components/motion/in-view";
import { images } from "@/lib/site-data";
import kitchenCove from "@/assets/portfolio/kitchen-cove-lighting.webp";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "About MNS Interiors — Interior Designers in Visakhapatnam";
const description =
  "Visakhapatnam interior design and execution studio led by E. Venkata Sunil and T.M.S. Manohar — consultation, 3D design and execution under one roof.";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({ path: "/about", title, description }),
    scripts: [breadcrumbLd([{ name: "About Us", path: "/about" }])],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A design studio with its own factory"
        desc="We kept manufacturing in-house so quality, price and timelines stay in one pair of hands — ours."
        image={kitchenCove}
      />

      <section className="pad-y bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Kicker>Who we are</Kicker>
            <h2 className="mt-5 text-h2">Consultation, design and execution — under one roof.</h2>
            <InView className="fade-up mt-6 space-y-4 text-[1rem] leading-relaxed text-muted-foreground">
              <p>
                MNS Interiors is led by <span className="text-ink">E. Venkata Sunil</span> (Founder
                &amp; Principal Designer) and <span className="text-ink">T.M.S. Manohar</span>{" "}
                (Co-Founder &amp; Managing Partner), based in Visakhapatnam. Every project moves
                through the same seven stages — site visit, design brief, 2D &amp; 3D visualisation,
                finalised design, manufacturing, installation and handover — with one team
                accountable end to end.
              </p>
              <p>
                From modular kitchens and wardrobes to electrical, plumbing, false ceilings and full
                interior fit-outs, we&apos;ve delivered residential, restaurant, healthcare and
                corporate interiors across Visakhapatnam and North Andhra Pradesh.
              </p>
              <p className="text-ink">
                Three commitments we put in writing: fixed itemised pricing before booking, a
                contractual handover date, and a ten-year warranty with a stocked spares programme.
              </p>
            </InView>
          </div>
          <MaskImage
            src={images.living}
            alt="Finished living room by MNS Interiors"
            className="aspect-[4/5] rounded-[2px] bg-taupe/30 lg:col-span-5 lg:col-start-8"
          />
        </div>
      </section>

      <Achievements />
      <Team />
      <ProcessSteps />
      <Factory />
      <ClientList />
      <WalkthroughFilms />
      <Voices />
      <MembershipsBand />
      <EstimateContact />
    </>
  );
}
