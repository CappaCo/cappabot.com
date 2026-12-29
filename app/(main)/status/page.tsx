import type { Metadata } from "next";
import { ClientComponentTest } from "@/app/(main)/status/ClientComponentTest.tsx";
import { ApiTest } from "@/app/(main)/status/ApiTest.tsx";
import { borderColor } from "@/app/(main)/styles.tsx";

export const metadata: Metadata = {
    title: "Status",
    description: "A quick check that my website is up and running properly.",
};

export default function Status() {
    return (
        <>
            <section
                className={`text-center p-10 pt-30 border-b-2 ${borderColor}`}
            >
                <h1 className="text-7xl font-bold">Status</h1>
            </section>
            <main className="px-4 py-8 sm:p-8 md:p-16 bg-neutral-200 dark:bg-neutral-800 m-auto">
                <section className="text-center">
                    <p>This page loads 🟢</p>
                    <ClientComponentTest />
                    <ApiTest />
                </section>
            </main>
        </>
    );
}
