import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SocialIcons } from "./SocialIcons";
import { getSocialLinks, profile } from "@/data/profile";

type Props = { photo: string | null; campusLogo: string | null };

export function About({ photo, campusLogo }: Props) {
  const edu = profile.education;

  return (
    <section id="about" aria-labelledby="about-title" className="py-16 md:py-28">
      <Container className="grid items-start gap-12 md:grid-cols-[5fr_7fr] md:gap-16">
        <Reveal className="md:sticky md:top-28">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[20px] border border-line bg-hero">
            {photo ? (
              <Image
                src={photo}
                alt={profile.fullName}
                fill
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label={`${profile.fullName} — photo coming soon`}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
              >
                <span className="font-serif text-7xl font-semibold tracking-tight text-ink/85">{profile.initials}</span>
                <span className="text-sm text-muted">Photo coming soon</span>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <SectionHeading index="00" label="About Me" title={profile.about.headline} id="about-title" />
          <div className="mt-6 max-w-[65ch] space-y-4 text-[17px] text-muted">
            {profile.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          {/* Education card */}
          <div className="mt-10 rounded-[20px] border border-line bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="section-label">Education</h3>
              <p className="inline-flex items-center gap-2 text-[13px] text-muted">
                <span className="size-2 rounded-full bg-green" aria-hidden="true" />
                Currently enrolled
              </p>
            </div>

            <div className="mt-5 flex gap-4">
              <div className="relative size-12 shrink-0">
                {campusLogo ? (
                  <Image src={campusLogo} alt="Politeknik Negeri Semarang logo" fill sizes="48px" className="object-contain" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-xl bg-soft font-serif text-lg font-semibold text-ink/70"
                  >
                    P
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-serif text-[22px] font-semibold leading-snug">{edu.institution}</p>
                <p className="mt-1 text-[15px] text-ink/80">{edu.program}</p>
                <p className="mt-1 text-[14px] text-muted">
                  {edu.period} · {edu.semester} · {edu.gpa}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[13px] text-muted">Relevant coursework</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {edu.coursework.map((c) => (
                  <li key={c} className="rounded-full bg-soft px-3 py-1.5 text-[13px] text-ink/75">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={edu.finalProject.href}
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-ink"
            >
              {edu.finalProject.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <p className="mt-3 border-t border-line pt-4 text-[14px] text-muted">{edu.previous}</p>
          </div>

          <p className="mt-6 text-[14px] text-muted">{profile.languages}</p>

          <div className="mt-6">
            <SocialIcons links={getSocialLinks()} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
