Absolutely. Let’s standardise the entire TSX side of PF Learn so every component uses your CSS variables, your hero.png, and your SVG logo.

We’ll use the following files.

1. Final file structure

pflearn/
├── app/
│   ├── favicon.svg
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── modules/
│       └── [slug]/
│           └── page.tsx
│
├── components/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   └── ModuleCard.tsx
│
├── content/
│   └── modules/
│       ├── introduction.md
│       ├── airspace.md
│       └── phraseology.md
│
├── lib/
│   └── modules.ts
│
└── public/
    └── hero.png

2. Navbar.tsx

This includes your small SVG logo in the top-left corner.

components/Navbar.tsx

import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <header className="h-16 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/favicon.svg"
            alt="PF Learn logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-sm font-bold tracking-wider text-foreground">
            PF<span className="text-primary">LEARN</span>
          </span>
        </Link>
        <nav className="flex items-center gap-7 text-sm text-muted">
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <Link href="/#modules" className="transition hover:text-foreground">
            Modules
          </Link>
          <Link href="/#about" className="transition hover:text-foreground">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}

Important: Your app/favicon.svg is accessible at /favicon.svg, so you don’t need to move it into public.

3. ModuleCard.tsx

components/ModuleCard.tsx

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
        Explore module
        <span className="ml-2 transition group-hover:ml-3">→</span>
      </div>
    </Link>
  );
}

4. Sidebar.tsx

components/Sidebar.tsx

import Link from "next/link";
import type { Module } from "@/lib/modules";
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
            href={`/modules/${module.slug}`}
            className="block rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface-hover hover:text-foreground"
          >
            {module.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

5. Homepage

This is where we use your hero.png.

app/page.tsx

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

6. Dynamic module page

app/modules/[slug]/page.tsx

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

7. Root layout

app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PF Learn | Aviation Education",
  description: "Structured aviation learning and educational resources.",
  icons: {
    icon: "/favicon.svg",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

8. Your content engine

Keep your existing lib/modules.ts from earlier:

import fs from "fs";
import path from "path";
import matter from "gray-matter";
const contentDirectory = path.join(
  process.cwd(),
  "content/modules"
);
export type Module = {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
  content: string;
};
export function getModules(): Module[] {
  const files = fs.readdirSync(contentDirectory);
  return files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(".md", "");
      const fullPath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      return {
        slug,
        title: data.title,
        description: data.description,
        category: data.category,
        order: data.order ?? 999,
        content,
      };
    })
    .sort((a, b) => a.order - b.order);
}
export function getModule(slug: string) {
  return getModules().find((module) => module.slug === slug);
}

9. Final checks

Run:

npm run dev

Check these pages:

URL	Expected
localhost:3000	Homepage with hero
localhost:3000/modules/introduction	Introduction
localhost:3000/modules/airspace	Airspace
localhost:3000/modules/phraseology	Phraseology

Then run:

npm run build

All React components now use your central theme variables. Your logo is shared through the navbar, and your hero image is served from public.

Small note: Since you’re using app/favicon.svg, Next.js may also automatically use it as the browser tab icon. That’s separate from displaying it in the navbar.

Next, I’d give PF Learn a proper academy-style layout with a persistent left sidebar, category groupings and a more polished module catalogue.