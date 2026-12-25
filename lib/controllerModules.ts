import fs from "fs";
import path from "path";
import matter from "gray-matter";
const contentDirectory = path.join(
  process.cwd(),
  "content/controllerModules"
);
export type Module = {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
  content: string;
};
export function getControllerModules(): Module[] {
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
export function getControllerModule(slug: string) {
  return getControllerModules().find((module) => module.slug === slug);
}