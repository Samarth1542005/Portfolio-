import { origin } from "@/lib/origin";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin ? new URL("/sitemap.xml", origin).href : undefined,
  };
}
