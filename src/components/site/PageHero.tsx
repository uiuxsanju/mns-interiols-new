import { Kicker, LineReveal, MaskImage } from "@/components/motion/in-view";

/**
 * Inner-page opening: an editorial headline with its summary beside it,
 * then one wide photograph revealed beneath.
 */
export function PageHero({
  eyebrow,
  title,
  desc,
  image,
  imagePosition = "center",
}: {
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  /** CSS object-position for the cover photo, e.g. "50% 35%". */
  imagePosition?: string | undefined;
}) {
  return (
    <section className="relative isolate bg-paper">
      <div className="container-x pt-10 pb-8 sm:pt-14 lg:pt-20 lg:pb-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker>{eyebrow}</Kicker>
            <LineReveal
              as="h1"
              lines={[title]}
              className="mt-5 text-[clamp(2.5rem,1.6rem+3.8vw,5rem)] leading-[1.02] text-balance"
            />
          </div>
          <p className="rise-in max-w-md text-[0.98rem] leading-relaxed text-muted-foreground lg:col-span-4 lg:pb-3">
            {desc}
          </p>
        </div>
      </div>
      <div className="container-x">
        <MaskImage
          src={image}
          alt={title}
          width={1600}
          height={1000}
          eager
          className="aspect-[4/3] rounded-[2px] bg-taupe/30 sm:aspect-[16/8] lg:aspect-[21/8]"
          imgStyle={{ objectPosition: imagePosition }}
        />
      </div>
    </section>
  );
}
