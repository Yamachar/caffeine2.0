import Link from "next/link";
import { notFound } from "next/navigation";
import { navPages, navRouteMap } from "../nav-pages-data";

export function generateStaticParams() {
  return Object.keys(navPages).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const page = navPages[params.slug];
  if (!page) return { title: "Caffeine" };

  return {
    title: `${page.title} | Caffeine`,
    description: page.summary,
  };
}

function StatRow({ stats }) {
  if (!stats || stats.length === 0) return null;

  return (
    <div className="info-stats-grid">
      {stats.map((item) => (
        <article key={item.label} className="info-stat-card">
          <h3>{item.label}</h3>
          <p>{item.value}</p>
        </article>
      ))}
    </div>
  );
}

function Sections({ sections }) {
  if (!sections || sections.length === 0) return null;

  return (
    <section className="info-sections-grid">
      {sections.map((section) => (
        <article key={section.heading} className="glass-card info-section-card">
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
          {section.bullets && (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  );
}

function ProductRows({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="product-grid">
      {products.map((product) => (
        <article key={product.name} className="glass-card product-row">
          <h2>{product.name}</h2>
          <p>{product.blend}</p>
          <small>{product.notes}</small>
        </article>
      ))}
    </section>
  );
}

function BlogPosts({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="info-sections-grid">
      {posts.map((post) => (
        <Link key={post.slug || post.title} href={`/blogi/${post.slug}`} className="glass-card blog-card blog-card-link">
          <img src={post.image} alt={post.title} loading="lazy" />
          <div>
            <p className="blog-meta">
              {post.category} · {post.date}
            </p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="menu-link-arrow">Open article</span>
          </div>
        </Link>
      ))}
    </section>
  );
}

function StoreButtons({ ctas }) {
  if (!ctas || ctas.length === 0) return null;

  return (
    <div className="cta-row">
      {ctas.map((cta) => (
        <a key={cta.label} className="button primary" href={cta.href} target="_blank" rel="noreferrer">
          {cta.label}
        </a>
      ))}
    </div>
  );
}

function CafeGrid({ cafes }) {
  if (!cafes || cafes.length === 0) return null;

  return (
    <section className="cafe-grid">
      {cafes.map((cafe) => (
        <article key={cafe.name} className="glass-card cafe-card">
          <div className="cafe-info">
            <h2>{cafe.name}</h2>
            <p>{cafe.address}</p>
            <small>{cafe.hours}</small>
          </div>
          <div className="cafe-map">
            <iframe
              title={`${cafe.name} map`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                cafe.mapQuery || cafe.address
              )}&z=16&hl=en&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </article>
      ))}
    </section>
  );
}

export default function NavInfoPage({ params }) {
  const page = navPages[params.slug];
  if (!page) notFound();

  return (
    <main className="menu-page">
      <section className="menu-hero info-hero">
        <div className="menu-hero-glow" />
        <p className="label">Caffeine Page</p>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
        <p>{page.summary}</p>

        <div className="menu-pills" role="list">
          {navRouteMap.map((item) => (
            <Link key={item.href} href={item.href} className="menu-pill" role="listitem">
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="info-hero-media glass-card">
        <img src={page.heroImage} alt={page.title} />
      </section>

      <StatRow stats={page.stats} />
      <Sections sections={page.sections} />
      <ProductRows products={page.products} />
      <BlogPosts posts={page.posts} />
      <StoreButtons ctas={page.ctas} />
      <CafeGrid cafes={page.cafes} />
    </main>
  );
}
