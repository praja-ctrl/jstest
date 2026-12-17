import { promises as fs } from "fs";
import path from "path";
import type { Content } from "./types";

const FILE = path.join(process.cwd(), "data", "content.json");

export async function readContent(): Promise<Content> {
  const raw = await fs.readFile(FILE, "utf8");
  return JSON.parse(raw) as Content;
}

export async function writeContent(content: Content): Promise<void> {
  // atomic write: temp file then rename
  const tmp = FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(content, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

export function slugify(s: string): string {
  return (
    s
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "post"
  );
}
