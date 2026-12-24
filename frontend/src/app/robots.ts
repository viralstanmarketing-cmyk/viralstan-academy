import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/**
 * Crawler policy. Search + user-triggered AI agents are allowed so the academy
 * can be found and cited by AI search. Training-only crawlers are listed
 * separately: flip ALLOW_AI_TRAINING to false to opt out of model training.
 */
const ALLOW_AI_TRAINING = true;

const SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // ChatGPT user-triggered browsing
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "DuckAssistBot",
  "Applebot",
];

const TRAINING_CRAWLERS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider"];

const PRIVATE_PATHS = ["/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: SEARCH_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
      ALLOW_AI_TRAINING
        ? { userAgent: TRAINING_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS }
        : { userAgent: TRAINING_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
