import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";
import { profile } from "@/data/profile";

export const alt = `${profile.fullName} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <OgCard eyebrow={profile.role} title={profile.fullName} subtitle={profile.tagline} />,
    size,
  );
}
