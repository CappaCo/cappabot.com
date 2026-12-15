import { Google_Sans } from "next/font/google";

export const titleFont = Google_Sans({
    subsets: ["latin"],
    weight: "500",
    fallback: ["sans-serif"],
    //adjustFontFallback: false,
});

export function Title({ children }: { children: React.ReactNode }) {
    return (
        <h1
            className={`${titleFont.className} text-7xl sm:text-8xl md:text-9xl tracking-tighter`}
        >
            {children}
        </h1>
    );
}
