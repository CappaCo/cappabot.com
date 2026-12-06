import { Title } from "@/app/(main)/_components/Title.tsx";

export default function About() {
    return (
        <>
            <section className="text-center p-10 pt-30 border-b-2 border-neutral-600">
                <Title>About</Title>
            </section>
            <section className="p-4 bg-neutral-800 text-center">
                <p>
                    About page
                </p>
            </section>
        </>
    );
}
