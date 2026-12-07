import { Link, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import CheckIcon from "../components/ui/CheckIcon";
import CourseImage from "../components/CourseImage";
import CourseCard from "../components/CourseCard";
import { getCourseBySlug, getSessionsForTheme } from "../data/courses";
import { enrollPath } from "../data/siteContent";
import { usePageMeta } from "../hooks/usePageMeta";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);
  const sessions = course?.featured ? getSessionsForTheme(course.slug) : [];
  const parentTheme = course?.themeSlug ? getCourseBySlug(course.themeSlug) : null;

  usePageMeta({
    title: course?.title ?? "Course Not Found",
    description: course?.shortDescription ?? "The requested course could not be found.",
  });

  if (!course) {
    return (
      <div className="section-container section-padding">
        <h1 className="text-3xl font-bold text-text">Course not found</h1>
        <Button to="/courses" variant="ghost" className="mt-6">
          &larr; Back to Courses
        </Button>
      </div>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hero-pattern opacity-70" />
        <div className="section-container relative section-padding">
        <Link
          to="/courses"
          className="inline-flex text-sm font-semibold text-primary hover:text-primary-hover"
        >
          &larr; Back to Courses
        </Link>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="badge">{course.featured ? "Main course" : "Session inside a main course"}</p>
            <h1 className="font-display mt-6 text-[clamp(2rem,6vw,3.75rem)] font-bold tracking-tight text-text leading-[1.08]">
              {course.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-muted sm:text-xl">
              {course.shortDescription}
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">
              {course.mentor}
            </p>
            {course.pillars?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {course.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="rounded-full border border-primary/25 bg-accent-soft/50 px-3 py-1 text-sm font-medium text-text"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>
            )}
            {parentTheme && (
              <p className="mt-6 text-base text-text-muted">
                Part of{" "}
                <Link
                  to={`/courses/${parentTheme.slug}`}
                  className="font-semibold text-primary hover:text-primary-hover"
                >
                  {parentTheme.title}
                </Link>
              </p>
            )}
          </div>
          <CourseImage
            src={course.image}
            alt={course.title}
            className="aspect-[4/3] rounded-[1.75rem] shadow-[var(--shadow-card)]"
          />
        </div>
        </div>
      </section>

      <div className="section-container section-padding">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-text">
                {course.featured ? "About this course" : "About this session"}
              </h2>
              <div className="mt-5 space-y-5">
                {course.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-lg leading-relaxed text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-text">What you&apos;ll learn</h2>
              <ul className="mt-6 space-y-4">
                {course.learnings.map((item) => (
                  <li key={item} className="card flex gap-4 p-5">
                    <span
                      className="check-badge mt-1 shrink-0"
                      aria-hidden="true"
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-base leading-relaxed text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {sessions.length > 0 && (
              <section className="mt-14">
                <h2 className="text-2xl font-bold text-text">Sessions inside this course</h2>
                <p className="mt-3 text-base leading-relaxed text-text-muted">
                  These sessions go deeper inside {course.title}. The course is the path; the sessions are how you practice it.
                </p>
                <div className="mt-8 grid gap-8">
                  {sessions.map((session) => (
                    <CourseCard key={session.slug} course={session} />
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <div className="card card-rich overflow-hidden p-4 sm:p-5">
              <CourseImage
                src={course.image}
                alt={course.title}
                className="aspect-video rounded-2xl"
              />
              <div className="px-1 pt-5 sm:px-2">
                <h2 className="text-lg font-bold text-text">Mentor</h2>
                <p className="mt-3 text-base text-text-muted">{course.mentor}</p>
              </div>
            </div>

            <div className="card card-rich p-6 sm:p-8">
              <h2 className="text-lg font-bold text-text">Who is this for?</h2>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {course.audience ??
                  "Anyone ready to invest in personal growth and practical skill-building. No prior business or coaching experience required — just openness to learn and apply at your own pace."}
              </p>
            </div>

            <div className="card glossy-panel card-rich border-primary/20 p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Included with membership
              </p>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {course.featured
                  ? "Both main courses — Holistic Living Mentorship and Business Startup School — are included with Silver, Gold, and Diamond membership. Book a discovery call to find the right fit, or compare plans when you are ready."
                  : "This session sits inside one of the two main courses and is included with Silver, Gold, and Diamond membership."}
              </p>
              <Button to={enrollPath} size="lg" className="mt-6 w-full">
                Find Your Plan
              </Button>
              <Button to="/contact" variant="secondary" className="mt-3 w-full">
                Book a Discovery Call
              </Button>
              <Button to="/faq" variant="ghost" className="mt-3 w-full">
                Read FAQs
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
