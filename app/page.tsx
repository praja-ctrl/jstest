import Link from "next/link";
import { readContent } from "@/lib/store";
import { Footer, Nav, safeHref } from "@/components/Chrome";

export default async function Home() {
  const c = await readContent();
  const posts = c.posts
    .filter((p) => p.published)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <Nav settings={c.settings} />

      <section className="hero">
        <div className="container">
          <h1>{c.hero.heading}</h1>
          <p>{c.hero.subheading}</p>
          {c.hero.ctaText && (
            <a className="btn" href={safeHref(c.hero.ctaLink)}>{c.hero.ctaText}</a>
          )}
        </div>
      </section>

      <section className="block" id="about">
        <div className="container prose">
          <h2>{c.about.heading}</h2>
          {c.about.body.split(/\n\s*\n/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      <section className="block alt" id="services">
        <div className="container">
          <h2>{c.services.heading}</h2>
          <div className="grid">
            {c.services.items.map((s) => (
              <div className="card" key={s.id}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {c.testimonials.items.length > 0 && (
        <section className="block" id="testimonials">
          <div className="container">
            <h2>{c.testimonials.heading}</h2>
            <div className="grid">
              {c.testimonials.items.map((t) => (
                <div className="card quote" key={t.id}>
                  “{t.quote}”
                  <small>
                    <strong>{t.name}</strong>
                    {t.role && ` · ${t.role}`}
                  </small>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="block alt posts">
          <div className="container">
            <h2>Latest from the blog</h2>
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
      )}

      <section className="block" id="contact">
        <div className="container prose">
          <h2>{c.contact.heading}</h2>
          {c.contact.email && <p>Email: <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></p>}
          {c.contact.phone && <p>Phone: {c.contact.phone}</p>}
          {c.contact.address && <p>{c.contact.address}</p>}
        </div>
      </section>

      <Footer settings={c.settings} />
    </>
  );
}
