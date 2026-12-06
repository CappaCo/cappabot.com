import { Nav } from "./_components/Nav";
import { Footer } from "./_components/Footer";

export default function MainLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <header className="flex flex-row sm:p-4 fixed w-full z-100">
                <Nav />
            </header>
            {children}
            <Footer />
        </>
    );
}
