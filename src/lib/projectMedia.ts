import type { ImageMetadata } from "astro";
import fs from "node:fs";
import path from "node:path";
import type { Lang } from "@/lib/posts";

const shots = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/projects/*.webp",
  { eager: true },
);

/** Project hero/screenshot, preferring the language-specific variant. */
export function getProjectShot(
  slug: string,
  lang: Lang,
): ImageMetadata | undefined {
  const base = `/src/assets/projects/${slug}-show`;
  return shots[`${base}-${lang}.webp`]?.default ?? shots[`${base}.webp`]?.default;
}

const publicImages = path.resolve(process.cwd(), "public", "images");

/** Public URL of the project's app icon, if one exists. */
export function getProjectIcon(slug: string): string | undefined {
  for (const name of [`${slug}-icon-128.webp`, `${slug}-icon.webp`]) {
    if (fs.existsSync(path.join(publicImages, name))) return `/images/${name}`;
  }
  return undefined;
}
