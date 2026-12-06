import { HeroBackground } from "./_components/HeroBackground";
import { Title } from "@/app/(main)/_components/Title.tsx";

export default function Home() {
    return (
        <>
            <section className="relative overflow-y-hidden text-center border-b-2 border-neutral-600">
                <div className="pt-[35svh] pb-[35svh] flex flex-col gap-4">
                    <Title>CappaBot</Title>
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
        </>
    );
}
