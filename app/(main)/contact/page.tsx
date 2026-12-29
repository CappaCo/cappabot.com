import type { Metadata } from "next";
import { Title } from "@/app/(main)/_components/Title.tsx";
import * as Icons from "@/app/(main)/contact/Icons.tsx";
import { borderColor } from "@/app/(main)/styles.tsx";

// Vectors and icons by <a href="https://www.svgrepo.com" target="_blank">SVG Repo</a>

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Want to get in touch? Here's how to reach me by email or on Discord.",
};

export default function Contact() {
    return (
        <>
            <section
                className={`text-center p-10 pt-30 border-b-2 ${borderColor}`}
            >
                <Title>Contact</Title>
            </section>
            <section className="p-4 bg-neutral-200 dark:bg-neutral-800 text-center">
                <p>
                    You can contact me through email or my discord account
                    @CappaBot, links below!
                </p>
            </section>
            <section className="py-4 sm:p-8 md:p-16 sm:pt-4 md:pt-8 bg-neutral-200 dark:bg-neutral-800">
                <div className="m-auto w-fit grid grid-cols-2 gap-4 sm:gap-8 md:gap-12">
                    <Tile
                        icon={<Icons.Mail />}
                        href="mailto:cappabot@cappabot.com"
                    >
                        <span>cappabot@cappabot.com</span>
                    </Tile>
                    <Tile
                        icon={<Icons.Discord />}
                        href="https://discord.gg/HxThbHWG46"
                    >
                        <span>@CappaBot</span>
                    </Tile>
                    {
                        /* <Tile
                        icon={<Icons.Instagram />}
                        href="https://www.instagram.com/cappabot1/"
                    >
                        <span>cappabot1</span>
                    </Tile>
                    <Tile
                        icon={<Icons.YouTube />}
                        href="https://www.youtube.com/@CappaBot"
                    >
                        <span>@CappaBot</span>
                    </Tile> */
                    }
                </div>
            </section>
        </>
    );
}

function Tile(
    { children, icon, href }: {
        children: React.ReactNode;
        icon: React.ReactNode;
        href: string;
    },
) {
    return (
        <div>
            <a
                href={href}
                rel="noopener noreferrer"
                target="_blank"
                className="text-black dark:text-white p-2 items-center justify-center m-auto w-60 h-60 rounded-2xl flex flex-col bg-neutral-400 dark:bg-neutral-600 hover:bg-neutral-500 focus:bg-neutral-500 active:bg-neutral-600 dark:active:bg-neutral-400 transition-colors"
            >
                <div>
                    {icon}
                </div>
                {children}
            </a>
        </div>
    );
}
