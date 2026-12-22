import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { services } from "@/lib/services-data";
import { serviceGroups } from "@/lib/service-groups";
import { InView, Kicker } from "@/components/motion/in-view";
import { EstimateContact } from "@/components/home/Closing";
import { pageHead, breadcrumbLd } from "@/lib/seo";
import heroImage from "@/assets/portfolio/kitchen-modular-3.webp";
import { srcSetOf } from "@/lib/img";

const title = "Interior Design Services in Visakhapatnam | MNS Interiors";
const description =
  "All 24 MNS Interiors services in Vizag — 2D & 3D design, modular kitchens, wardrobes, ceilings, electrical, plumbing, flooring, wallpapers and more.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageHead({ path: "/services", title, description }),
    scripts: [breadcrumbLd([{ name: "Services", path: "/services" }])],
  }),
  component: ServicesPage,
});

const bySlug = new Map(services.map((s) => [s.slug, s]));

function ServicesPage() {
  let n = 0;
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="24 services, one accountable team"
        desc="From the first drawing to the last curtain rod — design, joinery, civil work and finishes, all handled by MNS Interiors in Visakhapatnam."
        image={heroImage}
        imagePosition="50% 60%"
      />

      {serviceGroups.map((g) => (
        <section key={g.id} className="container-x pt-16 lg:pt-24" aria-labelledby={`grp-${g.id}`}>
          <div className="flex items-end justify-between gap-6 border-b border-ink/10 pb-5">
            <div>
              <Kicker>{g.label}</Kicker>
              <h2 id={`grp-${g.id}`} className="mt-3 text-[2.2rem] leading-tight sm:text-[2.8rem]">
                {g.label}
              </h2>
            </div>
          </div>
          <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {g.slugs.map((slug, i) => {
              const s = bySlug.get(slug);
              if (!s) return null;
              n += 1;
              return (
                <InView as="li" key={slug} className="fade-up" delay={(i % 4) * 70}>
                  <Link to="/services/$slug" params={{ slug }} className="group zoom-hover block">
                    <div className="aspect-[4/5] overflow-hidden rounded-[2px] bg-taupe/30">
                      <img
                        src={s.heroImage}
                        srcSet={srcSetOf(s.heroImage)}
                        sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                        alt={`${s.title} by MNS Interiors`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-4 text-[0.72rem] font-bold text-ink/65 tabular-nums">
                      {String(n).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 flex items-start justify-between gap-3 text-[1.5rem] leading-tight transition-colors group-hover:text-primary">
                      {s.title}
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-ink/30 group-hover:text-primary"
                        aria-hidden
                      />
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.9rem] leading-relaxed text-muted-foreground">
                      {s.shortDesc}
                    </p>
                  </Link>
                </InView>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="mt-24">
        <EstimateContact />
      </div>
    </>
  );
}
