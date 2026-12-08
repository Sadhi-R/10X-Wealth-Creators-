import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import FinalInviteSection from "../components/FinalInviteSection";
import ThemeCard from "../components/ThemeCard";
import Button from "../components/ui/Button";
import CheckIcon from "../components/ui/CheckIcon";
import Reveal from "../components/ui/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import { courses, featuredThemes } from "../data/courses";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  brand,
  brandSection,
  communityContent,
  contact,
  heroHighlights,
  mentors as mentorData,
  pageMeta,
  problemsWeSolve,
  whyExists,
  transformationSteps,
  visionMission,
  whyUs,
} from "../data/siteContent";
import { siteImages } from "../data/siteImages";
import { testimonials } from "../data/testimonials";

const mentorImages = {
  sampath: siteImages.mentors.sampath,
  ram: siteImages.mentors.ram,
};

const featuredTestimonials = testimonials.slice(0, 3);

function HeroIcon({ name, className = "h-6 w-6" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "rocket") {
    return (
      <svg {...common}>
        <path d="M12 2.8c.5 2.4 1.4 4.4 2.6 6.2 1.2 1.8 1.8 3.5 1.8 5.2v1.3H7.6v-1.3c0-1.7.6-3.4 1.8-5.2C10.6 7.2 11.5 5.2 12 2.8Z" />
        <path d="M7.6 12.6 4.8 16l3.1-.6" />
        <path d="M16.4 12.6 19.2 16l-3.1-.6" />
        <path d="M10.3 15.5c.4 1.4 1 2.4 1.7 3 .7-.6 1.3-1.6 1.7-3" />
        <circle cx="12" cy="9.2" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "play") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="currentColor" d="M8.2 5.6v12.8L19 12 8.2 5.6Z" />
      </svg>
    );
  }

  if (name === "arrow") {
    return (
      <svg {...common} strokeWidth="2.2">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }

  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8.2" r="2.5" />
        <circle cx="16.2" cy="9" r="2" />
        <path d="M3.6 18.6c.6-2.8 2.7-4.3 5.4-4.3s4.8 1.5 5.4 4.3" />
        <path d="M14.8 14.6c1.6.2 3 1.2 3.6 3.5" />
      </svg>
    );
  }

  if (name === "mindset") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="7.2" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "skills") {
    return (
      <svg {...common}>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-6" />
        <path d="M4 19h16" />
        <path d="m14 8 2.2-2.2L20 8" />
      </svg>
    );
  }

  if (name === "brain") {
    return (
      <svg {...common}>
        <path d="M9.2 8.2A2.2 2.2 0 0 1 11.2 6c.6-1.4 2.5-1.6 3.4-.4a2.2 2.2 0 0 1 3.3 1.8 2.3 2.3 0 0 1 .2 4.2A2.4 2.4 0 0 1 16.4 16c-.7.8-1.7 1.2-2.8 1.2" />
        <path d="M9.2 8.2A2.2 2.2 0 0 0 7 10.2a2.3 2.3 0 0 0 .4 4.1A2.5 2.5 0 0 0 9.4 18.4c.8.6 1.6.8 2.6.8" />
        <path d="M12 7.2v11" />
        <path d="M9.6 11.2c.7.4 1.4.6 2.4.6" />
        <path d="M9.4 13.8h2.3" />
        <path d="M14.5 11c-.6.4-1.3.6-2.2.6" />
      </svg>
    );
  }

  if (name === "grad") {
    return (
      <svg {...common}>
        <path d="M3.5 10 12 6.4 20.5 10 12 13.6 3.5 10Z" />
        <path d="M7.5 12v2.6c0 .7 2 2 4.5 2s4.5-1.3 4.5-2V12" />
        <path d="M5.5 16.6h13" />
        <path d="M5.5 18.6h13" />
      </svg>
    );
  }

  if (name === "launch") {
    return (
      <svg {...common}>
        <path d="M14.2 3.4c1.4 2 2.2 4 2.2 6.2V12h-4.4V9.6c0-2.2.8-4.2 2.2-6.2Z" />
        <path d="M11.8 10.2 9.2 12.6l2-2.8" />
        <path d="M16.6 10.2 19.2 12.6 17.2 9.8" />
        <path d="M12.6 12.4v2.4M14.8 12.8v2.2M10.8 13v1.6" />
        <circle cx="14.2" cy="7.6" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 10h16" />
      </svg>
    );
  }

  if (name === "sun") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3.4" />
        <path d="M12 4.2v1.8M12 18v1.8M4.2 12h1.8M18 12h1.8M6.4 6.4l1.3 1.3M16.3 16.3l1.3 1.3M17.6 6.4l-1.3 1.3M7.7 16.3l-1.3 1.3" />
      </svg>
    );
  }

  if (name === "crown") {
    return (
      <svg {...common}>
        <path d="M4 16.5 5.2 8.2 9 12.2 12 6.2 15 12.2 18.8 8.2 20 16.5H4Z" />
      </svg>
    );
  }

  if (name === "eye") {
    return (
      <svg {...common}>
        <path d="M3 12s3.4-5.4 9-5.4S21 12 21 12s-3.4 5.4-9 5.4S3 12 3 12Z" />
        <circle cx="12" cy="12" r="2.3" />
        <path d="M12 3.6v1.5M12 18.9v1.5M5.2 6.2l1.1 1.1M17.7 16.7l1.1 1.1M5.2 17.8l1.1-1.1M17.7 7.3l1.1-1.1" />
      </svg>
    );
  }

  if (name === "coins") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="7.2" rx="6.2" ry="2.3" />
        <path d="M5.8 7.2v3.4c0 1.3 2.8 2.3 6.2 2.3s6.2-1 6.2-2.3V7.2" />
        <path d="M5.8 10.6v3.3c0 1.3 2.8 2.3 6.2 2.3s6.2-1 6.2-2.3v-3.3" />
      </svg>
    );
  }

  if (name === "compass") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="7.5" />
        <path d="M12 6.2v1.4M12 16.4v1.4M6.2 12h1.4M16.4 12h1.4" />
        <path d="m14.6 9.4-1.2 3.4-3.4 1.2 1.2-3.4 3.4-1.2Z" fill="currentColor" />
      </svg>
    );
  }

  if (name === "summit") {
    return (
      <svg {...common}>
        <path d="M3.2 18.6 8.8 9.2l3 4.6 2-2.8 6.2 7.6" />
        <path d="M3.2 18.6h17" />
        <path d="M14.4 5.4v6.4" />
        <path d="M14.4 5.4h3.6l-1.4 1.5 1.4 1.2" />
      </svg>
    );
  }

  if (name === "layers") {
    return (
      <svg {...common}>
        <path d="m12 4.4 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12.2 8 4 8-4" />
        <path d="m4 15.6 8 4 8-4" />
      </svg>
    );
  }

  if (name === "laptop") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="10.5" rx="1.6" />
        <path d="M2.5 18.5h19" />
        <path d="M9 15.5v1.2h6v-1.2" />
      </svg>
    );
  }

  if (name === "mentorship") {
    return (
      <svg {...common}>
        <circle cx="8" cy="8.5" r="2.2" />
        <circle cx="15.5" cy="8" r="2.2" />
        <circle cx="12" cy="10.2" r="2.3" />
        <path d="M3.8 18.5c.4-2.3 2.2-3.6 4.4-3.6 1.1 0 2 .3 2.7.9" />
        <path d="M13.2 15.8c.7-.5 1.6-.8 2.6-.8 2.2 0 4 1.3 4.4 3.5" />
        <path d="M8.8 18.5c.4-2 1.8-3.2 3.2-3.2s2.8 1.2 3.2 3.2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 3.2 19 9.2l-7 11.2L5 9.2 12 3.2Z" />
      <path d="M5 9.2h14" />
      <path d="M12 20.4 8.8 9.2 12 3.2l3.2 6" />
    </svg>
  );
}

const courseStyles = {
  "holistic-living": { tone: "gold", icon: "brain", badge: "Mindset mentorship" },
  "business-startup-school": { tone: "purple", icon: "launch", badge: "Business mentorship" },
};

const journeyStyles = {
  "01": { icon: "mindset", tone: "gold" },
  "02": { icon: "brain", tone: "blue" },
  "03": { icon: "grad", tone: "green" },
  "04": { icon: "launch", tone: "purple" },
};

const pillarIcons = {
  "01": "eye",
  "02": "compass",
  "03": "sun",
  "04": "crown",
  "05": "laptop",
  "06": "calendar",
};

export default function Home() {
  usePageMeta(pageMeta.home);

  return (
    <>
      <section className="home-hero relative -mt-[5.5rem] overflow-hidden sm:-mt-[6.25rem]">
        <div className="home-hero__curve home-hero__curve--left" aria-hidden="true" />
        <div className="home-hero__curve home-hero__curve--right" aria-hidden="true" />

        <div className="section-container relative z-10 grid min-w-0 items-center gap-8 pb-28 pt-28 sm:gap-8 sm:pb-32 sm:pt-32 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-8 lg:pb-36 lg:pt-32">
          <Reveal instant className="min-w-0 text-white">
            <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:px-4 sm:text-xs sm:tracking-[0.16em]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#f6c400]" aria-hidden="true" />
              <span>{brand.heroEyebrow}</span>
            </p>
            <h1 className="hero-wordmark max-w-full font-extrabold tracking-tight text-white">
              <span className="block">
                <span className="hero-wordmark__mark relative inline-block text-[#f6c400]">
                  {brand.heroHeadlineLead}
                  <span className="absolute -bottom-1 left-0 h-[7px] w-[78%] -rotate-6 rounded-full bg-[#f6c400]" aria-hidden="true" />
                </span>{" "}
                <span className="relative inline-block">
                  {brand.heroHeadlineMid}
                  <span className="pointer-events-none absolute -right-7 -top-3 text-[#f6c400]" aria-hidden="true">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M8 16.5 10.2 8" />
                      <path d="M14 6.5 16.5 14" />
                      <path d="M18.5 4.5 20 8" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="mt-1 block">{brand.heroHeadlineAccent}</span>
            </h1>
            <div className="mt-6 flex max-w-xl gap-3.5">
              <span className="mt-1 w-1 shrink-0 self-stretch rounded-full bg-[#f6c400]" aria-hidden="true" />
              <p className="text-lg font-bold leading-snug text-white sm:text-xl">
                {brand.heroPromise}
              </p>
            </div>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/80 sm:text-base">
              {brand.heroSubheadline}
            </p>
            <div className="cta-group mt-8">
              <Button to="/wealth-framework" variant="gold" size="lg">
                <HeroIcon name="rocket" className="h-4 w-4" />
                Explore the Framework
                <HeroIcon name="arrow" className="h-4 w-4" />
              </Button>
              <Button href={contact.whatsappGroup} variant="heroOutline" size="lg">
                <HeroIcon name="people" className="h-4 w-4" />
                Join the Community
              </Button>
            </div>
          </Reveal>

          <Reveal instant className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
            <img
              src={siteImages.heroGrowth}
              alt="Rising chart, gold coins, and books for business growth, money, skills, and mindset"
              width={1774}
              height={887}
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-auto w-full max-w-full object-contain"
            />
          </Reveal>
        </div>
      </section>

      <section className="relative z-20 -mt-8 sm:-mt-10">
        <Reveal instant className="section-container">
          <div className="home-highlights grid gap-6 rounded-[1.85rem] px-5 py-6 sm:grid-cols-2 sm:gap-x-8 sm:px-8 sm:py-7 lg:grid-cols-4 lg:gap-6">
            {heroHighlights.map((item) => (
              <div key={item.id} className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff4d2] text-[#e0a30c]">
                  <HeroIcon name={item.id} />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[0.98rem] font-bold leading-tight text-[#121826]">{item.title}</h2>
                  <p className="mt-1 text-[0.82rem] leading-snug text-[#667085]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="brand-screen relative overflow-x-clip">
        <div className="section-container section-padding">
          <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#fff3cc] px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#c8960a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f6c400]" aria-hidden="true" />
                {brandSection.eyebrow}
              </p>
              <h2 className="relative mt-5 max-w-xl font-extrabold tracking-tight text-[#121826]">
                <span className="block text-[clamp(2.05rem,4.2vw,3.2rem)] leading-[1.05]">
                  {brandSection.titleLead}
                </span>
                <span className="mt-1 block text-[clamp(2.05rem,4.2vw,3.2rem)] leading-[1.05]">
                  <span className="relative inline-block text-[#f0b400]">
                    {brandSection.titleAccent}
                    <span className="absolute -bottom-1 left-0 h-[7px] w-[118%] rounded-full bg-[#f6c400]" />
                  </span>{" "}
                  {brandSection.titleRest}
                </span>
                <span className="pointer-events-none absolute right-2 top-1 text-[#f6c400] sm:right-6" aria-hidden="true">
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M16 3.5 14.2 8" />
                    <path d="M20 6.5 14.5 9" />
                  </svg>
                </span>
              </h2>
              <p className="mt-7 text-base leading-relaxed text-[#5c6573]">{brandSection.intro}</p>
              <p className="mt-4 text-base leading-relaxed text-[#5c6573]">{brandSection.extended}</p>
              <blockquote className="mt-6 rounded-2xl bg-[#fff6df] px-5 py-4 text-[0.98rem] italic leading-relaxed text-[#3d4656]">
                <span className="mr-1 font-serif text-3xl not-italic leading-none text-[#e2a30c]">&ldquo;</span>
                {brandSection.quote}
              </blockquote>
              <Button to="/about" variant="gold" size="lg" className="mt-7">
                About 10X Wealth Creators
                <HeroIcon name="arrow" className="h-4 w-4" />
              </Button>
            </Reveal>

            <Reveal delay={80} className="relative">
              <div className="brand-scene">
                <div className="brand-scene__glow" aria-hidden="true" />
                <img
                  src={siteImages.brandGrowth}
                  alt="A house, growing plants, gold coins, and an hourglass on a rising path"
                  width={1774}
                  height={887}
                  loading="lazy"
                  className="absolute inset-0 z-10 h-full w-full object-contain object-center p-3 pb-10"
                />
              </div>
              <div className="brand-values relative z-20 -mt-12 rounded-[1.5rem] px-5 py-5 sm:-mt-14 sm:px-6 sm:py-6">
                <h3 className="text-lg font-bold text-[#121826]">What we stand for</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5">
                  {brandSection.values.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4d2] text-[#e0a30c]">
                        <HeroIcon name={item.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-snug text-[#121826]">{item.title}</p>
                        <p className="mt-1 text-xs leading-snug text-[#667085]">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="why-screen relative">
        <div className="section-container section-padding">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fff3cc] px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#c8960a]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f6c400] text-[#10192e]">
                <HeroIcon name="mindset" className="h-3.5 w-3.5" />
              </span>
              {whyExists.eyebrow}
            </p>
            <h2 className="relative mt-5 font-extrabold tracking-tight text-[#121826]">
              <span className="text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[1.05]">
                {whyExists.titleLead}{" "}
                <span className="relative inline-block">
                  {whyExists.titleAccent}
                  <span className="absolute -bottom-1 left-0 h-[7px] w-[92%] rounded-full bg-[#f6c400]" />
                </span>
              </span>
              <span className="pointer-events-none absolute -right-2 -top-3 text-[#f6c400] sm:right-4" aria-hidden="true">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M14 3.5v5" />
                  <path d="M18.5 6.5 13.5 9" />
                  <path d="M20 3.2 18.2 5.4" />
                </svg>
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
              {whyExists.description}
            </p>
          </Reveal>

          <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
            <Reveal>
              <img
                src={siteImages.whyExists}
                alt="Steps labeled Clarity, Skills, Mentorship, and Growth leading up to a target"
                width={1536}
                height={1024}
                loading="lazy"
                className="mx-auto h-auto w-full max-w-xl object-contain drop-shadow-[0_16px_28px_rgba(16,25,46,0.1)] lg:max-w-none"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {problemsWeSolve.map((problem, i) => (
                <Reveal key={problem.id} delay={i * 50} className={`problem-card problem-card--${problem.tone} relative overflow-hidden rounded-2xl px-4 py-4 sm:px-5 sm:py-5`}>
                  <span className="problem-card__bar absolute inset-x-0 top-0 h-1" aria-hidden="true" />
                  <div className="flex items-start gap-3">
                    <span className="problem-card__icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <HeroIcon name={problem.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[0.98rem] font-bold leading-snug text-[#121826]">{problem.title}</h3>
                      <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#667085]">{problem.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="vision-screen relative overflow-hidden">
        <svg className="pointer-events-none absolute -left-16 top-0 h-56 w-[32rem] text-[#e4c56a]/55" viewBox="0 0 500 220" fill="none" aria-hidden="true">
          <path d="M-20 50c90 50 160-30 250 8s150 48 250-8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M-20 92c100 36 170-36 260 6s150 40 250-14" stroke="currentColor" strokeWidth="1.1" />
          <path d="M-10 132c80 28 150-24 230 8s140 28 220-10" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="pointer-events-none absolute -right-10 bottom-0 h-48 w-[28rem] text-[#e4c56a]/50" viewBox="0 0 460 180" fill="none" aria-hidden="true">
          <path d="M0 140c90-40 160 20 250-6s140-30 220 16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M20 108c80-28 150 24 230-4s130-22 200 14" stroke="currentColor" strokeWidth="1.1" />
        </svg>
        <svg className="pointer-events-none absolute -left-8 bottom-6 h-36 w-72 text-[#e4c56a]/40" viewBox="0 0 300 140" fill="none" aria-hidden="true">
          <path d="M-10 90c70-30 120 16 190-2s90-16 130 12" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="section-container section-padding relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-3 rounded-full bg-[#fff4d4] px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#c99612]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e2b340]" aria-hidden="true" />
              Vision &amp; Mission
              <span className="h-1.5 w-1.5 rounded-full bg-[#e2b340]" aria-hidden="true" />
            </p>
            <h2 className="mt-5 font-extrabold tracking-tight text-[#121826]">
              <span className="block text-[clamp(2.1rem,4.4vw,3.35rem)] leading-[1.08]">A brand built for</span>
              <span className="block text-[clamp(2.1rem,4.4vw,3.35rem)] leading-[1.08]">purposeful growth</span>
            </h2>
            <div className="mx-auto mt-5 flex w-44 items-center gap-3 text-[#d4a017]" aria-hidden="true">
              <span className="h-px flex-1 bg-[#d4a017]" />
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1.2 9.5 6.5 14.8 8 9.5 9.5 8 14.8 6.5 9.5 1.2 8 6.5 6.5 8 1.2Z" />
              </svg>
              <span className="h-px flex-1 bg-[#d4a017]" />
            </div>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
              Mindset mentorship and business mentorship — Holistic Living and Business Startup School, taught as two equal courses.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-7">
            <Reveal className="vision-card relative overflow-hidden rounded-[1.4rem] px-6 py-6 sm:px-7 sm:py-7">
              <span className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-[#e2b340]" aria-hidden="true" />
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff6df] text-[#c99612] ring-1 ring-[#f0e2b4]">
                  <HeroIcon name="eye" className="h-6 w-6" />
                </span>
                <span className="mt-1 hidden h-14 w-px shrink-0 bg-[#f0e2b8] sm:block" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#c99612]">Vision</p>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-[#4d5666]">{visionMission.vision}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80} className="vision-card relative overflow-hidden rounded-[1.4rem] px-6 py-6 sm:px-7 sm:py-7">
              <span className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-[#e2b340]" aria-hidden="true" />
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff6df] text-[#c99612] ring-1 ring-[#f0e2b4]">
                  <HeroIcon name="launch" className="h-6 w-6" />
                </span>
                <span className="mt-1 hidden h-14 w-px shrink-0 bg-[#f0e2b8] sm:block" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#c99612]">Mission</p>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-[#4d5666]">{visionMission.mission}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="framework-screen relative overflow-hidden">
        <svg className="pointer-events-none absolute -right-8 top-0 h-40 w-80 text-[#e4c56a]/45" viewBox="0 0 320 140" fill="none" aria-hidden="true">
          <path d="M20 30c70 28 120-16 190 6s80 20 120-8" stroke="currentColor" strokeWidth="1.3" />
          <path d="M40 62c60 20 110-18 170 4s70 16 110-6" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="pointer-events-none absolute -left-10 bottom-0 h-36 w-72 text-[#e4c56a]/40" viewBox="0 0 300 130" fill="none" aria-hidden="true">
          <path d="M-10 90c70-28 120 16 190-2s80-12 120 10" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="section-container section-padding relative">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <Reveal>
              <p className="inline-flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#c99612]">
                <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
                <span className="rounded-full bg-[#fff3cc] px-3.5 py-1.5">10X Wealth Framework</span>
                <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
              </p>
              <h2 className="mt-5 max-w-xl font-extrabold tracking-tight text-[#121826]">
                <span className="block text-[clamp(2.05rem,4vw,3.15rem)] leading-[1.08]">Six pillars of</span>
                <span className="block text-[clamp(2.05rem,4vw,3.15rem)] leading-[1.08]">life clarity</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c6573]">
                Self-discovery, clarity, energy cleansing, unlimited success, business abundance, and a life in balance.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {whyUs.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="framework-pillar flex items-center gap-3 rounded-2xl px-3.5 py-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4d2] text-[#d4a017]">
                      <HeroIcon name={pillarIcons[pillar.step]} className="h-5 w-5" />
                    </span>
                    <span className="h-8 w-px shrink-0 bg-[#f0e2b8]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-bold tracking-wider text-[#d4a017]">{pillar.step}</p>
                      <h3 className="text-sm font-bold leading-snug text-[#121826] sm:text-[0.95rem]">{pillar.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
              <Button to="/wealth-framework" variant="gold" size="lg" className="mt-7">
                Explore Full Framework
                <HeroIcon name="arrow" className="h-4 w-4" />
              </Button>
            </Reveal>
            <Reveal delay={80}>
              <div className="framework-scene relative overflow-hidden rounded-[1.75rem] shadow-[0_18px_44px_rgba(16,25,46,0.14)]">
                <img
                  src={siteImages.frameworkScene}
                  alt="A target, rising chart, gold coins, and a lightbulb showing the six pillars of life clarity"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="journey-screen relative overflow-hidden">
        <div className="section-container section-padding">
          <div className="max-w-xl">
            <Reveal>
              <p className="inline-flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#c99612]">
                <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3cc] px-3.5 py-1.5">
                  <HeroIcon name="compass" className="h-3.5 w-3.5" />
                  Your Journey
                </span>
                <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
              </p>
              <h2 className="mt-5 font-extrabold tracking-tight text-[#121826]">
                <span className="block text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.05]">From clarity to</span>
                <span className="relative mt-1 inline-block text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.05] text-[#f0a000]">
                  consistent action
                  <span className="absolute -bottom-1 left-0 h-[7px] w-[72%] rounded-full bg-[#f6c400]" />
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#5c6573] sm:text-lg">
                A simple four-step path — move at your pace with guidance when you need it.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {transformationSteps.map((item, i) => {
              const style = journeyStyles[item.step];
              return (
                <Reveal
                  key={item.step}
                  delay={i * 60}
                  className={`journey-card journey-card--${style.tone} relative rounded-[1.4rem] px-5 pb-6 pt-12 text-center`}
                >
                  <span className="journey-card__step absolute left-4 top-4 inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-bold">
                    {item.step}
                  </span>
                  <span className="journey-card__icon mx-auto mt-4 flex h-14 w-14 items-center justify-center">
                    <HeroIcon name={style.icon} className="h-10 w-10" />
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#121826]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6573]">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="flagship-screen relative overflow-hidden">
        <svg className="pointer-events-none absolute -right-6 top-8 h-48 w-96 text-[#c9b0ff]/50" viewBox="0 0 380 180" fill="none" aria-hidden="true">
          <path d="M20 40c80 36 140-20 220 8s110 28 150-12" stroke="currentColor" strokeWidth="1.4" />
          <path d="M40 78c70 24 120-16 190 6s90 18 130-8" stroke="currentColor" strokeWidth="1.1" />
        </svg>
        <svg className="pointer-events-none absolute -left-8 bottom-0 h-28 w-72 text-[#e4c56a]/40" viewBox="0 0 280 110" fill="none" aria-hidden="true">
          <path d="M-10 70c60-24 110 14 170-2s70-10 110 8" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="section-container section-padding relative">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fff3cc] px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#c99612]">
              <HeroIcon name="crown" className="h-3.5 w-3.5" />
              Two main courses
            </p>
            <h2 className="mt-5 max-w-3xl font-extrabold tracking-tight text-[#121826]">
              <span className="block text-[clamp(2.1rem,4.4vw,3.35rem)] leading-[1.05]">Mindset and Business,</span>
              <span className="block text-[clamp(2.1rem,4.4vw,3.35rem)] leading-[1.05] text-[#f0a000]">taught as equals</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
              10X Wealth Creators focuses on two courses. Holistic Living Mentorship is advanced NLP, psychology, and growth mindset. Business Startup School is business mentorship for engineers and working professionals.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredThemes.map((course, i) => {
              const style = courseStyles[course.slug];
              const gold = style.tone === "gold";
              return (
                <Reveal
                  key={course.slug}
                  delay={i * 80}
                  as={Link}
                  to={`/courses/${course.slug}`}
                  className={`flagship-card flagship-card--${style.tone} group block rounded-[1.5rem] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] ${
                      gold ? "bg-[#ffe7a3] text-[#c48a00]" : "bg-[#efe4ff] text-[#7c4dff]"
                    }`}
                  >
                    <HeroIcon name={style.icon} className="h-3.5 w-3.5" />
                    {style.badge}
                  </span>
                  <div className="mt-4 flex items-start gap-4">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                        gold ? "bg-[#fff1c9] text-[#e2a30c]" : "bg-[#efe6ff] text-[#7c4dff]"
                      }`}
                    >
                      <HeroIcon name={style.icon} className="h-7 w-7" />
                    </span>
                    <span className={`mt-1 hidden h-16 w-px shrink-0 sm:block ${gold ? "bg-[#f0e0b4]" : "bg-[#e4d6ff]"}`} aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold text-[#121826]">{course.title}</h3>
                      <p className={`mt-1 text-sm font-bold ${gold ? "text-[#e2a30c]" : "text-[#7c4dff]"}`}>
                        {course.mentor}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#5c6573]">{course.shortDescription}</p>
                      {course.pillars?.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {course.pillars.map((pillar) => (
                            <li
                              key={pillar}
                              className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${
                                gold ? "bg-[#fff1c9] text-[#8a6500]" : "bg-[#efe6ff] text-[#6d4dff]"
                              }`}
                            >
                              {pillar}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white ${
                      gold ? "bg-[#e8a317]" : "bg-[#7c4dff]"
                    }`}
                  >
                    Explore this course
                    <HeroIcon name="arrow" className="h-4 w-4" />
                  </span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mentor-screen relative overflow-hidden">
        <div className="section-container section-padding">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#c99612]">
              <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3cc] px-3.5 py-1.5">
                <HeroIcon name="people" className="h-3.5 w-3.5" />
                Mentors
              </span>
              <span className="h-px w-8 bg-[#e2b340]" aria-hidden="true" />
            </p>
            <h2 className="mt-5 font-extrabold tracking-tight text-[#121826]">
              <span className="relative inline-block text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.08]">
                Sampath Kumar &amp; Dr.Ram Prasad
                <span className="absolute -bottom-1 left-1/2 h-[7px] w-24 -translate-x-1/2 rounded-full bg-[#f6c400]" />
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
              Sampath Kumar leads the mindset course — advanced NLP techniques, psychology, and growth mindset. Dr.Ram Prasad leads the business course for engineers and working professionals.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {mentorData.map((mentor, i) => {
              const gold = mentor.imageKey === "sampath";
              return (
                <Reveal
                  key={mentor.name}
                  delay={i * 80}
                  className={`mentor-card mentor-card--${gold ? "gold" : "purple"} grid overflow-hidden rounded-[1.6rem] shadow-[0_16px_40px_rgba(16,25,46,0.06)] sm:grid-cols-[minmax(0,1.05fr)_minmax(180px,0.85fr)]`}
                >
                  <div className="p-6 sm:p-7">
                    <h3 className="text-2xl font-bold text-[#121826]">{mentor.name}</h3>
                    <p
                      className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                        gold ? "bg-[#ffe08a] text-[#8a6500]" : "bg-[#7c4dff] text-white"
                      }`}
                    >
                      {mentor.role}
                    </p>
                    <p className={`mt-4 flex items-start gap-2 text-sm font-medium ${gold ? "text-[#8a6a12]" : "text-[#6d4dff]"}`}>
                      <HeroIcon name={gold ? "brain" : "layers"} className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{mentor.credentials}</span>
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#4d5666]">{mentor.bio}</p>
                  </div>
                  <div className={`relative min-h-64 ${gold ? "bg-[#fff1cc]" : "bg-[#efe6ff]"}`}>
                    <img
                      src={mentorImages[mentor.imageKey]}
                      alt={mentor.name}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Button to="/contact" size="lg" className="btn-navy">
              <HeroIcon name="calendar" className="h-4 w-4" />
              Book a Discovery Call
              <HeroIcon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <Reveal>
            <SectionHeader
              eyebrow="The two courses"
              title="Holistic Living Mentorship and Business Startup School"
              description="Open either course. Mindset mentorship covers advanced NLP techniques, psychology, and growth mindset. Business mentorship covers idea, plan, grow, and connect."
              align="center"
              className="mb-10"
            />
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-2">
            {featuredThemes.map((theme) => (
              <ThemeCard key={theme.slug} theme={theme} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal>
          <SectionHeader
            eyebrow="Success Stories"
            title="Voices from the community"
            description="Personal journeys from our members. Results vary — these are experiences, not guarantees."
            align="center"
            className="mb-12"
          />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredTestimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 70} className="card card-hover flex flex-col overflow-hidden">
              <div className="group relative aspect-[16/9] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="img-zoom h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-primary">{item.title}</p>
                <p className="mt-3 flex-1 text-base leading-relaxed text-text-muted">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-border pt-4">
                  <cite className="block text-sm font-semibold not-italic text-text">{item.name}</cite>
                  <p className="mt-1 text-xs text-text-muted">{item.role}</p>
                </footer>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/testimonials" variant="secondary">View All Stories</Button>
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal className="group img-frame media-scrub order-2 lg:order-1">
              <img
                src={siteImages.sectionCommunity}
                alt="Laptop, WhatsApp learning, an open book, and a diamond connected as one learning community"
                className="img-zoom aspect-[16/11] w-full bg-[#071433] object-contain"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={80} className="order-1 space-y-4 lg:order-2">
              <SectionHeader
                eyebrow="Community"
                title={communityContent.headline}
                description={communityContent.description}
              />
              {communityContent.highlights.map((item) => (
                <div key={item} className="card flex gap-4 p-5">
                  <span className="check-badge mt-0.5 shrink-0">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-base text-text-muted">{item}</span>
                </div>
              ))}
              <div className="cta-group pt-2">
                <Button href={contact.whatsappGroup} size="lg">Join WhatsApp Community</Button>
                <Button to="/community" variant="secondary" size="lg">Learn About Community</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Inside the two courses"
            title="Go deeper in mindset or business"
            description="Sessions inside Holistic Living Mentorship and Business Startup School — emotional clarity, self-discovery, abundance, and practical growth tools."
          />
          <Button to="/courses" variant="secondary" className="w-full sm:w-auto">
            View all courses →
          </Button>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {courses.filter((course) => !course.featured).slice(0, 4).map((course, i) => (
            <Reveal key={course.slug} delay={i * 60}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-8">
        <FinalInviteSection />
        <div className="section-container mt-6 max-w-3xl pb-24 text-center sm:pb-28">
          <p className="text-sm leading-relaxed text-text-muted">
            10X Wealth Creators provides educational content and coaching only.
            We do not offer financial, legal, or investment advice.{" "}
            <Link to="/disclaimer" className="font-semibold text-primary hover:text-primary-hover">
              Read disclaimer
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
