import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Room3D } from "./Room3D";

const steps = ["2D plan", "3D model", "Final design", "Factory & install"];

/** A living room built in real 3D that visitors can turn — how every MNS home starts. */
export function Studio3D() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <p className="font-label flex items-center gap-3 text-[0.6rem] font-medium tracking-[0.3em] text-ink/60 uppercase">
            <span aria-hidden className="h-px w-8 bg-primary" />
            3D design studio
          </p>
          <h2 className="mt-4 font-sans text-[2rem] leading-[1.08] font-light tracking-[-0.02em] text-[#1F1915] sm:text-[2.5rem]">
            Turn the room before we build it<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-ink/60">
            Every MNS home is modelled in 3D first — ceiling, TV unit, storage and furniture — so you can see it from every
            side and change it before a single panel is cut. Drag the room to turn it.
          </p>
          <ol className="font-label mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.56rem] font-medium tracking-[0.2em] text-ink/55 uppercase">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
                {s}
                {i < steps.length - 1 && <span aria-hidden className="text-ink/25">/</span>}
              </li>
            ))}
          </ol>
          <Link
            to="/design-concepts"
            className="font-label group mt-7 inline-flex items-center gap-2 border-b border-ink/80 pb-1 text-[0.64rem] font-semibold tracking-[0.22em] text-ink uppercase transition-colors hover:border-primary hover:text-primary"
          >
            See all 3D designs
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="-mx-4 sm:mx-0 lg:col-span-8">
          <Room3D delay={300} />
        </div>
      </div>
    </section>
  );
}
