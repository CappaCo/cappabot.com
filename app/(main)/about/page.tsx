import type { Metadata } from "next";
import { Title } from "@/app/(main)/_components/Title.tsx";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";
import { borderColor, linkStyle } from "@/app/(main)/styles.tsx";

export const serifFont = Cormorant_Garamond({
    subsets: ["latin"],
    style: "italic",
    weight: "500",
});

export const metadata: Metadata = {
    title: "About",
    description:
        "A bit about me: who I am, what I'm doing now, and how this website came to be.",
};

export default function About() {
    return (
        <>
            <section
                className={`text-center p-10 pt-30 border-b-2 ${borderColor}`}
            >
                <Title>About</Title>
            </section>
            <main className="p-4 sm:p-8 md:p-16 bg-neutral-200 dark:bg-neutral-800 m-auto">
                <div className="max-w-200 m-auto">
                    <h2 className="text-7xl text-left w-fit">
                        I am<br />
                        <em className={`${serifFont.className}`}>Casper H.</em>
                        <br />
                    </h2>
                    <h3 className="text-3xl text-neutral-700 dark:text-neutral-300 mt-4">
                        (CappaBot)
                    </h3>

                    <section>
                        <h3 className={hStyle}>
                            Personal
                        </h3>
                        <p className={pStyle}>I'm 18 years old</p>
                        <p className={pStyle}>
                            I was born and raised in Auckland, New Zealand
                        </p>
                        <p className={pStyle}>I play video games for fun</p>
                        <p className={pStyle}>
                            I mainly listen to Tame Impala, The Neighbourhood,
                            and Crumb
                        </p>
                    </section>
                    <section>
                        <h3 className={hStyle}>
                            Projects
                        </h3>
                        <p className={pStyle}>
                            If you want to see all of the cool stuff I make,
                            head over to{" "}
                            <Link
                                href="/projects"
                                className={linkStyle}
                            >
                                projects
                            </Link>.
                        </p>
                    </section>
                    <section>
                        <h3 className={hStyle}>
                            What I'm doing now
                        </h3>
                        <p className={pStyle}>
                            Right now I'm focused on developing my coding skills
                            and looking for work.
                        </p>
                        <p className={pStyle}>
                            I'm going to do a Conjoint Bachelor of Science and
                            Bachelor of Commerce at the University of Auckland
                            in 2027, majoring in Computer Science (for the
                            Science component) and Information Systems (for the
                            Commerce component).
                        </p>
                    </section>

                    <section>
                        <h3 className={hStyle} id="this-website">
                            This website
                        </h3>
                        <p className={pStyle}>
                            I got this domain name for my 16th birthday from my
                            Mum ❤️, then I used it to host a couple projects
                            online for fun. In year 12 and 13 I used subdomains
                            for the projects we made in WEB class: CappaShare
                            and CappaChat. Initially, the tech stack for this
                            website was a custom http server I wrote with Deno,
                            but in late 2026 I rewrote it to use{" "}
                            <a
                                href="https://react.dev/"
                                target="_blank"
                                className={linkStyle}
                            >
                                React
                            </a>{" "}
                            and{" "}
                            <a
                                href="https://nextjs.org/"
                                target="_blank"
                                className={linkStyle}
                            >
                                Next.js
                            </a>{" "}
                            (which is what you're seeing now). You can see the
                            whole version history on the{" "}
                            <a
                                href="https://github.com/CappaCo/cappabot.com"
                                target="_blank"
                                className={linkStyle}
                            >
                                GitHub repo
                            </a>.
                        </p>
                    </section>
                </div>
            </main>
        </>
    );
}

const hStyle = "mt-8 text-3xl";
const pStyle = "mt-1";
