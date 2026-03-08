import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

function normalize(text) {
  return text.trim().toLowerCase();
}

export default function Products() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('relevance');

  const categories = useMemo(() => {
    const unique = new Set(PRODUCTS.map((p) => p.category));
    return ['All', ...Array.from(unique)];
  }, []);

  const visibleProducts = useMemo(() => {
    const q = normalize(query);

    let list = PRODUCTS;

    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }

    if (q) {
      list = list.filter((p) => normalize(p.title).includes(q));
    }

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating-desc') sorted.sort((a, b) => b.rating - a.rating);

    return sorted;
  }, [query, category, sort]);

  return (
    <section className="container" style={{ display: 'grid', gap: 16 }}>
      <header style={{ display: 'grid', gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 44, letterSpacing: -0.6 }}>Products</h1>

        <div
          className="card"
          style={{
            padding: 14,
            display: 'grid',
            gap: 12,
            alignItems: 'end',
            gridTemplateColumns: '1fr 200px 200px',
          }}
        >
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Search</span>
            <input
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Category</span>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Sort</span>
            <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating-desc">Rating: High → Low</option>
            </select>
          </label>
        </div>
      </header>

      {visibleProducts.length === 0 ? (
        <p style={{ margin: 0, opacity: 0.75 }}>No products match your filters.</p>
      ) : (
        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          }}
        >
          {visibleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}