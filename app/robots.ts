import type { MetadataRoute } from "next";

import { info } from "@/lib/info.ts";

const sitemap = info.publicUrl + "/sitemap.xml";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap,
    };
}
