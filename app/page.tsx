import { Google_Sans } from "next/font/google";

import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { HeroBackground } from "./HeroBackground";

const titleFont = Google_Sans({
    subsets: ["latin"],
    weight: "500",
    fallback: ["sans-serif"],
    //adjustFontFallback: false,
});

export default function Home() {
    return (
        <>
            <header className="flex flex-row sm:p-4 fixed w-full z-100">
                <Nav />
            </header>
            <section className="relative overflow-y-hidden text-center border-b-2 border-neutral-600">
                <div className="pt-[35svh] pb-[35svh] flex flex-col gap-4">
                    <h1
                        className={`${titleFont.className} text-7xl sm:text-8xl md:text-9xl tracking-tighter`}
                    >
                        CappaBot
                    </h1>
                    <p className="text-lg sm:text-xl">
                        <em>aspiring web developer 🥀</em>
                    </p>
                </div>
                <div className="absolute top-0 -z-10 w-full h-full">
                    <HeroBackground />
                </div>
            </section>
            <main className="text-center">
                {
                    /* <section className="bg-red-900">
                    Carousel with images???
                </section> */
                }
                <section className="py-40 bg-neutral-700">
                    TODO: find something to put here
                </section>
            </main>
            <Footer />
        </>
    );
}
