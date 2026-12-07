import Button from "./ui/Button";
import SectionHeader from "./ui/SectionHeader";
import { contact, enrollPath } from "../data/siteContent";
import { siteImages } from "../data/siteImages";

export default function FinalInviteSection({ className = "" }) {
  return (
    <section className={`section-container section-padding ${className}`}>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
        <img
          src={siteImages.heroFamily}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220]/94 via-[#0b1220]/88 to-[#1a2336]/82" />
        <div className="hero-orb left-[-3rem] top-8 h-40 w-40 bg-primary/30" />
        <div className="hero-orb anim-float-delayed bottom-0 right-[-2rem] h-48 w-48 bg-[#1a5f8f]/30" />

        <div className="relative z-[1] px-6 py-12 text-center sm:px-10 sm:py-16 lg:px-16">
          <SectionHeader
            eyebrow="Ready to Begin?"
            title="Start free. Learn with us. Enroll when you're ready."
            description="Join the community, explore the framework, or book a call — and become a member when the time feels right."
            align="center"
            onDark
          />
          <div className="cta-group mt-10 justify-center">
            <Button href={contact.whatsappGroup} size="lg">
              Join the Community
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              size="lg"
              className="border-white/30 bg-white/10 text-white backdrop-blur-md hover:border-white/50 hover:bg-white/18"
            >
              Book a Discovery Call
            </Button>
            <Button
              to={enrollPath}
              variant="ghost"
              size="lg"
              className="text-[#e6c35a] hover:bg-white/10"
            >
              Become a Member
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
