import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/ProjectPreview";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { projectPreview } from "@/lib/assets";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      url: `/projects/${project.slug}`,
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const preview = projectPreview(project.slug);
  const { prev, next } = getAdjacentProjects(project.slug);

  const meta = [
    { label: "Role", value: project.role || "To be added" },
    { label: "Stack", value: project.stack.length ? project.stack.join(", ") : "Coming soon" },
    { label: "Period / Status", value: project.status },
  ];

  const sections = [
    { title: "The problem", body: project.caseStudy.problem },
    { title: "The approach", body: project.caseStudy.approach },
    { title: "The result", body: project.caseStudy.result },
  ];

  return (
    <article className="pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto w-full max-w-[760px] px-5 md:px-8">
        <Link
          href="/#portfolio"
          className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>

        <p className="section-label mt-8">{project.categoryLabel}</p>
        <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] tracking-tight md:text-[56px]">
          {project.title}
        </h1>
        <p className="mt-5 text-lg text-muted">{project.description}</p>

        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="section-label !text-[11px]">{m.label}</dt>
              <dd className="mt-1.5 text-[15px]">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto mt-12 w-full max-w-[1040px] px-5 md:px-8">
        <ProjectPreview src={preview} title={project.title} sizes="(min-width: 1040px) 1040px, 100vw" preload />
      </div>

      <div className="mx-auto mt-16 w-full max-w-[760px] px-5 md:px-8">
        {project.metrics.length > 0 && (
          <p className="text-sm text-muted">{project.metrics.join(" · ")}</p>
        )}

        {sections.map((s) => (
          <section key={s.title} className="mt-12">
            <h2 className="font-serif text-[28px] font-semibold md:text-[32px]">{s.title}</h2>
            {s.body.length > 0 ? (
              <div className="mt-4 space-y-4 text-[17px] leading-[1.7] text-ink/80">
                {s.body.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-[15px] text-muted">Details coming soon.</p>
            )}
          </section>
        ))}

        {project.caseStudy.pending && (
          <p className="mt-10 rounded-[20px] border border-dashed border-line bg-hero/60 px-6 py-5 text-[15px] text-muted">
            <span className="font-medium text-ink">Still to come: </span>
            {project.caseStudy.pending}
          </p>
        )}

        <section className="mt-12">
          <h2 className="section-label">Stack</h2>
          {project.stack.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full bg-soft px-4 py-2 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-[15px] text-muted">Stack coming soon.</p>
          )}
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-6 text-sm font-medium text-white hover:bg-black/80"
            >
              Live Demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full bg-soft px-6 text-sm text-muted">
              {project.demoNote || "Demo coming soon"}
            </span>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-6 text-sm font-medium hover:border-ink"
            >
              Repository <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full bg-soft px-6 text-sm text-muted">
              {project.repoNote || "Repository coming soon"}
            </span>
          )}
        </div>
        {project.repoUrl && project.repoNote && <p className="mt-3 text-sm text-muted">{project.repoNote}</p>}
      </div>

      {project.demoUrl && (
        <section aria-labelledby="live-preview" className="mx-auto mt-16 w-full max-w-[1040px] px-5 md:px-8">
          <h2 id="live-preview" className="font-serif text-[28px] font-semibold md:text-[32px]">
            Live preview
          </h2>
          <div className="mt-5 aspect-[16/10] overflow-hidden rounded-[20px] border border-line bg-soft">
            <iframe
              src={project.demoUrl}
              title={`${project.title} live demo`}
              loading="lazy"
              className="size-full"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            Not loading?{" "}
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
              Open the demo in a new tab
            </a>
            .
          </p>
        </section>
      )}

      <nav
        aria-label="More projects"
        className="mx-auto mt-20 grid w-full max-w-[1040px] gap-4 px-5 sm:grid-cols-2 md:px-8"
      >
        <Link
          href={`/projects/${prev.slug}`}
          className="group rounded-[20px] border border-line p-6 transition-shadow hover:shadow-[0_16px_40px_rgba(17,17,17,0.08)]"
        >
          <span className="section-label inline-flex items-center gap-2 !text-[11px]">
            <ArrowLeft size={14} aria-hidden="true" /> Previous
          </span>
          <span className="mt-2 block font-serif text-[22px] font-semibold">{prev.title}</span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group rounded-[20px] border border-line p-6 text-right transition-shadow hover:shadow-[0_16px_40px_rgba(17,17,17,0.08)]"
        >
          <span className="section-label inline-flex items-center gap-2 !text-[11px]">
            Next <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className="mt-2 block font-serif text-[22px] font-semibold">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
