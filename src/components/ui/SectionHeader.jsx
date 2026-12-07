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
        className={`font-extrabold tracking-tight leading-[1.08] text-[clamp(1.9rem,4vw,3.15rem)] ${
          onDark ? "text-white" : "text-[#121826]"
        }`}
      >
        {title}
      </h2>
      {align === "center" && (
        <div className="mx-auto mt-4 flex w-28 items-center gap-2 text-[#d4a017]" aria-hidden="true">
          <span className="h-px flex-1 bg-[#d4a017]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#f6c400]" />
          <span className="h-px flex-1 bg-[#d4a017]" />
        </div>
      )}
      {description && (
        <p
          className={`mt-5 text-lg leading-relaxed sm:text-xl ${
            onDark ? "text-white/75" : "text-[#5c6573]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
