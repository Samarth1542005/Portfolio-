import { origin } from "@/lib/origin";
import { projects } from "@/data/projects";
export default function sitemap() {
  return origin
    ? ["/", ...projects.map((p) => "/projects/" + p.slug)].map((path) => ({
        url: new URL(path, origin).href,
      }))
    : [];
}
