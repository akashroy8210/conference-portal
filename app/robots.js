import { conference } from "@/content/conference";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${conference.url}/sitemap.xml`,
    host: conference.url,
  };
}
