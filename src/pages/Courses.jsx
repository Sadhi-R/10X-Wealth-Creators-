import CourseCard from "../components/CourseCard";
import FinalInviteSection from "../components/FinalInviteSection";
import ThemeCard from "../components/ThemeCard";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import { courses, featuredThemes } from "../data/courses";
import { enrollPath, featuredPrograms, pageMeta } from "../data/siteContent";
import { siteImages } from "../data/siteImages";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Courses() {
  usePageMeta(pageMeta.courses);

  return (
    <>
      <PageHero
        eyebrow="Two main courses"
        title="Holistic Living Mentorship and Business Startup School"
        description="Mindset and business, taught as equals. Holistic Living Mentorship covers advanced NLP techniques, psychology, and growth mindset with Sampath Kumar. Business Startup School is business mentorship with Dr.Ram Prasad, Engineers Business Mentor."
        image={siteImages.sectionBusiness}
        imageAlt="Business Startup School collaboration"
      >
        <div className="mt-8 cta-group">
          <Button to="/wealth-framework" size="lg">
            See the Framework
          </Button>
          <Button to={enrollPath} variant="secondary" size="lg">
            View Membership Plans
          </Button>
        </div>
      </PageHero>

      <section className="section-container section-padding">
        <div className="grid gap-8 lg:grid-cols-2">
          {featuredThemes.map((theme, i) => (
            <Reveal key={theme.slug} delay={i * 80}>
              <ThemeCard theme={theme} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <Reveal>
            <SectionHeader
              eyebrow="Related experiences"
              title="Also connected to 10X Wealth Creators"
              description="Magical Mornings and Dhruva sit beside the two main courses. The courses themselves are Holistic Living Mentorship and Business Startup School."
              className="mb-8"
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredPrograms.map((program, i) => (
              <Reveal
                key={program.id}
                delay={i * 60}
                as="a"
                href={program.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover card-rich p-7"
              >
                <span className="badge w-fit">{program.badge}</span>
                <h3 className="mt-3 text-xl font-bold text-text">{program.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{program.tagline}</p>
                <p className="mt-3 text-base text-text-muted">{program.description}</p>
                <span className="mt-5 inline-block text-sm font-bold text-primary">
                  {program.cta} →
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal>
          <SectionHeader
            eyebrow="Inside the two courses"
            title="Sessions you go deeper with"
            description="Emotional clarity, self-discovery, abundance, and practical tools — sessions inside Holistic Living Mentorship and Business Startup School."
            className="mb-10"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {courses.filter((course) => !course.featured).map((course, i) => (
            <Reveal key={course.slug} delay={i * 50}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button to={enrollPath} size="lg">
            View Membership Plans
          </Button>
          <Button to="/faq" variant="secondary" size="lg">
            Read FAQs
          </Button>
        </div>
      </section>

      <FinalInviteSection className="pb-24 sm:pb-32" />
    </>
  );
}
