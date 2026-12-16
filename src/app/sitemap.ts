import type { MetadataRoute } from "next";
const BASE = "https://mobilebazaar-zeta.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/browse", "/used", "/new", "/brands", "/cities", "/price-guide", "/sell", "/about", "/contact", "/faq", "/how-it-works", "/safety", "/privacy", "/terms", "/delivery", "/refund", "/cancellation"];
  return paths.map((path) => ({ url: BASE + path, changeFrequency: path === "/" || path === "/browse" ? "daily" : "weekly", priority: path === "/" ? 1 : 0.7 }));
}
