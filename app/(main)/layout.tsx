import type { Metadata } from "next";

import { info } from "@/lib/info.ts";
import { Nav } from "./_components/Nav.tsx";
import { Footer } from "./_components/Footer.tsx";

export const metadata: Metadata = {
    metadataBase: new URL(info.publicUrl),
    title: {
        default: "CappaBot",
        template: "%s | CappaBot",
    },
    // Next.js fills in the title and description from each page
    openGraph: {
        type: "website",
        siteName: "CappaBot",
        images: {
            url: "/images/projects/cappabot.com.png",
            width: 1920,
            height: 1080,
            alt: "The cappabot.com home page",
        },
    },
};

export default function MainLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <header className="flex flex-row sm:p-4 fixed w-full z-100">
                <Nav />
            </header>
            {children}
            <Footer />
        </>
    );
}
