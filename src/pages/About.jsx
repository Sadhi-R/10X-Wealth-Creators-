import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";
import CheckIcon from "../components/ui/CheckIcon";
import FinalInviteSection from "../components/FinalInviteSection";
import Reveal from "../components/ui/Reveal";
import {
  aboutStory,
  contact,
  founderStory,
  mentors,
  pageMeta,
  stats,
  visionMission,
} from "../data/siteContent";
import { siteImages } from "../data/siteImages";
import { usePageMeta } from "../hooks/usePageMeta";

const mentorImages = {
  sampath: siteImages.mentors.sampath,
  ram: siteImages.mentors.ram,
};

export default function About() {
  usePageMeta(pageMeta.about);

  return (
    <>
      <PageHero
        eyebrow="About 10X Wealth Creators"
        title={aboutStory.headline}
        description={aboutStory.subheadline}
        image={siteImages.aboutGrowth}
        imageAlt="A golden path from a compass, lotus, and open book toward growth, a rocket, and a target"
        imageFit="contain"
        imageBg="bg-[#f4efe4]"
        brandTitle
      >
        <div className="mt-8 cta-group">
          <Button to="/wealth-framework" size="lg">
            Explore the Framework
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Book a Discovery Call
          </Button>
        </div>
      </PageHero>

      <section className="section-container section-padding">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <SectionHeader
              eyebrow="Our Story"
              title={founderStory.headline}
              description={founderStory.intro}
            />
            <p className="mt-5 text-base leading-relaxed text-text-muted">
              {founderStory.extended}
            </p>
            <blockquote className="mt-6 border-l-4 border-primary/40 pl-5 text-base italic leading-relaxed text-text-muted">
              &ldquo;{founderStory.quote}&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={100} className="space-y-5">
            <div className="group img-frame media-scrub">
              <img
                src={siteImages.heroFamily}
                alt="Purposeful living with 10X Wealth Creators"
                className="img-zoom aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="card card-rich p-7">
              <h3 className="text-lg font-bold text-text">Our values</h3>
              <ul className="mt-5 space-y-3">
                {aboutStory.values.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-text-muted sm:text-base">
                    <span className="check-badge mt-0.5 shrink-0">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="card card-rich p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Vision</p>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                {visionMission.vision}
              </p>
            </Reveal>
            <Reveal delay={80} className="card card-rich p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Mission</p>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                {visionMission.mission}
              </p>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 60} className="stat-card text-center">
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="mt-2 text-sm text-text-muted">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal>
          <SectionHeader
            eyebrow="Mentors"
            title="Guided by experience"
            description="Sampath Kumar leads Holistic Living Mentorship. Dr.Ram Prasad leads Business Startup School. Mindset and business, taught as two courses."
            align="center"
            className="mb-12"
          />
        </Reveal>
        <div className="grid gap-7 md:grid-cols-2">
          {mentors.map((mentor, i) => (
            <Reveal key={mentor.name} delay={i * 80} className="card card-hover overflow-hidden">
              <div className="group relative aspect-[16/10] overflow-hidden">
                <img
                  src={mentorImages[mentor.imageKey]}
                  alt={mentor.name}
                  className="img-zoom h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="text-xl font-bold">{mentor.name}</h3>
                  <p className="text-sm text-white/90">{mentor.role}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {mentor.credentials}
                </p>
                <p className="mt-3 text-base leading-relaxed text-text-muted">{mentor.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href={contact.phoneHref} size="lg">
            Book a Discovery Call
          </Button>
        </div>
      </section>

      <FinalInviteSection className="pb-24 sm:pb-32" />
    </>
  );
}
