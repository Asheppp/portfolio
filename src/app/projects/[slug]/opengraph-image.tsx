import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";
import { getProject } from "@/data/projects";

export const alt = "Ihsan Dev project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return new ImageResponse(
    <OgCard
      eyebrow={project ? `Case study · ${project.categoryLabel}` : "Case study"}
      title={project?.title ?? "Ihsan Dev"}
      subtitle={project?.description ?? ""}
    />,
    size,
  );
}
