import type { MetadataRoute } from "next";

const BASE_URL = "https://smarthub-seven.vercel.app";

const TOOL_SLUGS = [
  "age-calculator",
  "base64-converter",
  "bmi-calculator",
  "calorie-calculator",
  "cgpa-calculator",
  "color-converter",
  "compound-interest-calculator",
  "currency-converter",
  "date-difference",
  "discount-calculator",
  "emi-calculator",
  "json-formatter",
  "percentage-calculator",
  "qr-code-generator",
  "salary-calculator",
  "text-case-converter",
  "tip-calculator",
  "unit-converter",
  "uuid-generator",
  "word-counter",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/about", "/privacy-policy", "/terms", "/contact"].map(
    (path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })
  );

  const toolPages = TOOL_SLUGS.map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...toolPages];
}