"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_FILTERS, type Project, type ProjectFilter } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";

export type ProjectWithPreview = Project & { preview: string | null };

export function SelectedWork({ projects }: { projects: ProjectWithPreview[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.filter === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {PROJECT_FILTERS.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`min-h-11 rounded-full border px-5 text-sm transition-colors duration-200 ${
                active ? "border-ink bg-ink text-white" : "border-line bg-white text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

function ProjectCard({ project: p }: { project: ProjectWithPreview }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[20px] border border-line bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_16px_40px_rgba(0,0,0,0.06)]">
      <ProjectPreview
        src={p.preview}
        title={p.title}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        hoverZoom
        radius="14"
      />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <p className="section-label text-[11px]!">{p.categoryLabel}</p>
        <h3 className="mt-2 font-serif text-[22px] font-semibold leading-snug">
          {/* Stretched link: the whole card opens the case study */}
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[20px] after:content-['']">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] text-muted">{p.description}</p>
        <p className="mt-4 text-[13px] text-muted">{p.metrics.length ? p.metrics.join(" · ") : "Details coming soon"}</p>
        <p className="mt-1 text-[13px] text-muted">
          <span className="text-ink/80">My role:</span> {p.role || "To be added"}
        </p>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-5">
          {p.demoUrl ? (
            <a
              href={p.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-full bg-ink px-4 text-sm font-medium text-white transition-colors hover:bg-black/80"
            >
              Live Demo <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full bg-soft px-4 text-xs text-ink/65">
              {p.demoNote || "Demo coming soon"}
            </span>
          )}
          {p.repoUrl ? (
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-ink"
            >
              Repository <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full bg-soft px-4 text-xs text-ink/65">
              {p.repoNote || "Repository coming soon"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
