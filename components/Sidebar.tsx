import Link from "next/link";
import type { Module } from "@/lib/modules";
export default function Sidebar({
  modules,
}: {
  modules: Module[];
}) {
  return (
    <aside className="w-64 shrink-0 border-r border-white/10 p-6">
      <p className="text-xs uppercase tracking-widest text-slate-500 mb-5">
        Learning centre
      </p>
      <div className="space-y-2">
        {modules.map((module) => (
          <Link
            key={module.slug}
            href={`/modules/${module.slug}`}
            className="block rounded-lg px-3 py-2 text-sm
            text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            {module.title}
          </Link>
        ))}
      </div>
    </aside>
  );
}