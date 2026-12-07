import { Link } from "react-router-dom";

const variants = {
  primary: "btn-primary",
  gold: "btn-gold",
  secondary:
    "border border-border/80 bg-surface/90 text-text shadow-sm backdrop-blur-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-surface-elevated hover:shadow-[var(--shadow-card)]",
  heroOutline:
    "border border-white/55 bg-white/8 text-white shadow-none backdrop-blur-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-white hover:bg-white/16",
  ghost: "text-primary hover:bg-accent-soft/80",
};

const sizes = {
  sm: "min-h-11 px-5 py-2.5 text-sm rounded-full",
  md: "min-h-11 px-7 py-3 text-sm rounded-full",
  lg: "min-h-12 px-8 py-4 text-base rounded-full",
};

export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const display = /\bhidden\b/.test(className) ? "" : "inline-flex";
  const classes = [
    display,
    "cursor-pointer items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    variants[variant],
    sizes[size],
    variant === "primary" || variant === "gold" ? "btn-shine" : "",
    className,
  ].join(" ");

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
