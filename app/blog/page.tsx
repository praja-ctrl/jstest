import Link from "next/link";
import { readContent } from "@/lib/store";
import { Footer, Nav } from "@/components/Chrome";

export default async function BlogIndex() {
  const c = await readContent();
  const posts = c.posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Nav settings={c.settings} />
      <section className="block posts">
        <div className="container">
          <h2>Blog</h2>
          {posts.length === 0 && <p>No posts yet.</p>}
          <div className="grid">
            {posts.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="post">
                <div className="card">
                  <div className="meta">{p.date}</div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer settings={c.settings} />
    </>
  );
}
