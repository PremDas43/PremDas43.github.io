import type { MetadataRoute } from "next"
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://premdas43.github.io"
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/blog/`, lastModified: new Date() },
  ]
}