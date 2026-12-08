import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  image,
  imageAlt = "",
  imageFit = "cover",
  imageBg = "bg-[#071433]",
  brandTitle = false,
}) {
  return (
    <section className="relative overflow-hidden">
      <svg className="pointer-events-none absolute -right-8 top-0 h-40 w-80 text-[#e4c56a]/45" viewBox="0 0 320 140" fill="none" aria-hidden="true">
        <path d="M20 30c70 28 120-16 190 6s80 20 120-8" stroke="currentColor" strokeWidth="1.3" />
        <path d="M40 62c60 20 110-18 170 4s70 16 110-6" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="section-container relative z-[1] section-padding !pb-12 !pt-8 sm:!pb-16 sm:!pt-10">
        <div className={`grid items-center gap-10 ${image ? "lg:grid-cols-[1.15fr_0.85fr] lg:gap-14" : ""}`}>
          <Reveal instant className="max-w-3xl">
            {eyebrow && <p className="badge mb-5">{eyebrow}</p>}
            {brandTitle ? (
              <p className="text-[clamp(1.1rem,2vw,1.35rem)] font-extrabold tracking-tight text-[#121826]">
                <span className="text-[#f0a000]">10X</span> Wealth Creators
              </p>
            ) : null}
            <h1
              className={`font-extrabold tracking-tight text-[#121826] leading-[1.08] ${
                brandTitle
                  ? "mt-3 text-[clamp(1.8rem,4vw,3rem)]"
                  : "text-[clamp(2rem,5vw,3.6rem)]"
              }`}
            >
              {title}
            </h1>
            <span className="mt-3 block h-[7px] w-24 rounded-full bg-[#f6c400]" aria-hidden="true" />
            {description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
                {description}
              </p>
            )}
            {children}
          </Reveal>

          {image && (
            <Reveal instant delay={80} className="overflow-hidden rounded-[1.75rem] shadow-[0_16px_40px_rgba(16,25,46,0.1)]">
              <img
                src={image}
                alt={imageAlt}
                className={`aspect-[4/3] h-full w-full sm:aspect-[16/11] ${
                  imageFit === "contain" ? `${imageBg} object-contain` : "object-cover"
                }`}
              />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
