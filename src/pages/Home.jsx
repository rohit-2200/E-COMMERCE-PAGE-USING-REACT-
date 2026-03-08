import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

export default function Home() {
  const trending = PRODUCTS.slice(0, 4);
  const picks = PRODUCTS.slice(2, 6);

  const categories = [
    { name: 'Audio', to: '/products', hint: 'Headphones & speakers' },
    { name: 'Accessories', to: '/products', hint: 'Keyboard, mouse, hubs' },
    { name: 'Wearables', to: '/products', hint: 'Smart watches' },
  ];

  return (
    <section className="container" style={{ display: 'grid', gap: 18 }}>
      {/* Promo banner */}
      <div
        className="card"
        style={{
          padding: 22,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 16,
          alignItems: 'center',
          background:
            'radial-gradient(900px 420px at 20% 10%, rgba(124,92,255,0.22), transparent 60%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
        }}
      >
        <div style={{ display: 'grid', gap: 10, maxWidth: 680 }}>
          <div style={{ fontSize: 12, letterSpacing: 0.6, opacity: 0.75 }}>
            NEW SEASON DEALS
          </div>
          <h1 style={{ margin: 0, fontSize: 44, letterSpacing: -0.8, lineHeight: 1.05 }}>
            Up to 30% off tech essentials
          </h1>
          <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.6 }}>
            Shop trending accessories, audio gear, and wearables. Limited-time discounts.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
            <Link to="/products" className="button buttonPrimary" style={{ textDecoration: 'none' }}>
              Shop deals
            </Link>
            <Link to="/products" className="button" style={{ textDecoration: 'none' }}>
              Browse all
            </Link>
          </div>
        </div>

        <div
          className="card"
          style={{
            padding: 14,
            minWidth: 260,
            background: 'rgba(0,0,0,0.15)',
          }}
        >
          <div style={{ fontWeight: 900 }}>Free shipping</div>
          <div style={{ opacity: 0.75, marginTop: 6 }}>On orders above $49</div>
          <div style={{ height: 10 }} />
          <div style={{ fontWeight: 900 }}>Easy returns</div>
          <div style={{ opacity: 0.75, marginTop: 6 }}>30-day return policy</div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
        <h2 style={{ margin: 0, fontSize: 24 }}>Shop by category</h2>
        <Link to="/products" style={{ opacity: 0.8 }}>
          See all →
        </Link>
      </div>

      <div
        className="grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
      >
        {categories.map((c) => (
          <Link
            key={c.name}
            to={c.to}
            className="card"
            style={{
              padding: 16,
              textDecoration: 'none',
              display: 'grid',
              gap: 8,
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
            }}
          >
            <div style={{ fontWeight: 900 }}>{c.name}</div>
            <div style={{ opacity: 0.75, fontSize: 13 }}>{c.hint}</div>
            <div style={{ opacity: 0.85, fontWeight: 800, marginTop: 2 }}>Shop →</div>
          </Link>
        ))}
      </div>

      {/* Trending */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
        <h2 style={{ margin: 0, fontSize: 24 }}>Trending now</h2>
        <Link to="/products" style={{ opacity: 0.8 }}>
          View more →
        </Link>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {trending.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* Picks */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
        <h2 style={{ margin: 0, fontSize: 24 }}>Staff picks</h2>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {picks.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}