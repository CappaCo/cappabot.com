export function Profile({ tech = false }: { tech?: boolean }) {
    return (
        <>
            <section id="profile">
                <h2>Profile</h2>
                {tech
                    ? (
                        <a href="https://github.com/CappaBot1" target="_blank">
                            github.com/CappaBot1
                        </a>
                    )
                    : null}
                <p>
                    A friendly, considerate and motivated recent school leaver
                    with a strong academic background and a genuine interest in
                    helping others. Known for being reliable, approachable and
                    supportive of classmates, with experience working
                    collaboratively on school projects and events. A quick
                    learner who takes pride in doing tasks well, communicating
                    respectfully and taking responsibility.
                </p>
                <p>
                    {tech
                        ? "Seeking a junior or entry level position in a tech company"
                        : "Seeking a local entry-level position"}{" "}
                    with availability for weekend and casual work alongside
                    future university studies at the University of Auckland.
                </p>
            </section>
        </>
    );
}
