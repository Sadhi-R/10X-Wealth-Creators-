import { Link } from "react-router-dom";

export default function ThemeCard({ theme }) {
  return (
    <article className="group card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative h-72 shrink-0 sm:h-80">
        <img
          src={theme.image}
          alt={theme.title}
          className={`img-zoom h-full w-full object-cover ${theme.imagePosition ?? "object-center"}`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15" />
        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/35 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          Flagship theme
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            {theme.kicker}
          </p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{theme.title}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <p className="text-base leading-relaxed text-text-muted">{theme.shortDescription}</p>

        {theme.pillars?.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {theme.pillars.map((pillar) => (
              <li
                key={pillar}
                className="rounded-full border border-primary/25 bg-accent-soft/50 px-3 py-1 text-sm font-medium text-text"
              >
                {pillar}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">
          {theme.mentor}
        </p>

        <Link
          to={`/courses/${theme.slug}`}
          className="btn-primary btn-shine mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 sm:w-fit"
        >
          Explore this theme
          <span
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          >
            &rarr;
          </span>
        </Link>
      </div>
    </article>
  );
}
