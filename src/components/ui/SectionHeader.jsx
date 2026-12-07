export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
  className = "",
}) {
  const alignClass =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`badge mb-5 ${onDark ? "badge-on-dark" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`font-display text-[clamp(1.75rem,4vw,3.1rem)] font-bold tracking-tight leading-[1.1] ${
          onDark ? "text-white" : "text-text"
        }`}
      >
        {title}
      </h2>
      {align === "center" && (
        <div className="divider-gradient mx-auto mt-6 w-24" aria-hidden="true" />
      )}
      {description && (
        <p
          className={`mt-5 text-lg leading-relaxed sm:text-xl ${
            onDark ? "text-white/70" : "text-text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
