import Link from "next/link";
import { ProjectPreview } from "./ProjectPreview";

type Item = { slug: string; title: string; preview: string | null };

/** Slow, endless row of project previews. Pauses on hover/focus; static with reduced motion. */
export function ProjectMarquee({ items }: { items: Item[] }) {
  const tile = (p: Item, duplicate: boolean) => (
    <li key={`${p.slug}-${duplicate ? "b" : "a"}`} className={`w-[300px] shrink-0 pr-5 md:w-[420px] ${duplicate ? "marquee-duplicate" : ""}`} aria-hidden={duplicate || undefined}>
      <Link href={`/projects/${p.slug}`} tabIndex={duplicate ? -1 : undefined} className="group block rounded-[20px]">
        <span className="sr-only">{p.title} case study</span>
        <ProjectPreview src={p.preview} title={p.title} sizes="(min-width: 768px) 420px, 300px" hoverZoom />
      </Link>
    </li>
  );

  return (
    <section aria-label="Project previews" className="bg-hero pb-20 md:pb-28">
      <div className="marquee overflow-hidden" style={{ ["--marquee-duration" as string]: "70s" }}>
        <ul className="marquee-track">
          {items.map((p) => tile(p, false))}
          {items.map((p) => tile(p, true))}
        </ul>
      </div>
    </section>
  );
}
