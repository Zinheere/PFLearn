import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getControllerModule, getControllerModules } from "@/lib/controllerModules";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export function generateStaticParams() {
  return getControllerModules().map((module) => ({
    slug: module.slug,
  }));
}
export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const module = getControllerModule(slug);
  if (!module) {
    notFound();
  }
  const modules = getControllerModules();
  const next = modules[modules.findIndex((m) => m.slug === slug) + 1];
  const prev = modules[modules.findIndex((m) => m.slug === slug) - 1];
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <article className="mx-auto max-w-4xl px-6 py-8">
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
        {prev && (
          <Link
            href={`/controllerModules/${prev.slug}`}
            className="mt-12 inline-block rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary/10 mr-3"
          >
            ← Previous: Module {prev.order}
          </Link>
        )}
        {next && (
          <Link
            href={`/controllerModules/${next.slug}`}
            className="mt-12 inline-block rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary/10"
          >
            Next: Module {next.order} →
          </Link>
        )}
      </article>
      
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