import { Metadata } from "next";
import { Contact } from "../Contact.tsx";
import { Header } from "../Header.tsx";
import { Work } from "@/app/resume/Work.tsx";
import { Profile } from "@/app/resume/Profile.tsx";

export const metadata: Metadata = {
    title: "Casper Howse - Resume Tech",
};

export default function Page() {
    return (
        <div id="main-grid">
            <Header description="Self taught junior full stack web developer" />

            <aside id="left-section">
                <Contact />

                <section>
                    <h2>Technical Skills</h2>
                    <ul>
                        <li>Next.js & React</li>
                        <li>JavaScript & TypeScript</li>
                        <li>HTML & CSS</li>
                        <li>Deno</li>
                        <li>Linux (Mint, Arch, NixOS)</li>
                        <li>Git & GitHub</li>
                    </ul>
                </section>

                <section>
                    <h2>Tools</h2>
                    <ul>
                        <li>Visual Studio Code</li>
                        <li>Docker (basic)</li>
                        <li>Command line proficiency</li>
                        <li>Railway</li>
                        <li>OBS Studio</li>
                        <li>DaVinci Resolve</li>
                    </ul>
                </section>

                <section>
                    <h2>Additional information</h2>
                    <ul>
                        <li>
                            Self-taught web developer with experience building
                            full-stack applications.
                        </li>
                        <li>
                            Comfortable working with Linux environments and
                            command-line tools.
                        </li>
                        <li>
                            Passionate about technology and continuously
                            developing new skills.
                        </li>
                    </ul>
                </section>
            </aside>

            <main id="right-section">
                <Profile tech />

                <Work />

                <section>
                    <h2>Projects</h2>

                    <article>
                        <h3>cappabot.com</h3>
                        <p className="meta">
                            Next.js &middot; React &middot; Tailwind CSS
                        </p>
                        <p>
                            My own personal website where I show off my projects
                            and experiment with modern web standards
                        </p>
                        <ul>
                            <li>Modern industry standard web stack</li>
                            <li>
                                Managing git branches and GitHub pull requests
                            </li>
                            <li>Automated deployment with railway.com</li>
                        </ul>
                    </article>

                    <article>
                        <h3>CappaChat</h3>
                        <p className="meta">
                            Deno Fresh &middot; Preact &middot; PostgreSQL
                        </p>
                        <ul>
                            <li>
                                Led a collaborative development team using Agile
                                practices to build a real-time messaging
                                application
                            </li>
                            <li>
                                Used Deno Fresh, Preact, and TypeScript to build
                                the application
                            </li>
                            <li>
                                Implemented PostgreSQL database integration with
                                Argon2 password hashing
                            </li>
                        </ul>
                    </article>

                    <article>
                        <h3>CappaShare</h3>
                        <p className="meta">
                            Custom Deno HTTP Server &middot; MySQL &middot;
                            Cloudflare R2 (S3) &middot; HTML &middot; CSS
                        </p>
                        <ul>
                            <li>
                                Collaborated with a development team to build a
                                web-based file-sharing application
                            </li>
                            <li>
                                Integrated MySQL for database management and
                                Cloudflare R2 for object storage
                            </li>
                            <li>
                                Evaluated hosting solutions and selected Railway
                                for deployment
                            </li>
                        </ul>
                    </article>
                </section>

                <section>
                    <h2>Education</h2>
                    <article>
                        <h3>NCEA Level 1, 2, 3</h3>
                        <p>
                            Winner of the Business and Administration Computing
                            Cup, the Stebbing Cup for Physics, and the Year 11
                            IT Cup.
                            <br />
                            Strong focus on digital technologies, collaboration,
                            problem solving, and independent responsibility for
                            learning outcomes.
                        </p>
                    </article>
                </section>
            </main>

            <footer id="footer-section">
                <p>
                    References available on request
                </p>
            </footer>
        </div>
    );
}
