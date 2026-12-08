import Button from "../components/ui/Button";
import FinalInviteSection from "../components/FinalInviteSection";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionHeader from "../components/ui/SectionHeader";
import CheckIcon from "../components/ui/CheckIcon";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  communityContent,
  contact,
  mobileAppUrl,
  pageMeta,
} from "../data/siteContent";
import { siteImages } from "../data/siteImages";

export default function Community() {
  usePageMeta(pageMeta.community);

  return (
    <>
      <PageHero
        eyebrow="Community"
        title={communityContent.headline}
        description={communityContent.description}
        image={siteImages.sectionCommunity}
        imageAlt="Laptop, WhatsApp learning, an open book, and a diamond connected as one learning community"
        imageFit="contain"
      >
        <div className="mt-8 cta-group">
          <Button href={contact.whatsappGroup} size="lg">
            Join WhatsApp Community
          </Button>
          <Button href={mobileAppUrl} variant="secondary" size="lg">
            Download Mobile App
          </Button>
        </div>
      </PageHero>

      <section className="section-container section-padding">
        <Reveal>
          <SectionHeader
            eyebrow="What You Get"
            title="Support at every stage"
            description="Accountability, inspiration, and real connection — not just content."
            className="mb-10"
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {communityContent.highlights.map((item, i) => (
            <Reveal key={item} delay={i * 50} className="card card-hover flex gap-4 p-6">
              <span className="check-badge mt-0.5 shrink-0">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <p className="text-base leading-relaxed text-text-muted">{item}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-alt">
        <div className="section-container section-padding">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="card card-rich p-8">
              <SectionHeader
                eyebrow="WhatsApp"
                title="Stay connected daily"
                description="Updates, peer support, and motivation between live sessions."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={contact.whatsappGroup}>
                  Join on WhatsApp →
                </Button>
                <Button href={contact.whatsappChat} variant="secondary">
                  {contact.whatsappChatLabel}
                </Button>
              </div>
            </Reveal>
            <Reveal delay={80} className="card card-rich p-8">
              <SectionHeader
                eyebrow="Mobile App"
                title="Learn on the go"
                description="Access courses and stay connected from your Android phone."
              />
              <Button href={mobileAppUrl} className="mt-6">
                Get the Android App →
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-container section-padding">
        <Reveal className="overflow-hidden rounded-[2rem]">
          <div className="relative grid items-center gap-8 rounded-[1.75rem] border border-[#efe4cc] bg-white p-8 shadow-[0_16px_40px_rgba(16,25,46,0.06)] sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
            <div>
              <SectionHeader
                eyebrow="Social"
                title="Follow 10X Wealth Creators"
                description="Teachings, inspiration, and community highlights between sessions."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={contact.social.youtube} variant="secondary">
                  YouTube
                </Button>
                <Button href={contact.social.instagram} variant="secondary">
                  Instagram
                </Button>
                <Button href={contact.social.x} variant="secondary">
                  X (Twitter)
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-[1.5rem]">
              <img
                src={siteImages.sectionBusiness}
                alt="Business growth and community collaboration"
                className="img-zoom aspect-[16/11] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </section>

      <FinalInviteSection className="pb-24 sm:pb-32" />
    </>
  );
}
