import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://passon.kr/", lastModified: new Date(), priority: 1 },
    { url: "https://passon.kr/login", lastModified: new Date(), priority: 0.5 },
    { url: "https://passon.kr/signup", lastModified: new Date(), priority: 0.5 },
  ];
}
