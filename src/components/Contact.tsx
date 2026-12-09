import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { EmailButton } from "./EmailButton";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 md:py-32">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <SectionHeading index="04" label="Contact" />
          <h2
            id="contact-title"
            className="mt-6 max-w-[820px] font-serif text-[36px] font-semibold leading-[1.1] tracking-tight md:text-[60px]"
          >
            {profile.contact.headline}
          </h2>
          <p className="mt-6 max-w-[560px] text-lg text-muted">{profile.contact.subline}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <EmailButton email={profile.email} />
            <a
              href={profile.linkedinUrl || profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-6 py-3 text-sm font-medium transition-colors duration-200 hover:border-ink"
            >
              {profile.linkedinUrl ? "Connect on LinkedIn" : "View GitHub"} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
