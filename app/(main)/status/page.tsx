import { ClientComponentTest } from "@/app/(main)/status/ClientComponentTest.tsx";
import { ApiTest } from "@/app/(main)/status/ApiTest.tsx";

export default function Status() {
    return (
        <>
            <section className="text-center p-10 pt-30 border-b-2 border-neutral-600">
                <h1 className="text-7xl font-bold">Status</h1>
            </section>
            <main className="px-4 py-8 sm:p-8 md:p-16 bg-neutral-800 m-auto">
                <section className="text-center">
                    <p>This page loads 🟢</p>
                    <ClientComponentTest />
                    <ApiTest />
                </section>
            </main>
        </>
    );
}
