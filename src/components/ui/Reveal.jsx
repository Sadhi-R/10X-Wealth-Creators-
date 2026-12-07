import { useEffect, useRef } from "react";

/**
 * Adds `.is-visible` when element enters the viewport for reveal animations.
 * Pass `instant` for above-the-fold content that must never start hidden.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  instant = false,
  children,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return undefined;
    }

    // Paint-ready: if already in view on mount, show immediately
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inView) {
      el.classList.add("is-visible");
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [instant]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${instant ? "is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
