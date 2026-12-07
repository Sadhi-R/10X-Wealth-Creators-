import Button from "./ui/Button";
import { contact, enrollPath } from "../data/siteContent";

export default function FinalInviteSection({ className = "" }) {
  return (
    <section className={`section-container ${className}`}>
      <div className="relative overflow-hidden rounded-[2rem] border border-[#efe4cc] bg-white px-6 py-12 text-center shadow-[0_18px_44px_rgba(16,25,46,0.06)] sm:px-10 sm:py-16">
        <p className="badge mx-auto mb-5">Ready to Begin?</p>
        <h2 className="font-extrabold tracking-tight text-[#121826] text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08]">
          Start free. Learn with us.
          <span className="mt-1 block text-[#f0a000]">Enroll when you&apos;re ready.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5c6573] sm:text-lg">
          Join the community, explore the framework, or book a call — and become a member when the time feels right.
        </p>
        <div className="cta-group mt-8 justify-center">
          <Button href={contact.whatsappGroup} size="lg">
            Join the Community
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Book a Discovery Call
          </Button>
          <Button to={enrollPath} size="lg" className="btn-navy">
            Become a Member
          </Button>
        </div>
      </div>
    </section>
  );
}
