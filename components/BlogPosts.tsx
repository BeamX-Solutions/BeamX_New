"use client";

import { useEffect, useState } from "react";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { SITE } from "@/lib/site";

type Post = {
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image: string | null;
  read_time: number | null;
  categories: { name: string } | null;
};

// The blog (blog.beamxsolutions.com) keeps its posts in Supabase. The site is
// static, so the three newest are fetched in the browser on each visit: a new
// post shows up without rebuilding this site. The anon key is public by
// design (read-only, protected by the blog's row-level security).
const URL_BASE = process.env.NEXT_PUBLIC_BLOG_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_BLOG_SUPABASE_ANON_KEY;
const QUERY = "select=title,slug,excerpt,featured_image,read_time,categories(name)&is_published=eq.true&order=published_at.desc&limit=3";

/** "From the blog" section. Renders nothing if the blog can't be reached. */
export function BlogPosts() {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    if (!URL_BASE || !ANON_KEY) return setPosts([]);
    const ctrl = new AbortController();
    fetch(`${URL_BASE}/rest/v1/posts?${QUERY}`, {
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]));
    return () => ctrl.abort();
  }, []);

  if (posts && posts.length === 0) return null;

  return (
    <section className="on-card">
      <div className="container">
        <div className="section-head">
          <h2>From the <Glyph name="book" tilt={-5} word="blog" /></h2>
          <p>Notes on operations, marketing, data and AI from the BeamX team.</p>
        </div>
        <div className="bento bento-3" aria-busy={!posts}>
          {(posts ?? [null, null, null]).map((p, i) =>
            p ? (
              <a key={p.slug} className="bento-card post" href={`${SITE.BLOG}${p.slug}`} target="_blank" rel="noopener" data-reveal>
                <span className="photo" style={{ aspectRatio: "16 / 9" }}>
                  {p.featured_image ? <img src={p.featured_image} alt="" loading="lazy" /> : <span className="photo-need" />}
                </span>
                <div className="bento-copy">
                  <span className="meta">{[p.categories?.name, p.read_time ? `${p.read_time} min read` : null].filter(Boolean).join(" · ")}</span>
                  <h3>{p.title}</h3>
                  {p.excerpt && <p>{p.excerpt}</p>}
                </div>
                <span className="link">Read the post <Icon name="arrow" /></span>
              </a>
            ) : (
              <div key={i} className="bento-card post is-loading" aria-hidden="true">
                <span className="photo" style={{ aspectRatio: "16 / 9" }} />
                <div className="bento-copy"><span className="skeleton" /><span className="skeleton short" /></div>
              </div>
            ),
          )}
        </div>
        <p className="mt-32 mb-0"><a className="link" href={SITE.BLOG} target="_blank" rel="noopener">All posts <Icon name="arrow" /></a></p>
      </div>
    </section>
  );
}
