import Link from "next/link";
import type { Module } from "@/lib/pilotModules";
export default function Sidebar({
  modules,
}: {
  modules: Module[];
}) {
  return (
    <aside className="w-64 shrink-0 border-r border-border p-6">
      <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted">
        Learning centre
      </p>
      <nav className="space-y-2">
        {modules.map((module) => (
          <Link
            key={module.slug}
            href={`/pilotModules/${module.slug}`}
            className="block rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface-hover hover:text-foreground"
          >
            {module.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}