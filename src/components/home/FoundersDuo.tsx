import { Reveal } from "@/components/site/Reveal";
import venkataSunilPhoto from "@/assets/founders/venkata-sunil.webp";
import manoharPhoto from "@/assets/founders/manohar.webp";

// Same founder details as the About page — nothing new invented here.
const sunil = {
  name: "Venkata Sunil E.",
  role: "Founder & Principal Designer",
  meta: "Diploma & B.Tech Civil",
  desc: "Passionate about creating spaces that are functional, elegant and truly personal.",
  photo: venkataSunilPhoto,
};
const manohar = {
  name: "Mr. Manohar T M S",
  role: "Co-Founder & Managing Partner",
  meta: "MBA",
  desc: "Ensuring every project is delivered with quality, care and a focus on customer satisfaction.",
  photo: manoharPhoto,
};

function Bio({ p, align }: { p: typeof sunil; align: "left" | "right" }) {
  return (
    <div className={`text-center ${align === "right" ? "lg:text-right" : "lg:text-left"}`}>
      <h3 className="font-quote text-[1.9rem] leading-tight whitespace-nowrap text-ink lg:text-[1.55rem] xl:text-[1.8rem]">{p.name}</h3>
      <p className="font-label mt-2 text-[0.6rem] font-semibold tracking-[0.22em] text-primary uppercase">{p.role}</p>
      <p className="mt-1 text-[0.78rem] text-ink/50">{p.meta}</p>
      <p className="mx-auto mt-4 max-w-xs text-[0.9rem] leading-relaxed text-ink/70 lg:mx-0 lg:max-w-none">{p.desc}</p>
    </div>
  );
}

function Photo({ p, tilt }: { p: typeof sunil; tilt: string }) {
  return (
    <div
      className={`mx-auto w-52 overflow-hidden rounded-[26px] border-[6px] border-white bg-[#EFE9E1] shadow-[0_26px_50px_-30px_rgba(44,37,33,0.6)] transition-transform duration-500 hover:rotate-0 sm:w-60 lg:w-full ${tilt}`}
    >
      <img
        src={p.photo}
        alt={`${p.name}, ${p.role} at MNS Interiors`}
        loading="lazy"
        className="aspect-[4/5] w-full object-cover object-[50%_20%]"
      />
    </div>
  );
}

/** "Design meets delivery" — both founders side by side, ROAR-style tilted portraits. */
export function FoundersDuo() {
  return (
    <section id="founders" className="relative scroll-mt-16 overflow-hidden bg-white pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pb-24">
      <div className="relative container-x">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.1fr)_minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-8">
          <Reveal className="order-1 text-center lg:order-3 lg:self-start">
            <p className="font-label text-[0.6rem] font-semibold tracking-[0.3em] text-ink/70 uppercase">
              The people behind MNS
            </p>
            <h2 className="mt-3 font-sans text-[2.1rem] leading-[1.05] font-light tracking-[-0.02em] text-primary sm:text-[2.5rem]">
              Design meets
              <br />
              delivery.
            </h2>
          </Reveal>

          <Reveal className="order-2 lg:order-2" delay={80}>
            <Photo p={sunil} tilt="-rotate-3" />
          </Reveal>
          <Reveal className="order-3 lg:order-1" delay={120}>
            <Bio p={sunil} align="left" />
          </Reveal>

          <Reveal className="order-4 mt-6 lg:order-4 lg:mt-0" delay={160}>
            <Photo p={manohar} tilt="rotate-3" />
          </Reveal>
          <Reveal className="order-5 lg:order-5" delay={200}>
            <Bio p={manohar} align="left" />
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-14 max-w-3xl text-center sm:mt-16">
          <p className="font-quote text-[1.45rem] leading-snug text-ink/80 sm:text-[1.75rem]">
            <span className="align-top text-[2.2rem] leading-none text-primary/50">“</span> Interiors made for how your family actually lives —
            designed in 3D, built by our own team, handed over ready to live in.{" "}
            <span className="align-top text-[2.2rem] leading-none text-primary/50">”</span>
          </p>
          <p className="font-label mt-4 text-[0.6rem] font-semibold tracking-[0.3em] text-ink/45 uppercase">
            MNS Interiors · Make Nice Space
          </p>
        </Reveal>
      </div>
    </section>
  );
}
