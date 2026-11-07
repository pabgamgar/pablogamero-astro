import { getCollection, type CollectionEntry } from "astro:content";

export type Lang = "en" | "es";
export type Post = CollectionEntry<"blog" | "blog_es">;
export interface PostProject {
  slug: string;
  name: string;
}

export const postCollection = (lang: Lang) =>
  lang === "es" ? ("blog_es" as const) : ("blog" as const);
export const projectCollection = (lang: Lang) =>
  lang === "es" ? ("proyectos" as const) : ("projects" as const);

export const postHref = (lang: Lang, id: string) =>
  `${lang === "es" ? "/es/blog" : "/blog"}/${id}`;
export const projectHref = (lang: Lang, slug: string) =>
  `${lang === "es" ? "/es/proyectos" : "/projects"}/${slug}`;

/** Published posts for a language, newest first. */
export async function getSortedPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(postCollection(lang), ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postProjectSlugs(post: Post): string[] {
  const slugs = [post.data.project, ...(post.data.projects ?? [])].filter(
    (slug): slug is string => Boolean(slug),
  );
  return [...new Set(slugs)];
}

/** Resolve a post's project slugs to display names for the given language. */
export async function getProjectNames(lang: Lang): Promise<Map<string, string>> {
  const projects = await getCollection(projectCollection(lang));
  return new Map(projects.map((p) => [p.id, p.data.name]));
}

export function postProjects(post: Post, names: Map<string, string>): PostProject[] {
  return postProjectSlugs(post).map((slug) => ({
    slug,
    name: names.get(slug) ?? slug,
  }));
}

export function formatPostDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === "es" ? "es-ES" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
