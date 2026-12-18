import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/site-content";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/creations-graphiques",
    "/skills",
    "/experience",
    "/education",
    "/cv",
    "/contact"
  ];
  const projectRoutes = siteContent.fr.projects.map((project) => `/projects/${project.slug}`);
  const lastModified = new Date();

  return [...staticRoutes, ...projectRoutes].map((route) => {
    const changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = route === "" ? "weekly" : "monthly";
    const priority = route === "" ? 1 : route === "/projects" ? 0.9 : 0.6;
    return { url: `${SITE_URL}${route}`, lastModified, changeFrequency, priority };
  });
}
