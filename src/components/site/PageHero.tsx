/**
 * Inner-page header in the same drafting-sheet style as Home: the words on
 * the left over a faint grid, one big rounded photo on the right.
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
    <section className="relative isolate overflow-hidden border-b border-ink/10 bg-blueprint">
      <div className="container-x grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="rise-in lg:col-span-5">
          <p className="font-label flex items-center gap-3 text-[0.6rem] font-medium tracking-[0.32em] text-ink/55 uppercase">
            <span aria-hidden className="h-px w-8 bg-primary" />
            {eyebrow}
          </p>
          <h1 className="mt-4 font-sans text-[2.2rem] leading-[1.05] font-light tracking-[-0.025em] text-balance text-[#1F1915] sm:text-[2.9rem] lg:text-[3.3rem]">
            {title}
            <span className="text-primary">.</span>
          </h1>
          <span aria-hidden className="mt-6 block h-px w-10 bg-ink/70" />
          <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-ink/60 sm:text-[0.95rem]">{desc}</p>
        </div>
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[30px] bg-[#EFE9E1] shadow-[0_30px_60px_-38px_rgba(44,37,33,0.6)]">
            <img
              src={image}
              alt={title}
              width={1600}
              height={1000}
              className="h-full w-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
