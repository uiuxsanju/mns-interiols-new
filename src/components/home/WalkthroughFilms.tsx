import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { studioFilms } from "@/lib/studio-films";
import { Kicker, LineReveal, InView } from "@/components/motion/in-view";
import { cn } from "@/lib/utils";

/** Short walkthrough films of completed homes. Nothing loads until a film is chosen. */
export function WalkthroughFilms() {
  const [playing, setPlaying] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});

  const play = (id: string) => {
    if (playing && refs.current[playing]) refs.current[playing]!.pause();
    setPlaying(id);
    requestAnimationFrame(() => void refs.current[id]?.play().catch(() => undefined));
  };

  return (
    <section id="films" className="pad-y scroll-mt-16 overflow-x-clip bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Project walkthroughs</Kicker>
            <LineReveal
              lines={["Walk through", "homes we’ve finished."]}
              className="mt-5 text-h2"
            />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted-foreground">
              Short films shot on site in recently completed MNS homes in Visakhapatnam — kitchens,
              pooja units, wardrobes and the final handover.
            </p>
          </InView>
        </div>

        <ul className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible">
          {studioFilms.map((f, i) => (
            <InView
              as="li"
              key={f.id}
              delay={i * 80}
              className="fade-up w-[62vw] max-w-[16rem] shrink-0 snap-start sm:w-[40vw] lg:w-auto lg:max-w-none"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-[4px] bg-ink">
                {playing === f.id ? (
                  <video
                    ref={(el) => void (refs.current[f.id] = el)}
                    src={f.video}
                    poster={f.poster}
                    controls
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => play(f.id)}
                    className="group absolute inset-0"
                    aria-label={`Play film: ${f.title}`}
                  >
                    <img
                      src={f.poster}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
                    <span className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink transition-transform group-hover:scale-105">
                      <Play className="ml-0.5 h-4 w-4" aria-hidden />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4 text-left">
                      <span className="block text-[0.66rem] font-semibold tracking-[0.14em] text-white/70 uppercase">
                        {f.room}
                      </span>
                      <span className="mt-1 block font-display text-[1.15rem] leading-snug text-white">
                        {f.title}
                      </span>
                    </span>
                  </button>
                )}
              </div>
              <p
                className={cn(
                  "mt-3 text-[0.85rem] text-muted-foreground",
                  playing === f.id ? "block" : "hidden",
                )}
              >
                {f.title}
              </p>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
