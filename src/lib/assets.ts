import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Server-only: returns the public path if the file exists in /public, else null.
 * Lets placeholders swap to real images as soon as the file is dropped in.
 */
export function publicAsset(publicPath: string): string | null {
  const file = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
  return existsSync(file) ? publicPath : null;
}

export function projectPreview(slug: string): string | null {
  return publicAsset(`/projects/${slug}.webp`);
}

export function profilePhoto(): string | null {
  return publicAsset("/me.webp");
}
