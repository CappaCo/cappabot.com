import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
//import { Inter } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
    title: "CappaBot",
    description: "The official CappaBot website",
};

const defaultFont = Google_Sans({
    subsets: ["latin"],
    fallback: ["sans-serif"],
    //adjustFontFallback: false,
});

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className="h-full dark:bg-black dark:text-white"
        >
            <body className={`${defaultFont.className} min-h-full`}>
                {children}
            </body>
        </html>
    );
}
