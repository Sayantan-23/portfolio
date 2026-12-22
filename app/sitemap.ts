import type { MetadataRoute } from "next";
import { listProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/work` },
    ...(await listProjects()).map((project) => ({
      url: `${siteUrl}/work/${project.id}`,
      lastModified: new Date(project.updated_at),
    })),
  ];
}
