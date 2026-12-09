import { Container, SectionHeading } from "./SectionHeading";
import { skills, softSkills } from "@/data/skills";

export function Skills() {
  const chip = (s: string, duplicate: boolean) => (
    <li
      key={`${s}-${duplicate ? "b" : "a"}`}
      aria-hidden={duplicate || undefined}
      className={`shrink-0 pr-3 ${duplicate ? "marquee-duplicate" : ""}`}
    >
      <span className="inline-flex items-center rounded-full bg-soft px-5 py-2.5 text-[15px] text-ink/70">{s}</span>
    </li>
  );

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line py-16 md:py-24">
      <Container>
        <SectionHeading index="03" label="Skills & Tools" />
        <h2 id="skills-title" className="sr-only">
          Skills and tools
        </h2>
      </Container>
      <div className="marquee mt-8 overflow-hidden" tabIndex={0} role="region" aria-label="Skills list">
        <ul className="marquee-track py-1" style={{ ["--marquee-duration" as string]: "45s" }}>
          {skills.map((s) => chip(s, false))}
          {skills.map((s) => chip(s, true))}
        </ul>
      </div>
      <Container>
        <p className="mt-8 text-[14px] text-muted">Also: {softSkills.join(" · ")}</p>
      </Container>
    </section>
  );
}
