import type { MetadataRoute } from "next";

const base = "https://" + (process.env.RAILWAY_PUBLIC_DOMAIN ?? "cappabot.com");

type Entry = {
    url: string;
    priority?: number;
};
type SitemapEntry = MetadataRoute.Sitemap[number];

const entries: Entry[] = [
    { url: "", priority: 1 },
    { url: "/about" },
    { url: "/projects" },
    { url: "/contact" },
    { url: "/status" },
];

const generatedSitemap: MetadataRoute.Sitemap = entries.map(transform);

function transform(entry: Entry): SitemapEntry {
    const newEntry = structuredClone(entry);

    newEntry.url = base + entry.url;

    return newEntry;
}

export default function sitemap(): MetadataRoute.Sitemap {
    return generatedSitemap;
}
