import { Container, SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { experienceGroups } from "@/data/experience";
import { certifications } from "@/data/certifications";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 md:py-28">
      <Container className="grid gap-10 md:grid-cols-[4fr_8fr] md:gap-16">
        <Reveal className="md:sticky md:top-28 md:self-start">
          <SectionHeading index="02" label="Experience" title="Where I've been building." id="experience-title" />
        </Reveal>

        <div className="space-y-14">
          {experienceGroups.map((group) => (
            <div key={group.title}>
              <h3 className="section-label mb-6">{group.title}</h3>
              <ol className="relative border-l border-line">
                {group.items.map((item, i) => (
                  <Reveal
                    as="li"
                    key={`${item.title}-${item.organization}`}
                    delay={i * 60}
                    className="relative pb-10 pl-8 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5px] top-2 size-[9px] rounded-full ring-4 ring-white ${
                        item.current ? "bg-green" : "bg-gray-300"
                      }`}
                    />
                    <p className="text-[13px] text-muted">
                      {item.period}
                      {item.current && <span className="ml-2">· Ongoing</span>}
                    </p>
                    <h4 className="mt-1 font-serif text-[22px] font-semibold leading-snug">{item.title}</h4>
                    <p className="mt-1 text-[15px] text-ink/80">{item.organization}</p>
                    {item.description && (
                      <p className="mt-2 max-w-[65ch] text-[15px] text-muted">{item.description}</p>
                    )}
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}

          <div>
            <h3 className="section-label mb-6">Certifications</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <Reveal
                  as="li"
                  key={c.name}
                  delay={i * 60}
                  className="rounded-[20px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)]"
                >
                  <p className="font-serif text-[18px] font-semibold leading-snug">{c.name}</p>
                  <p className="mt-1.5 text-[14px] text-muted">
                    {c.issuer} · {c.year}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
