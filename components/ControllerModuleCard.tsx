import Link from "next/link";
import type { Module } from "@/lib/controllerModules";
export default function ModuleCard({
  module,
}: {
  module: Module;
}) {
  return (
    <Link
      href={`/controllerModules/${module.slug}`}
      className="group rounded-xl border border-border bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-surface-hover"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
        {module.category}
      </p>
      <h3 className="mt-4 text-xl font-semibold text-foreground">
        {module.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted">
        {module.description}
      </p>
      <div className="mt-6 text-sm font-medium text-primary">
        Start Module
        <span className="ml-2 transition group-hover:ml-3">→</span>
      </div>
    </Link>
  );
}