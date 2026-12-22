import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Featured } from "@/lib/home-data";
import { InView, Kicker, LineReveal, MaskImage } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

function Card({
  p,
  aspect,
  className,
  sizes,
  delay = 0,
}: {
  p: Featured;
  aspect: string;
  className?: string;
  sizes: string;
  delay?: number;
}) {
  return (
    <Link to={p.to} className={cn("group zoom-hover block focus-visible:outline-none", className)}>
      <MaskImage
        src={p.image}
        alt={`${p.title} — completed by MNS Interiors`}
        sizes={sizes}
        className={cn("rounded-[2px] bg-taupe/30", aspect)}
        delay={delay}
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            {p.space}
            {p.location ? ` · ${p.location}` : ""}
          </p>
          <h3 className="mt-1.5 text-[1.45rem] leading-tight transition-colors group-hover:text-primary sm:text-[1.6rem]">
            {p.title}
          </h3>
        </div>
        <span className="mt-1 inline-flex shrink-0 items-center rounded-full border border-ink/15 px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.08em] text-ink/70 uppercase">
          Completed
        </span>
      </div>
    </Link>
  );
}

/** Magazine-style spread of real, finished projects. */
export function FeaturedProjects() {
  const [a, b, c, d, e, f] = featuredProjects as [
    Featured,
    Featured,
    Featured,
    Featured,
    Featured,
    Featured,
  ];
  return (
    <section id="projects" className="pad-y scroll-mt-20 bg-paper">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Selected work</Kicker>
            <LineReveal
              lines={["Finished homes,", "photographed as handed over."]}
              className="mt-5 text-h2"
            />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
              Every photograph in this section is a real MNS home or business, taken after handover.
              Design concepts are shown separately and always marked as 3D designs.
            </p>
            <Link
              to="/gallery"
              className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.9rem] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              View all projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </InView>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-14 sm:gap-x-6 lg:mt-20 lg:gap-y-24">
          <Card
            p={a}
            aspect="aspect-[3/4]"
            className="col-span-12 sm:col-span-6 lg:col-span-5"
            sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw"
          />
          <Card
            p={b}
            aspect="aspect-[4/3]"
            className="col-span-11 col-start-2 sm:col-span-6 sm:col-start-auto sm:mt-28 lg:col-span-6 lg:col-start-7 lg:mt-40"
            sizes="(min-width:1024px) 48vw, (min-width:640px) 50vw, 92vw"
            delay={120}
          />
          <Card
            p={c}
            aspect="aspect-[16/10]"
            className="col-span-12 lg:col-span-7"
            sizes="(min-width:1024px) 56vw, 100vw"
          />
          <Card
            p={d}
            aspect="aspect-[4/5]"
            className="col-span-10 sm:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-32"
            sizes="(min-width:1024px) 32vw, (min-width:640px) 50vw, 84vw"
            delay={120}
          />
          <Card
            p={e}
            aspect="aspect-[4/5]"
            className="col-span-10 col-start-3 sm:col-span-5 sm:col-start-auto lg:col-span-3 lg:col-start-2"
            sizes="(min-width:1024px) 24vw, (min-width:640px) 42vw, 84vw"
          />
          <Card
            p={f}
            aspect="aspect-[16/9]"
            className="col-span-12 sm:col-span-7 sm:mt-20 lg:col-span-7 lg:col-start-6 lg:mt-28"
            sizes="(min-width:1024px) 56vw, (min-width:640px) 58vw, 100vw"
            delay={120}
          />
        </div>
      </div>
    </section>
  );
}
