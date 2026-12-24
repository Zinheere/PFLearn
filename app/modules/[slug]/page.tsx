import Navbar from "@/components/Navbar";
import { getModule, getModules } from "@/lib/modules";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {module.category}
        </p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight">
          {module.title}
        </h1>
        <p className="mt-4 text-lg text-muted">
          {module.description}
        </p>
        <div className="prose prose-invert prose-slate mt-12 max-w-none prose-headings:font-semibold prose-a:text-primary prose-strong:text-foreground">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {module.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}