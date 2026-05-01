import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getItemsByCategory, getMenuOverview } from "../data";

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) {
    return { title: "Menu Category | Caffeine" };
  }

  return {
    title: `${category.name} | Caffeine Menu`,
    description: category.description,
  };
}

export default function CategoryPage({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const items = getItemsByCategory(params.category);
  const categories = getMenuOverview();

  return (
    <main className="menu-page">
      <section className="menu-hero menu-hero-compact">
        <div className="menu-hero-glow" />
        <p className="label">Menu Category</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </section>

      <section className="category-shell">
        <aside className="category-sidebar glass-card">
          <h2>All categories</h2>
          <nav className="sidebar-links" aria-label="Menu categories">
            {categories.map((entry) => (
              <Link
                key={entry.slug}
                href={`/menu/${entry.slug}`}
                className={entry.slug === category.slug ? "sidebar-link active" : "sidebar-link"}
              >
                <span>{entry.name}</span>
                <small>{entry.count}</small>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="category-content">
          <div className="menu-items-grid">
            {items.length > 0 ? (
              items.map((item) => (
                <article key={item.slug} className="menu-item-card glass-card">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <div className="menu-item-copy">
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                    <div className="menu-meta-row">
                      <span>{item.weight}</span>
                      <span>{item.energy}</span>
                    </div>
                    <Link href={`/menu/${item.category}/${item.slug}`} className="menu-link-arrow">
                      View details
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <article className="menu-empty glass-card">
                <h3>No items yet</h3>
                <p>This category exists in the source menu but currently has no listed products.</p>
              </article>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
