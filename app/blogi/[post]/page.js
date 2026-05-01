import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "../../blog-data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ post: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getBlogPostBySlug(params.post);
  if (!post) return { title: "Blog | Caffeine" };

  return {
    title: `${post.title} | Caffeine Blogi`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }) {
  const post = getBlogPostBySlug(params.post);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((entry) => entry.slug !== post.slug).slice(0, 3);

  return (
    <main className="menu-page">
      <article className="glass-card blog-post-hero">
        <img src={post.image} alt={post.title} className="blog-post-cover" />
        <div className="blog-post-copy">
          <p className="label">Blogi</p>
          <h1>{post.title}</h1>
          <p className="blog-post-meta">
            {post.category} · {post.date} · {post.author}
          </p>
          <p>{post.excerpt}</p>
        </div>
      </article>

      <section className="glass-card blog-post-body">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="related-wrap">
        <div className="section-head">
          <p className="label">More Stories</p>
          <h2>Related blog posts</h2>
        </div>

        <div className="featured-grid">
          {relatedPosts.map((entry) => (
            <Link key={entry.slug} href={`/blogi/${entry.slug}`} className="featured-item glass-card">
              <img src={entry.image} alt={entry.title} loading="lazy" />
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="cta-row">
        <Link href="/blogi" className="button ghost">
          Back to blogi
        </Link>
      </div>
    </main>
  );
}
