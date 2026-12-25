import Link from "next/link";
import Navbar from "@/components/Navbar";
import ModuleCard from "@/components/ModuleCard";
import { getPilotModules } from "@/lib/pilotModules";
export default function Home() {
    const modules = getPilotModules();
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />
            <section
                className="relative flex min-h-[480] items-center bg-cover bg-center"
                style={{
                    backgroundImage: "url('/about.png')",
                }}
            >
                <div className="absolute inset-0 bg-background/90" />
                <div className="relative z-10 mx-auto px-6 py-24 text-center">
                    <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                        Thank you for using PFLearn! If you found this you are very lucky and I wish you happy learning.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                        Handmade website and resources, unaffiliated with PFATC.
                    </p>
                </div>
            </section>
            {/* Footer */}
            <footer
                id="about"
                className="border-t border-border px-6 py-8 text-center text-sm text-muted"
            >
                PFLearn · <Link href="https://discord.gg/yugydAAVgZ" className="underline transition hover:text-foreground">Dev Discord</Link> · Not affilliated with PFATC · Made with ❤️ by <Link href="https://zinheere.com" className="underline transition hover:text-foreground">Zinheere</Link>
            </footer>
        </main>
    );
}