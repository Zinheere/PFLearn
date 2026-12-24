import Navbar from "@/components/Navbar";
import ModuleCard from "@/components/ModuleCard";
import { getModules } from "@/lib/modules";
export default function Home() {
  const modules = getModules();
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-8 py-20">
        <p className="text-sm font-semibold tracking-widest text-sky-400 uppercase">
          Training and Education
        </p>
        <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight">
          Your journey into aviation starts here.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Develop your aviation knowledge through structured
          learning modules, educational resources and practical
          guidance.
        </p>
        <a
          href="#modules"
          className="inline-block mt-8 rounded-lg bg-sky-500
          px-6 py-3 font-semibold text-slate-950
          hover:bg-sky-400 transition"
        >
          Explore modules →
        </a>
      </section>
      <section
        id="modules"
        className="mx-auto max-w-6xl px-8 pb-20"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Learning modules
          </h2>
          <p className="mt-2 text-slate-400">
            Select a module to begin learning.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <ModuleCard
              key={module.slug}
              module={module}
            />
          ))}
        </div>
      </section>
      <footer
        id="about"
        className="border-t border-white/10 px-8 py-8 text-center text-sm text-slate-500"
      >
        Aviation Academy · Educational Resources
      </footer>
    </main>
  );
}