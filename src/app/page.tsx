import { Hero } from "@/components/Hero";
import { ProjectMarquee } from "@/components/ProjectMarquee";
import { About } from "@/components/About";
import { SelectedWork } from "@/components/SelectedWork";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { profilePhoto, projectPreview, publicAsset } from "@/lib/assets";
import { profile } from "@/data/profile";

export default function HomePage() {
  const withPreviews = projects.map((p) => ({ ...p, preview: projectPreview(p.slug) }));

  return (
    <>
      <Hero cvAvailable={Boolean(publicAsset(profile.cvPath))} />
      <ProjectMarquee items={withPreviews.map(({ slug, title, preview }) => ({ slug, title, preview }))} />
      <About photo={profilePhoto()} campusLogo={publicAsset(profile.education.logoPath)} />

      <section id="portfolio" aria-labelledby="work-title" className="bg-white py-16 md:py-28">
        <Container>
          <Reveal>
            <SectionHeading index="01" label="Selected Work" title="My Portfolio." id="work-title" />
            <p className="mt-4 max-w-[420px] text-[15px] text-muted">
              Five projects across AI, web, security and games.
            </p>
          </Reveal>
          <SelectedWork projects={withPreviews} />
        </Container>
      </section>

      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
