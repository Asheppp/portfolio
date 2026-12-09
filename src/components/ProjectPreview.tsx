import Image from "next/image";

type Props = {
  src: string | null;
  title: string;
  sizes: string;
  className?: string;
  /** "20" (default) for standalone previews, "14" for the inset frame inside a card. */
  radius?: "20" | "14";
  /** Zoom to 1.03 when an ancestor with class "group" is hovered. */
  hoverZoom?: boolean;
  preload?: boolean;
};

/** 16:10 project preview with a calm placeholder until /projects/<slug>.webp exists. */
export function ProjectPreview({
  src,
  title,
  sizes,
  className = "",
  radius = "20",
  hoverZoom = false,
  preload = false,
}: Props) {
  const zoom = hoverZoom ? "transition-transform duration-300 ease-out group-hover:scale-[1.03]" : "";
  const rounding = radius === "14" ? "rounded-[14px]" : "rounded-[20px]";
  return (
    <div className={`relative aspect-[16/10] overflow-hidden border border-line bg-soft ${rounding} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={`Preview of ${title}`}
          fill
          sizes={sizes}
          preload={preload}
          className={`object-cover ${zoom}`}
        />
      ) : (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center ${zoom}`}
          role="img"
          aria-label={`${title} — preview coming soon`}
        >
          <span className="font-serif text-2xl font-semibold text-ink/80 md:text-[28px]">{title}</span>
          <span className="text-sm text-ink/65">Preview coming soon</span>
        </div>
      )}
    </div>
  );
}
