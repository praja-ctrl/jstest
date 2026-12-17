"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Content, Post, Service, Testimonial } from "@/lib/types";

const TABS = ["Settings", "Hero", "About", "Services", "Testimonials", "Contact", "Blog posts"] as const;
type Tab = (typeof TABS)[number];

const uid = () => Math.random().toString(36).slice(2, 9);

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

export default function Editor({ initial }: { initial: Content }) {
  const router = useRouter();
  const [c, setC] = useState<Content>(initial);
  const [tab, setTab] = useState<Tab>("Settings");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);

  function flash(msg: string, err = false) {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 3000);
  }

  async function save() {
    setSaving(true);
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c),
    });
    setSaving(false);
    if (res.status === 401) return router.push("/admin/login");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return flash(data.error || "Save failed", true);
    setC(data.content);
    flash("Saved — the website is updated");
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const set = <K extends keyof Content>(key: K, patch: Partial<Content[K]>) =>
    setC((prev) => ({ ...prev, [key]: { ...(prev[key] as object), ...patch } }));

  const updateService = (id: string, patch: Partial<Service>) =>
    setC((p) => ({ ...p, services: { ...p.services, items: p.services.items.map((s) => (s.id === id ? { ...s, ...patch } : s)) } }));
  const updateTesti = (id: string, patch: Partial<Testimonial>) =>
    setC((p) => ({ ...p, testimonials: { ...p.testimonials, items: p.testimonials.items.map((s) => (s.id === id ? { ...s, ...patch } : s)) } }));
  const updatePost = (id: string, patch: Partial<Post>) =>
    setC((p) => ({ ...p, posts: p.posts.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));

  return (
    <div className="admin">
      <div className="admin-bar">
        <div className="container">
          <strong>Site admin</strong>
          <div className="actions">
            <a href="/" target="_blank" rel="noreferrer">View site ↗</a>
            <button className="btn secondary" onClick={logout}>Log out</button>
            <button className="btn" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
          </div>
        </div>
      </div>

      <div className="admin-main">
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        <div className="panel">
          {tab === "Settings" && (
            <>
              <Field label="Site name"><input type="text" value={c.settings.siteName} onChange={(e) => set("settings", { siteName: e.target.value })} /></Field>
              <Field label="Tagline"><input type="text" value={c.settings.tagline} onChange={(e) => set("settings", { tagline: e.target.value })} /></Field>
              <Field label="Accent colour"><input type="color" value={c.settings.accentColor} onChange={(e) => set("settings", { accentColor: e.target.value })} /></Field>
              <Field label="Footer text"><input type="text" value={c.settings.footerText} onChange={(e) => set("settings", { footerText: e.target.value })} /></Field>
            </>
          )}

          {tab === "Hero" && (
            <>
              <Field label="Heading"><input type="text" value={c.hero.heading} onChange={(e) => set("hero", { heading: e.target.value })} /></Field>
              <Field label="Sub-heading"><textarea value={c.hero.subheading} onChange={(e) => set("hero", { subheading: e.target.value })} /></Field>
              <div className="row">
                <Field label="Button text"><input type="text" value={c.hero.ctaText} onChange={(e) => set("hero", { ctaText: e.target.value })} /></Field>
                <Field label="Button link"><input type="text" value={c.hero.ctaLink} onChange={(e) => set("hero", { ctaLink: e.target.value })} /></Field>
              </div>
            </>
          )}

          {tab === "About" && (
            <>
              <Field label="Heading"><input type="text" value={c.about.heading} onChange={(e) => set("about", { heading: e.target.value })} /></Field>
              <Field label="Text (blank line = new paragraph)"><textarea style={{ minHeight: 200 }} value={c.about.body} onChange={(e) => set("about", { body: e.target.value })} /></Field>
            </>
          )}

          {tab === "Services" && (
            <>
              <Field label="Section heading"><input type="text" value={c.services.heading} onChange={(e) => set("services", { heading: e.target.value })} /></Field>
              {c.services.items.map((s, i) => (
                <div className="item" key={s.id}>
                  <div className="item-head">
                    <span>Service {i + 1}</span>
                    <button className="btn danger" onClick={() => setC((p) => ({ ...p, services: { ...p.services, items: p.services.items.filter((x) => x.id !== s.id) } }))}>Remove</button>
                  </div>
                  <div className="row">
                    <Field label="Title"><input type="text" value={s.title} onChange={(e) => updateService(s.id, { title: e.target.value })} /></Field>
                    <Field label="Icon (emoji or symbol)"><input type="text" value={s.icon} onChange={(e) => updateService(s.id, { icon: e.target.value })} /></Field>
                  </div>
                  <Field label="Description"><textarea value={s.description} onChange={(e) => updateService(s.id, { description: e.target.value })} /></Field>
                </div>
              ))}
              <button className="btn secondary" onClick={() => setC((p) => ({ ...p, services: { ...p.services, items: [...p.services.items, { id: uid(), icon: "★", title: "New service", description: "" }] } }))}>+ Add service</button>
            </>
          )}

          {tab === "Testimonials" && (
            <>
              <Field label="Section heading"><input type="text" value={c.testimonials.heading} onChange={(e) => set("testimonials", { heading: e.target.value })} /></Field>
              {c.testimonials.items.map((t, i) => (
                <div className="item" key={t.id}>
                  <div className="item-head">
                    <span>Testimonial {i + 1}</span>
                    <button className="btn danger" onClick={() => setC((p) => ({ ...p, testimonials: { ...p.testimonials, items: p.testimonials.items.filter((x) => x.id !== t.id) } }))}>Remove</button>
                  </div>
                  <div className="row">
                    <Field label="Name"><input type="text" value={t.name} onChange={(e) => updateTesti(t.id, { name: e.target.value })} /></Field>
                    <Field label="Role"><input type="text" value={t.role} onChange={(e) => updateTesti(t.id, { role: e.target.value })} /></Field>
                  </div>
                  <Field label="Quote"><textarea value={t.quote} onChange={(e) => updateTesti(t.id, { quote: e.target.value })} /></Field>
                </div>
              ))}
              <button className="btn secondary" onClick={() => setC((p) => ({ ...p, testimonials: { ...p.testimonials, items: [...p.testimonials.items, { id: uid(), name: "", role: "", quote: "" }] } }))}>+ Add testimonial</button>
            </>
          )}

          {tab === "Contact" && (
            <>
              <Field label="Heading"><input type="text" value={c.contact.heading} onChange={(e) => set("contact", { heading: e.target.value })} /></Field>
              <div className="row">
                <Field label="Email"><input type="email" value={c.contact.email} onChange={(e) => set("contact", { email: e.target.value })} /></Field>
                <Field label="Phone"><input type="text" value={c.contact.phone} onChange={(e) => set("contact", { phone: e.target.value })} /></Field>
              </div>
              <Field label="Address"><input type="text" value={c.contact.address} onChange={(e) => set("contact", { address: e.target.value })} /></Field>
            </>
          )}

          {tab === "Blog posts" && (
            <>
              {c.posts.map((p) => (
                <div className="item" key={p.id}>
                  <div className="item-head">
                    <span>{p.title || "Untitled"}</span>
                    <button className="btn danger" onClick={() => confirm("Delete this post?") && setC((x) => ({ ...x, posts: x.posts.filter((y) => y.id !== p.id) }))}>Delete</button>
                  </div>
                  <div className="row">
                    <Field label="Title"><input type="text" value={p.title} onChange={(e) => updatePost(p.id, { title: e.target.value })} /></Field>
                    <Field label="URL slug"><input type="text" value={p.slug} onChange={(e) => updatePost(p.id, { slug: e.target.value })} /></Field>
                  </div>
                  <div className="row">
                    <Field label="Date"><input type="date" value={p.date} onChange={(e) => updatePost(p.id, { date: e.target.value })} /></Field>
                    <Field label="Status">
                      <label className="check"><input type="checkbox" checked={p.published} onChange={(e) => updatePost(p.id, { published: e.target.checked })} /> Published</label>
                    </Field>
                  </div>
                  <Field label="Excerpt"><textarea style={{ minHeight: 60 }} value={p.excerpt} onChange={(e) => updatePost(p.id, { excerpt: e.target.value })} /></Field>
                  <Field label="Body"><textarea style={{ minHeight: 180 }} value={p.body} onChange={(e) => updatePost(p.id, { body: e.target.value })} /></Field>
                </div>
              ))}
              <button className="btn secondary" onClick={() => setC((x) => ({ ...x, posts: [{ id: uid(), slug: "", title: "New post", excerpt: "", body: "", published: false, date: new Date().toISOString().slice(0, 10) }, ...x.posts] }))}>+ New post</button>
            </>
          )}
        </div>
      </div>

      {toast && <div className={`toast ${toast.err ? "err" : ""}`}>{toast.msg}</div>}
    </div>
  );
}
