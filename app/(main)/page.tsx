import type { Metadata } from "next";
import Link from "next/link";
import { HeroBackground } from "./_components/HeroBackground.tsx";
import { Title } from "@/app/(main)/_components/Title.tsx";
import { linkStyle } from "@/app/(main)/styles.tsx";

export const metadata: Metadata = {
    description:
        "Hey, welcome to my website! Learn a bit about me, check out my projects, or get in touch.",
};

export default function Home() {
    return (
        <>
            <section className="relative overflow-y-hidden text-center border-b-2 border-neutral-400 dark:border-neutral-600">
                <div className="pt-[35svh] pb-[35svh] flex flex-col gap-4">
                    <Title>CappaBot</Title>
                    <p className="text-lg sm:text-xl">
                        <em>aspiring web developer</em>
                    </p>
                </div>
                <div className="absolute top-0 -z-10 w-full h-full">
                    <HeroBackground />
                </div>
            </section>
            <main className="text-center">
                <section className="p-8 sm:p-12 md:p-20 bg-neutral-200 dark:bg-neutral-700">
                    <div className="m-auto md:max-w-180">
                        <h2 className="font-bold text-5xl mb-4">
                            Hey, Welcome to cappabot.com!
                        </h2>
                        <p className={firstSectionPStyle}>
                            This is my website, I hope you like it!
                        </p>
                        <p className={firstSectionPStyle}>
                            Maybe you're here to learn a bit{" "}
                            <Link className={linkStyle} href="/about">
                                about
                            </Link>{" "}
                            me, check out my{" "}
                            <Link className={linkStyle} href="/projects">
                                projects
                            </Link>, or{" "}
                            <Link className={linkStyle} href="/contact">
                                contact
                            </Link>{" "}
                            me
                        </p>
                        <p className={firstSectionPStyle}>
                            Right now, I'm working on my website (you're looking
                            at it now), and searching for employment
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}

const firstSectionPStyle = "mt-1";
