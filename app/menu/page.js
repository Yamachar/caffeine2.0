import Link from "next/link";
import { getMenuOverview, menuItems } from "./data";

export const metadata = {
  title: "Menu | Caffeine",
  description: "Explore Caffeine menu categories and signature food items.",
};

export default function MenuPage() {
  const categories = getMenuOverview();
  const featuredItems = menuItems.slice(0, 6);

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <div className="menu-hero-glow" />
        <p className="label">Spatial Menu System</p>
        <h1>Caffeine menu, redesigned for clarity and discovery.</h1>
        <p>
          Browse categories and products from caffeine.ee in an immersive layout with glass cards, depth layers, and fast scan
          navigation.
        </p>
        <div className="menu-pills" role="list">
          {categories.map((category) => (
            <Link key={category.slug} href={`/menu/${category.slug}`} className="menu-pill" role="listitem">
              <span>{category.name}</span>
              <small>{category.count} items</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="menu-grid-wrap">
        <div className="section-head">
          <p className="label">Categories</p>
          <h2>Choose a category to view all menu items.</h2>
        </div>

        <div className="menu-category-grid">
          {categories.map((category) => (
            <article key={category.slug} className="menu-category-card glass-card">
              <div className="menu-image-frame">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <div className="menu-category-copy">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <Link href={`/menu/${category.slug}`} className="menu-link-arrow">
                  Open category
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-wrap">
        <div className="section-head">
          <p className="label">Featured Items</p>
          <h2>Popular picks from across the menu.</h2>
        </div>

        <div className="featured-grid">
          {featuredItems.map((item) => (
            <Link key={item.slug} href={`/menu/${item.category}/${item.slug}`} className="featured-item glass-card">
              <img src={item.image} alt={item.name} loading="lazy" />
              <div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
