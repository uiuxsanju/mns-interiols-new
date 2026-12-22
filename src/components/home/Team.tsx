import { founders } from "@/lib/home-data";
import { InView, Kicker, LineReveal, MaskImage } from "@/components/motion/in-view";

/** The founders, presented editorially. Portraits are shown as photographed. */
export function Team() {
  const [sunil, manohar] = founders as [(typeof founders)[number], (typeof founders)[number]];
  return (
    <section id="team" className="pad-y scroll-mt-16 bg-sand">
      <div className="container-x">
        <Kicker>Founders &amp; team</Kicker>
        <LineReveal lines={["The people", "behind every room."]} className="mt-5 text-h2" />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-16">
          <MaskImage
            src={sunil.photo}
            alt={`${sunil.name}, ${sunil.role} at MNS Interiors`}
            width={sunil.w}
            height={sunil.h}
            sizes="(min-width:1024px) 40vw, 100vw"
            className="aspect-[4/5] rounded-[2px] bg-taupe/40 lg:col-span-5"
            imgClassName="object-[50%_18%]"
          />
          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7 lg:pb-8">
            <InView className="fade-up">
              <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[#8F4421] uppercase">
                {sunil.role}
              </p>
              <h3 className="mt-2 text-[2.4rem] leading-none sm:text-[3rem]">{sunil.name}</h3>
              <p className="mt-2 text-[0.88rem] text-muted-foreground">{sunil.meta}</p>
              <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink/80">
                {sunil.bio}
              </p>
            </InView>

            <InView
              as="blockquote"
              className="fade-up mt-12 border-l-2 border-primary pl-6"
              delay={120}
            >
              <p className="font-display text-[1.6rem] leading-snug text-ink sm:text-[1.9rem]">
                “Interiors made for how your family actually lives — designed in 3D, built by our
                own team, handed over ready to live in.”
              </p>
              <footer className="mt-3 text-[0.8rem] font-semibold text-muted-foreground">
                MNS Interiors · Make Nice Space
              </footer>
            </InView>
          </div>

          <div className="grid gap-8 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-end lg:col-span-7 lg:col-start-6 lg:mt-4">
            <MaskImage
              src={manohar.photo}
              alt={`${manohar.name}, ${manohar.role} at MNS Interiors`}
              width={manohar.w}
              height={manohar.h}
              sizes="(min-width:640px) 15rem, 70vw"
              className="aspect-square w-[70%] rounded-[2px] bg-taupe/40 sm:w-full"
              imgClassName="object-[50%_25%]"
            />
            <InView className="fade-up">
              <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-[#8F4421] uppercase">
                {manohar.role}
              </p>
              <h3 className="mt-2 text-[2rem] leading-none sm:text-[2.4rem]">{manohar.name}</h3>
              <p className="mt-2 text-[0.88rem] text-muted-foreground">{manohar.meta}</p>
              <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ink/80">
                {manohar.bio}
              </p>
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
