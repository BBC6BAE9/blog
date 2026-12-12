import type { CollectionEntry } from "astro:content";
import { defaultLocale, getMessages, localizedPath, type Locale } from "@/i18n";

export type Project = CollectionEntry<"portfolio">;

export const projectSlug = (project: Project) =>
  project.data.translationKey ?? project.id.replace(/\/index(?:\.[^/]+)?$/, "");

export const projectHref = (project: Project, locale: Locale = defaultLocale) =>
  localizedPath(locale, `/portfolio/${projectSlug(project)}/`);

export const projectIdentity = (project: Project) => `blog/portfolio/${projectSlug(project)}/`;

export const byNewestProject = (a: Project, b: Project) =>
  b.data.date.getTime() - a.data.date.getTime();

export const visibleProjects = (projects: Project[], locale?: Locale) =>
  projects
    .filter(
      (project) =>
        !project.data.draft &&
        project.data.date.getTime() <= Date.now() &&
        (!locale || project.data.language === locale),
    )
    .sort(byNewestProject);

export const projectReadingMinutes = (project: Project) => {
  const body = project.body ?? "";
  const chineseCharacters = body.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = body
    .replace(/\p{Script=Han}/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(chineseCharacters / 400 + words / 220));
};

export const projectReadingLabel = (project: Project, locale: Locale = defaultLocale) =>
  getMessages(locale).post.readingMinutes(projectReadingMinutes(project));

export const getAdjacentProjects = (projects: Project[], current: Project) => {
  const ordered = visibleProjects(projects);
  const index = ordered.findIndex((project) => project.id === current.id);

  return {
    newer: index > 0 ? ordered[index - 1] : undefined,
    older: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : undefined,
  };
};
