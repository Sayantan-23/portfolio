import type { MetadataRoute } from "next";
import { listProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";
// Vercel kept serving the old sitemap after revalidatePath, so it also refreshes hourly.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/work` },
    ...(await listProjects()).map((project) => ({
      url: `${siteUrl}/work/${project.slug}`,
      lastModified: new Date(project.updated_at),
    })),
  ];
}
