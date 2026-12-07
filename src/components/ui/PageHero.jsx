import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  image,
  imageAlt = "",
  brandTitle = false,
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-pattern opacity-80" />
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-orb left-[-3rem] top-8 h-44 w-44 bg-primary/15" />
        <div className="hero-orb anim-float-delayed right-[-2rem] top-28 h-52 w-52 bg-[#e6c35a]/18" />
      </div>

      <div className="section-container relative z-[1] section-padding !pb-12 !pt-10 sm:!pb-16 sm:!pt-12">
        <div className={`grid items-center gap-10 ${image ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-14" : ""}`}>
          <Reveal instant className="max-w-3xl">
            {eyebrow && <p className="badge mb-6">{eyebrow}</p>}
            {brandTitle ? (
              <p className="brand-mark font-display text-[clamp(2rem,7vw,4.25rem)] font-extrabold tracking-tight text-text">
                <span className="brand-mark__accent">10X</span> Wealth Creators
              </p>
            ) : null}
            <h1
              className={`font-display font-bold tracking-tight text-text leading-[1.08] ${
                brandTitle
                  ? "mt-4 text-[clamp(1.25rem,3.5vw,2rem)] font-semibold text-text-muted"
                  : "text-[clamp(1.85rem,7vw,4rem)]"
              }`}
            >
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
                {description}
              </p>
            )}
            {children}
          </Reveal>

          {image && (
            <Reveal instant delay={100} className="page-hero-media group aspect-[4/3] sm:aspect-[16/11]">
              <img
                src={image}
                alt={imageAlt}
                className="img-zoom h-full w-full object-cover"
              />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
