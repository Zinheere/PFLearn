import Link from "next/link";
import type { Module } from "@/lib/modules";
export default function ModuleCard({
  module,
}: {
  module: Module;
}) {
  return (
    <Link
      href={`/modules/${module.slug}`}
      className="group rounded-xl border border-white/10
      bg-slate-900 p-6 hover:border-sky-400/50
      transition-colors"
    >
      <p className="text-xs uppercase tracking-widest text-sky-400">
        {module.category}
      </p>
      <h3 className="mt-4 text-xl font-semibold text-white">
        {module.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">
        {module.description}
      </p>
      <div className="mt-6 text-sm text-sky-400">
        Explore module →
      </div>
    </Link>
  );
}