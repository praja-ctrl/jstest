import Link from "next/link";
import { notFound } from "next/navigation";
import { readContent } from "@/lib/store";
import { Footer, Nav } from "@/components/Chrome";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await readContent();
  const post = c.posts.find((p) => p.slug === slug && p.published);
  if (!post) notFound();
  return (
    <>
      <Nav settings={c.settings} />
      <article className="article">
        <div className="container">
          <Link href="/blog">← All posts</Link>
          <h1>{post.title}</h1>
          <div className="meta" style={{ color: "var(--muted)", marginBottom: 24 }}>{post.date}</div>
          <div className="body">{post.body}</div>
        </div>
      </article>
      <Footer settings={c.settings} />
    </>
  );
}
