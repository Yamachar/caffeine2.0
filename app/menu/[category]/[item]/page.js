import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getItemBySlugs, getRelatedItems } from "../../data";

export function generateMetadata({ params }) {
  const item = getItemBySlugs(params.category, params.item);
  if (!item) {
    return { title: "Menu Item | Caffeine" };
  }

  return {
    title: `${item.name} | Caffeine`,
    description: item.summary,
  };
}

export default function MenuItemPage({ params }) {
  const category = getCategoryBySlug(params.category);
  const item = getItemBySlugs(params.category, params.item);

  if (!category || !item) notFound();

  const related = getRelatedItems(params.category, params.item);

  return (
    <main className="menu-page">
      <section className="item-hero glass-card">
        <div className="item-hero-media">
          <img src={item.image} alt={item.name} />
        </div>

        <div className="item-hero-copy">
          <p className="label">Menu Item</p>
          <h1>{item.name}</h1>
          <p>{item.summary}</p>
          <div className="item-stat-grid">
            <article>
              <h3>Weight</h3>
              <p>{item.weight}</p>
            </article>
            <article>
              <h3>Energy</h3>
              <p>{item.energy}</p>
            </article>
            <article>
              <h3>Allergens</h3>
              <p>{item.allergens}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="item-details-grid">
        <article className="glass-card detail-block">
          <h2>Ingredients</h2>
          <p>{item.ingredients}</p>
        </article>
        <article className="glass-card detail-block">
          <h2>Nutrition</h2>
          <p>{item.nutrition}</p>
        </article>
      </section>

      {related.length > 0 && (
        <section className="related-wrap">
          <div className="section-head">
            <p className="label">Related</p>
            <h2>More from {category.name}</h2>
          </div>

          <div className="featured-grid">
            {related.map((entry) => (
              <Link key={entry.slug} href={`/menu/${entry.category}/${entry.slug}`} className="featured-item glass-card">
                <img src={entry.image} alt={entry.name} loading="lazy" />
                <div>
                  <h3>{entry.name}</h3>
                  <p>{entry.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
