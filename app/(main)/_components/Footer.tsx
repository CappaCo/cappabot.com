import { borderColor } from "@/app/(main)/styles.tsx";

export function Footer() {
    return (
        <footer className={`border-t-2 ${borderColor} text-center`}>
            <div className="flex justify-evenly p-16 pb-4">
                <div>
                    <FooterHeader>Other links</FooterHeader>
                    <ul>
                        <li>
                            <FooterLink href="/status">Status</FooterLink>
                        </li>
                    </ul>
                </div>
                <div>
                    <FooterHeader>Socials</FooterHeader>
                    <ul>
                        <li>
                            <FooterExternalLink href="https://github.com/CappaBot1">
                                GitHub
                            </FooterExternalLink>
                        </li>
                        <li>
                            <FooterExternalLink href="https://discord.gg/HxThbHWG46">
                                Discord
                            </FooterExternalLink>
                        </li>
                        <li>
                            <FooterExternalLink href="https://www.youtube.com/@CappaBot">
                                YouTube
                            </FooterExternalLink>
                        </li>
                        <li>
                            <FooterExternalLink href="https://www.instagram.com/cappabot1/">
                                Instagram
                            </FooterExternalLink>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="p-8">
                <span className="font-[sans-serif]">&copy;</span> 2026 CappaBot
            </div>
        </footer>
    );
}

function FooterHeader({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="font-bold text-xl">
            {children}
        </h3>
    );
}

function FooterLink(
    { href, children }: { href: string; children: React.ReactNode },
) {
    return (
        <a
            href={href}
            className="hover:underline"
        >
            {children}
        </a>
    );
}

function FooterExternalLink(
    { href, children }: { href: string; children: React.ReactNode },
) {
    return (
        <a
            href={href}
            className="hover:underline"
            target="_blank"
            rel="noopener noreferrer"
        >
            {children}
        </a>
    );
}
