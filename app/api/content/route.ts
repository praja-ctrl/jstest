import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { readContent, slugify, writeContent } from "@/lib/store";
import type { Content } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await readContent());
}

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function validate(c: unknown): string | null {
  if (!isObj(c)) return "Body must be an object";
  for (const k of ["settings", "hero", "about", "services", "testimonials", "contact"]) {
    if (!isObj(c[k])) return `Missing section: ${k}`;
  }
  if (!Array.isArray(c.posts)) return "posts must be an array";
  if (!Array.isArray((c.services as any).items)) return "services.items must be an array";
  if (!Array.isArray((c.testimonials as any).items)) return "testimonials.items must be an array";
  const color = (c.settings as any).accentColor;
  if (typeof color !== "string" || !/^#[0-9a-fA-F]{6}$/.test(color)) return "accentColor must be a hex colour like #4f46e5";
  return null;
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const err = validate(body);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  const content = body as Content;

  // Make post slugs unique and non-empty
  const seen = new Set<string>();
  content.posts = content.posts.map((p) => {
    let slug = slugify(p.slug || p.title);
    const base = slug;
    let n = 2;
    while (seen.has(slug)) slug = `${base}-${n++}`;
    seen.add(slug);
    return { ...p, slug };
  });

  await writeContent(content);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, content });
}
