import type { Metadata } from "next";
import Image from "next/image";

import { Title } from "@/app/(main)/_components/Title.tsx";
import PlaceholderImage from "@/public/images/placeholders/1280x720.png";
import { borderColor, linkStyle } from "@/app/(main)/styles.tsx";

// ? add icons to projects
// TODO: add more personal projects

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Stuff I've made, from my personal website to school projects built with friends.",
};

export default function Projects() {
    return (
        <>
            <section
                className={`text-center p-10 pt-30 border-b-2 ${borderColor}`}
            >
                <Title>Projects</Title>
            </section>
            <main className="px-4 py-8 sm:p-8 md:p-16 bg-neutral-200 dark:bg-neutral-800 m-auto">
                <div className="max-w-200 m-auto">
                    <h2 className={h2Style}>Personal projects</h2>
                    <p>These are made solely by me</p>
                    <Project
                        name="cappabot.com"
                        subtitle="2024 - present"
                        link="https://cappabot.com/"
                        description={
                            <p>
                                My personal website, you're looking at it right
                                now!
                                <br />
                                You can learn more about the history of it in
                                the{" "}
                                <a
                                    href="/about#this-website"
                                    className={linkStyle}
                                >
                                    about
                                </a>{" "}
                                page.
                            </p>
                        }
                    />
                    {
                        /* <Project
                        name="CappaOS - NixOS"
                        subtitle="2026"
                        link="https://github.com/CappaBot1/CappaOS-Nix"
                        description="It's not really an entire independant operating system, more like a collection of default configs that I can share with others"
                    /> */
                    }

                    <h2 className={h2Style}>School projects</h2>
                    <Project
                        name="CappaChat"
                        pretitle="Year 13 - "
                        subtitle="2026 &middot; authors: Casper, Sam, Mike, Noah"
                        link="https://chat.cappabot.com/"
                        description="Real time messaging website using Deno Fresh, PostgreSQL, and Websockets."
                    />
                    <Project
                        name="CappaShare"
                        pretitle="Year 12 - "
                        subtitle="2025 &middot; authors: Casper, Sam, Noah"
                        link="https://share.cappabot.com/"
                        description="Minimalist file sharing website using MySQL and Cloudflare R2 object storage."
                    />
                    <Project
                        name="CappaMart"
                        pretitle="Year 11 - "
                        subtitle="2024 &middot; authors: Casper, Sam, Luke, Noah"
                        link="https://22231Casper.github.io/"
                        description="E-commerce website for buying fake digital assets - custom Deno HTTP server, raw HTML, CSS, JS."
                    />
                </div>
            </main>
        </>
    );
}

const h2Style = "text-4xl mt-8 first:mt-0";
const h3Style = "text-3xl mt-6";
const sectionStyle = "px-4";
const aStyle =
    "underline hover:text-neutral-700 dark:hover:text-neutral-400 active:text-neutral-500 dark:active:text-neutral-400";

async function Project(
    { name, pretitle, subtitle, link, description }: {
        name: string;
        pretitle?: string;
        subtitle: string;
        link: string;
        img?: string;
        description?: string | React.ReactNode;
    },
) {
    let src;
    const importName = `@/public/images/projects/${name}.webp`;

    try {
        src = (await import(importName)).default;
    } catch (error) {
        src = PlaceholderImage;

        if (
            error instanceof Error &&
            error.message === `Cannot find module '${importName}'`
        ) {
            console.warn("warning: using placeholder image for:", name);
        } else {
            throw error;
        }
    }

    return (
        <section className={sectionStyle}>
            <h3 className={h3Style}>
                {pretitle}
                <a
                    href={link}
                    target="_blank"
                    className={aStyle}
                >
                    {name}
                </a>
            </h3>
            <h6>{subtitle}</h6>
            <a
                href={link}
                target="_blank"
                className="block mt-2 brightness-80 hover:brightness-100 focus:brightness-100 transition-[filter,scale] duration-400 hover:scale-101 focus:scale-101 active:scale-102"
            >
                <Image
                    src={src}
                    alt={`${name} preview`}
                    className="rounded-lg md:rounded-2xl"
                />
            </a>
            <div className="mt-2">
                {(() => {
                    if (description === undefined) return null;
                    if (typeof description === "string") {
                        return <p>{description}</p>;
                    }
                    return description;
                })()}
            </div>
        </section>
    );
}
