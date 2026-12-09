import { ArrowRight, Download } from "lucide-react";
import { Container } from "./SectionHeading";
import { profile } from "@/data/profile";

export function Hero({ cvAvailable }: { cvAvailable: boolean }) {
  return (
    <section aria-labelledby="hero-title" className="bg-hero pb-16 pt-36 md:pb-24 md:pt-44">
      <Container className="flex flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink/80">
          <span className="size-1.5 rounded-full bg-blue" aria-hidden="true" />
          {profile.availabilityBadge}
        </p>

        <h1
          id="hero-title"
          className="mt-8 max-w-[960px] font-serif text-[40px] font-semibold leading-[1.1] tracking-tight md:text-[64px]"
        >
          {profile.fullName}
          <span className="headline-gradient mt-1 block italic">{profile.role}</span>
        </h1>

        <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-muted">{profile.heroSubtitle}</p>

        <div className="mt-10 flex flex-wrap items-start justify-center gap-3">
          <a
            href="#portfolio"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-white transition-colors duration-200 hover:bg-black/80"
          >
            View My Work <ArrowRight size={16} aria-hidden="true" />
          </a>
          {cvAvailable ? (
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 bg-white px-7 text-sm font-medium transition-colors duration-200 hover:border-ink"
            >
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          ) : (
            <span className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                disabled
                aria-describedby="cv-note"
                title="CV coming soon"
                className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full border border-line bg-white/60 px-7 text-sm font-medium text-muted"
              >
                <Download size={16} aria-hidden="true" /> Download CV
              </button>
              <span id="cv-note" className="text-xs text-muted">
                CV coming soon
              </span>
            </span>
          )}
        </div>

        <p className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-line bg-white px-5 py-2.5 text-sm text-muted">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            {profile.availabilityStatus}
          </span>
          <span aria-hidden="true" className="text-line">|</span>
          {profile.email ? (
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              {profile.email}
            </a>
          ) : (
            <span>Email coming soon</span>
          )}
          <span aria-hidden="true" className="text-line">|</span>
          <span>{profile.location}</span>
        </p>
      </Container>
    </section>
  );
}
