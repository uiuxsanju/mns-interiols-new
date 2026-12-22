import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import livingRoomTv from "@/assets/portfolio/living-room-tv.webp";
import { EstimateForm } from "@/components/site/EstimateForm";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const title = "Free Interior Estimate in Vizag | MNS Interiors";
const description =
  "Share your home details on WhatsApp and get a free interior estimate from MNS Interiors, Visakhapatnam.";

export const Route = createFileRoute("/estimate")({
  head: () => ({
    ...pageHead({ path: "/estimate", title, description }),
    scripts: [breadcrumbLd([{ name: "Free Estimate", path: "/estimate" }])],
  }),
  component: EstimatePage,
});

const promises = [
  "An itemised quote, room by room, within 24 hours",
  "Pricing from a single published rate card",
  "A designer call to refine scope before you commit",
  "No booking amount required to receive the estimate",
];

function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Free Estimate"
        title="Know what your interiors will cost"
        desc="Answer seven quick questions. A consultant prepares your itemised estimate and walks you through it."
        image={livingRoomTv}
        imagePosition="50% 50%"
      />

      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-h2">What you get</h2>
            <ul className="mt-8 space-y-4">
              {promises.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/85">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[4px] border border-border bg-card p-7 shadow-[0_30px_60px_-45px_rgba(34,33,31,0.5)] lg:p-9">
            <EstimateForm />
          </div>
        </div>
      </section>

      <ProcessSteps />
    </>
  );
}
