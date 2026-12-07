import Button from "../components/ui/Button";
import CheckIcon from "../components/ui/CheckIcon";
import FinalInviteSection from "../components/FinalInviteSection";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import { pageMeta, transformationSteps, whyUs } from "../data/siteContent";
import { siteImages } from "../data/siteImages";
import { Link } from "react-router-dom";

export default function WealthFramework() {
  usePageMeta(pageMeta.wealthFramework);

  return (
    <>
      <PageHero
        eyebrow="The 10X Wealth Framework"
        title="Inner clarity plus outer execution"
        description="Six pillars of life clarity — self-discovery, clarity, energy cleansing, unlimited success, business abundance, and a life in balance — taught alongside mindset and business mentorship."
        image={siteImages.sectionFramework}
        imageAlt="Abstract visual of the 10X Wealth Framework pillars"
      >
        <div className="mt-8 cta-group">
          <Button to="/courses" size="lg">
            Explore Programs
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Book a Discovery Call
          </Button>
        </div>
      </PageHero>

      <section className="section-container section-padding">
        <Reveal>
          <SectionHeader
            eyebrow="Six Pillars"
            title="A life-clarity path you can practice"
            description="Each pillar stands on its own and strengthens the others. Enter where you are — lasting clarity comes from working all six."
            align="center"
            className="mb-12"
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 50} className="card card-hover card-rich p-7 sm:p-8">
              <p className="text-sm font-bold text-primary">{pillar.step}</p>
              <h3 className="mt-3 text-xl font-bold text-text">{pillar.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal className="group img-frame media-scrub">
              <img
                src={siteImages.sectionHolistic}
                alt="Inner clarity and mindful growth"
                className="img-zoom aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={80}>
              <SectionHeader
                eyebrow="Transformation Journey"
                title="Four steps from clarity to action"
                description="Structured, flexible, and mentor-supported — you move at your pace."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {transformationSteps.map((item) => (
                  <article key={item.step} className="card p-5">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-fg"
                      style={{ boxShadow: "var(--shadow-glow)" }}
                    >
                      {item.step}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.text}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal className="card border-primary/20 bg-accent-soft/30 p-8 sm:p-10">
          <h2 className="text-xl font-bold text-text sm:text-2xl">Educational content only</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted">
            10X Wealth Creators provides coaching and education. We do not offer financial, legal,
            or investment advice. Progress depends on your effort, consistency, and context.{" "}
            <Link to="/disclaimer" className="font-semibold text-primary hover:text-primary-hover">
              Read the full disclaimer
            </Link>
            .
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Mindset and clarity before tactics",
              "Practical skills you can apply immediately",
              "Community accountability between sessions",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-text-muted sm:text-base">
                <span className="check-badge mt-0.5 shrink-0">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <FinalInviteSection className="pb-24 sm:pb-32" />
    </>
  );
}
