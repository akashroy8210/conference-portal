export const dynamic = "force-static";
import { conference } from "@/content/conference";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/committee",
    "/committee/technical-program",
    "/proceedings",
    "/speakers",
    "/schedule",
    "/workshops",
    "/workshops-and-tutorials",
    "/registration",
    "/accommodation",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${conference.url}${route}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : route === "/about" ? 0.8 : 0.6,
  }));
}
