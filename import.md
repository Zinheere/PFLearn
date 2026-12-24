Let’s build this properly, one step at a time. We’ll aim for a working VATUSA Academy-style homepage prototype, not a complicated production application.

Our goal is to get:

* A clean academy homepage.
* A navigation bar.
* A sidebar-style learning navigation.
* Module cards populated from Markdown files.
* A basic module viewing page.
* A successful local build so we know everything works.

We’ll use Next.js, TypeScript, Tailwind CSS and Markdown.

1. Create the project

First, make sure you have:

* Node.js⁠￼ installed (LTS version).
* Visual Studio Code⁠￼.
* A terminal.

Open your terminal and run:

npx create-next-app@latest academy

When prompted, choose:

Question	Answer
TypeScript?	Yes
ESLint?	Yes
Tailwind CSS?	Yes
Code inside src/?	No
App Router?	Yes
Turbopack?	Yes
Customize import alias?	No

Then:

cd academy
code .

Start the development server:

npm run dev

Visit:

http://localhost:3000⁠￼

You should see the default Next.js homepage.

Stop the server with Ctrl + C before continuing.

2. Build our file structure

We’re going to separate the application into three main areas:

* app/ — actual website pages.
* components/ — reusable interface elements.
* content/ — your Markdown learning modules.

Create this structure:

academy/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   │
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
├── public/
├── package.json
└── tsconfig.json

You can create these folders and files directly in VS Code’s Explorer.

3. Install Markdown support

We’ll use ordinary Markdown rather than MDX for now. It’s simpler and perfectly suitable for content-only modules.

In the terminal:

npm install gray-matter react-markdown remark-gfm

What these packages do:

Package	Purpose
gray-matter	Reads Markdown metadata
react-markdown	Displays Markdown as webpage content
remark-gfm	Adds tables, task lists and GitHub-style Markdown

4. Create some sample learning content

Create content/modules/introduction.md:

---
title: Introduction to VATSIM
description: An introduction to the virtual aviation network.
category: Fundamentals
order: 1
---
# Introduction to VATSIM
Welcome to the academy.
This module introduces the fundamentals of virtual aviation.
## Learning objectives
By the end of this module, you should understand:
- What VATSIM is
- How the network operates
- The roles of pilots and controllers
## What is VATSIM?
VATSIM is an online network that allows aviation
enthusiasts to simulate real-world aviation operations.
## Summary
You have completed the introduction!

Create content/modules/airspace.md:

---
title: Understanding Airspace
description: Learn the fundamentals of controlled airspace.
category: Fundamentals
order: 2
---
# Understanding Airspace
Airspace is the portion of the atmosphere controlled
by a particular aviation authority.
## Learning objectives
- Understand airspace classifications
- Understand controlled airspace
- Identify basic airspace terminology
## Overview
Airspace classifications define how aircraft operate
within different portions of the sky.

Create content/modules/phraseology.md:

---
title: Aviation Phraseology
description: Introduction to standard aviation communication.
category: Communications
order: 3
---
# Aviation Phraseology
Clear communication is essential in aviation.
## Learning objectives
- Understand standard terminology
- Understand communication structure
- Learn basic aviation phraseology
## Overview
Standard phraseology helps pilots and controllers
communicate consistently.

The important part is the metadata at the top, between the --- markers.

This lets us automatically generate module cards without manually entering their titles and descriptions in our React code.

5. Create the Markdown reader

Create lib/modules.ts:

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

This is our little content engine.

Whenever you add another .md file to the modules folder, the website will automatically discover it.

6. Build the homepage

Let’s start with a dark, professional aviation academy aesthetic.

Think:

* Dark navy background.
* White typography.
* Subtle blue accents.
* Clean cards.
* Minimal navigation.
* Plenty of whitespace.

components/Navbar.tsx

export default function Navbar() {
  return (
    <header className="h-16 border-b border-white/10 px-8 flex items-center justify-between">
      <a href="/" className="font-bold text-lg tracking-tight">
        AVIATION<span className="text-sky-400">ACADEMY</span>
      </a>
      <nav className="flex gap-6 text-sm text-slate-400">
        <a href="/" className="hover:text-white">Home</a>
        <a href="#modules" className="hover:text-white">Modules</a>
        <a href="#about" className="hover:text-white">About</a>
      </nav>
    </header>
  );
}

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

components/Sidebar.tsx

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

app/page.tsx

Replace the existing homepage with:

import Navbar from "@/components/Navbar";
import ModuleCard from "@/components/ModuleCard";
import { getModules } from "@/lib/modules";
export default function Home() {
  const modules = getModules();
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-8 py-20">
        <p className="text-sm font-semibold tracking-widest text-sky-400 uppercase">
          Training and Education
        </p>
        <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight">
          Your journey into aviation starts here.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Develop your aviation knowledge through structured
          learning modules, educational resources and practical
          guidance.
        </p>
        <a
          href="#modules"
          className="inline-block mt-8 rounded-lg bg-sky-500
          px-6 py-3 font-semibold text-slate-950
          hover:bg-sky-400 transition"
        >
          Explore modules →
        </a>
      </section>
      <section
        id="modules"
        className="mx-auto max-w-6xl px-8 pb-20"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Learning modules
          </h2>
          <p className="mt-2 text-slate-400">
            Select a module to begin learning.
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
      <footer
        id="about"
        className="border-t border-white/10 px-8 py-8 text-center text-sm text-slate-500"
      >
        Aviation Academy · Educational Resources
      </footer>
    </main>
  );
}

7. Make the module pages work

Now we want clicking a module card to actually display its Markdown content.

Create app/modules/[slug]/page.tsx:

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

Install the Tailwind typography plugin:

npm install -D @tailwindcss/typography

Then add this to the top of app/globals.css:

@import "tailwindcss";
@plugin "@tailwindcss/typography";

If your existing CSS already has the Tailwind import, replace it rather than adding a duplicate.

8. Test the entire prototype

Now let’s make sure everything actually works.

Run:

npm run dev

Open these URLs:

Homepage

Expected

http://localhost:3000⁠￼

Should show the hero section and three module cards.

Introduction module

Expected

http://localhost:3000/modules/introduction⁠￼

Should render your Markdown content.

Airspace module

Expected

http://localhost:3000/modules/airspace⁠￼

Should render the second module.

Invalid module

Expected

http://localhost:3000/modules/does-not-exist⁠￼

Should return a 404 page.

Run the production checks

Stop the development server and run:

npm run lint

Then:

npm run build

You want both commands to finish without errors.

If they do, you’ve got a functioning prototype with static module generation.

9. What the finished homepage should roughly look like

This is the general visual direction I’d aim for initially. Don’t worry about matching it perfectly yet.

10. Where we go from here

I’d build the next features in this order:

* Improved homepage
    Add a proper hero, featured modules and learning categories.
* Proper academy sidebar
    Persistent navigation with grouped modules and active-page highlighting.
* Module reading experience
    Table of contents, previous/next navigation, styled tables and callout boxes.
* Search
    Search module titles and descriptions without a database.
* Deployment
    Connect GitHub to Vercel and publish the site.

One important architectural decision: keep all your learning content in content/modules/. Your React components should handle presentation, not contain the actual educational material. That separation will make maintaining 50 or even 100 modules much easier.

My recommendation is to get steps 1–8 working before adding anything else. You’ll have a solid foundation without introducing unnecessary infrastructure.