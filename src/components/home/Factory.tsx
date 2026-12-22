import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { factoryPoints } from "@/lib/home-data";
import { InView, Kicker, LineReveal } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

const FILM = "/videos/studio-films/studio-site-laminate-install.mp4";
const POSTER = "/videos/studio-films/posters/studio-site-laminate-install.jpg";

/** Our own manufacturing — told in the studio's own words, with real site footage. */
export function Factory() {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => void video.current?.play().catch(() => undefined));
  };

  return (
    <section id="factory" className="pad-y scroll-mt-16 bg-walnut text-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Kicker light>Our own manufacturing factory</Kicker>
          <LineReveal
            lines={["A design studio", "with its own factory."]}
            className="mt-5 text-h2 text-white [&_*]:text-white"
          />
          <InView
            as="p"
            className="fade-up mt-6 max-w-xl text-[1.02rem] leading-relaxed text-white/75"
          >
            We kept manufacturing in-house so quality, price and timelines stay in one pair of hands
            — ours. What you approve in 3D is what our factory builds and our own crews install.
          </InView>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-white/10 sm:grid-cols-2">
            {factoryPoints.map((p, i) => (
              <InView key={p.title} className="fade-up bg-walnut p-6 sm:p-7" delay={i * 90}>
                <dt className="flex items-baseline gap-3 font-display text-[1.45rem] text-white">
                  <span className="text-[0.75rem] font-sans font-bold text-[#E2B48F] tabular-nums">
                    0{i + 1}
                  </span>
                  {p.title}
                </dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed text-white/70">{p.text}</dd>
              </InView>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[20rem] overflow-hidden rounded-[6px] bg-black/30 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] lg:mt-6">
            {playing ? (
              <video
                ref={video}
                src={FILM}
                poster={POSTER}
                controls
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={play}
                className="group absolute inset-0"
                aria-label="Play: laminate installation on site"
              >
                <img
                  src={POSTER}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6" aria-hidden />
                </span>
              </button>
            )}
          </div>
          <p
            className={cn(
              "mx-auto mt-4 max-w-[20rem] text-[0.85rem] leading-relaxed text-white/60",
            )}
          >
            On site: laminate installation, from our project films.
          </p>
        </div>
      </div>
    </section>
  );
}
