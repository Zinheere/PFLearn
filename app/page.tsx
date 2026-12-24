import Navbar from "@/components/Navbar";
import ModuleCard from "@/components/ModuleCard";
import { getModules } from "@/lib/modules";
export default function Home() {
  const modules = getModules();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      {/* Hero */}
      <section
        className="relative flex min-h-[480px] items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-background/75" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            PF Learn · Education
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Your aviation journey starts here.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Develop your aviation knowledge through structured
            learning modules, educational resources and practical
            guidance.
          </p>
          <a
            href="#modules"
            className="mt-9 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-background transition hover:bg-primary-hover"
          >
            Explore modules →
          </a>
        </div>
      </section>
      {/* Modules */}
      <section
        id="modules"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Start learning
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Learning modules
          </h2>
          <p className="mt-3 text-muted">
            Explore our available educational resources.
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
      {/* Footer */}
      <footer
        id="about"
        className="border-t border-border px-6 py-8 text-center text-sm text-muted"
      >
        PF Learn · Educational Resources
      </footer>
    </main>
  );
}