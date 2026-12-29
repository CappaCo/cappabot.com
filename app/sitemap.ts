import type { MetadataRoute } from "next";

import { info } from "@/lib/info.ts";

type Entry = {
    slug: string;
    priority?: number;
};
type SitemapEntry = MetadataRoute.Sitemap[number];

const entries: Entry[] = [
    { slug: "", priority: 1 },
    { slug: "/about" },
    { slug: "/projects" },
    { slug: "/contact" },
    { slug: "/status" },
];

const generatedSitemap: MetadataRoute.Sitemap = entries.map(transform);

function transform(entry: Entry): SitemapEntry {
    return {
        ...entry,
        url: info.publicUrl + entry.slug,
    };
}

export default function sitemap(): MetadataRoute.Sitemap {
    return generatedSitemap;
}
