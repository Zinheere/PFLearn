import Link from "next/link";
import Navbar from "@/components/Navbar";
import PilotModuleCard from "@/components/PilotModuleCard";
import ControllerModuleCard from "@/components/ControllerModuleCard";
import { getPilotModules } from "@/lib/pilotModules";
import { getControllerModules } from "@/lib/controllerModules";
export default function Home() {
  const pilotModules = getPilotModules();
  const controllerModules = getControllerModules();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      {/* Hero */}
      <section
        className="relative flex min-h-[480] items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 pl-[clamp(3rem, 8vw, 12rem)]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Don't be unprepared
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Fly like a pro & communicate with confidence
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Newest and easiest way to learn PFATC and get to flying fast.
          </p>
          <a
            href="#modules"
            className="mt-9 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-background transition hover:bg-primary-hover"
          >
            Start learning →
          </a>
        </div>
      </section>
      {/* Pilot Modules */}
      <section
        id="modules"
        className="mx-auto max-w-7xl px-6 pt-12 pb-5"
      >
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Educational resources
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Pilot modules
          </h2>
          <p className="mt-3 text-muted">
            Easy to follow modules, updated 25/12/26. Length: ~15 minutes
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pilotModules.map((module) => (
            <PilotModuleCard
              key={module.slug}
              module={module}
            />
          ))}
        </div>
      </section>
      {/* Controller Modules */}
      {/* <section
        id=""
        className="mx-auto max-w-7xl px-6 pt-12 pb-5"
      >
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Educational resources
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Controller modules
          </h2>
          <p className="mt-3 text-muted">
            Consise yet comprehensive modules, updated 26/12/26. Length: ~20 minutes
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {controllerModules.map((module) => (
            <ControllerModuleCard
              key={module.slug}
              module={module}
            />
          ))}
        </div>
      </section> */}
      <p className="mt-3 text-foreground text-center text-sm py-5">
        Controller modules for every position, coming soon!
      </p>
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