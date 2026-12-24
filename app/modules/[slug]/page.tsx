import { getModule, getModules } from "@/lib/modules";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/Navbar";
export function generateStaticParams() {
  return getModules().map((module) => ({
    slug: module.slug,
  }));
}
export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const module = getModule(slug);
  if (!module) {
    notFound();
  }
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <article className="mx-auto max-w-3xl px-8 py-16">
        <p className="text-sm uppercase tracking-widest text-sky-400">
          {module.category}
        </p>
        <h1 className="mt-4 text-4xl font-bold">
          {module.title}
        </h1>
        <p className="mt-4 text-slate-400">
          {module.description}
        </p>
        <div className="prose prose-invert prose-slate mt-12 max-w-none prose-headings:font-semibold prose-a:text-sky-400">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {module.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}